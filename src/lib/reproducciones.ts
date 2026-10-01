/**
 * Contador de reproducciones por radio, guardado en Netlify Blobs.
 *
 * Solo para el lado servidor: lo usan las dos Edge Functions de
 * `netlify/edge-functions/` (`reproducciones-leer.ts` y `reproducciones-sumar.ts`).
 * Importa `@netlify/blobs`, así que nunca se importa desde un <script> de cliente
 * ni desde una página de Astro (el sitio sigue siendo SSG puro).
 *
 * Los imports relativos llevan extensión `.ts` explícita porque las Edge Functions
 * corren en Deno, que no resuelve imports sin extensión.
 *
 * ⚠️ Netlify Blobs no tiene incremento atómico, y su escritura condicional por
 * ETag (`onlyIfMatch`) tampoco lo es bajo concurrencia real: probado el
 * 2026-10-01, 4 escrituras simultáneas con el mismo ETag → entre 1 y 3 se dieron
 * por exitosas (en secuencia sí funciona bien). Por eso los conteos se reparten en
 * FRAGMENTOS blobs: cada suma cae en uno al azar y la lectura suma todos, así que
 * para perder una reproducción dos personas tienen que darle play en el mismo
 * instante *y* caer en el mismo fragmento. Riesgo aceptado: es un contador
 * indicativo, no auditable.
 */
import { getStore } from '@netlify/blobs';
import { estaDisponible, radios } from '../data/radios.ts';

export type Conteos = Record<string, number>;

interface Fragmento {
	clave: string;
	conteos: Conteos;
	etag?: string;
}

const NOMBRE_STORE = 'reproducciones';
// Cada fragmento es un blob JSON con la forma { "radio-atalaias-rou": 12, ... }.
const FRAGMENTOS = 8;
const CLAVES = Array.from({ length: FRAGMENTOS }, (_, n) => `conteos-${n}`);
// Reintentos si la escritura condicional detecta que otro escribió el fragmento
// entre nuestra lectura y nuestra escritura (el caso que sí detecta).
const MAX_INTENTOS = 5;

// Conocidos = todos los de radios.ts (su conteo se conserva aunque la radio quede
// temporalmente sin stream). Sumables = solo los que hoy se pueden reproducir.
const idsConocidos = new Set(radios.map((radio) => radio.id));
const idsSumables = new Set(radios.filter(estaDisponible).map((radio) => radio.id));

export function esIdSumable(id: unknown): id is string {
	return typeof id === 'string' && idsSumables.has(id);
}

// Consistencia fuerte: sin ella, una lectura puede devolver un valor de hasta
// ~60 s atrás.
function store() {
	return getStore({ name: NOMBRE_STORE, consistency: 'strong' });
}

// Descarta ids que ya no están en radios.ts y valores no numéricos.
function limpiar(datos: unknown): Conteos {
	const conteos: Conteos = {};
	if (!datos || typeof datos !== 'object') return conteos;
	for (const [id, valor] of Object.entries(datos)) {
		if (idsConocidos.has(id) && Number.isSafeInteger(valor) && (valor as number) > 0) conteos[id] = valor as number;
	}
	return conteos;
}

async function leerFragmentos(blobs: ReturnType<typeof store>): Promise<Fragmento[]> {
	return Promise.all(
		CLAVES.map(async (clave) => {
			const actual = await blobs.getWithMetadata(clave, { type: 'json' });
			return { clave, conteos: limpiar(actual?.data), etag: actual?.etag };
		}),
	);
}

function sumarFragmentos(fragmentos: Fragmento[]): Conteos {
	const total: Conteos = {};
	for (const { conteos } of fragmentos) {
		for (const [id, valor] of Object.entries(conteos)) total[id] = (total[id] ?? 0) + valor;
	}
	return total;
}

export async function leerConteos(): Promise<Conteos> {
	return sumarFragmentos(await leerFragmentos(store()));
}

/** Suma 1 a la radio y devuelve su total nuevo, o `null` si no se pudo escribir. */
export async function sumarReproduccion(id: string): Promise<number | null> {
	const blobs = store();

	for (let intento = 0; intento < MAX_INTENTOS; intento++) {
		const fragmentos = await leerFragmentos(blobs);
		const elegido = fragmentos[Math.floor(Math.random() * FRAGMENTOS)];
		const conteos = { ...elegido.conteos, [id]: (elegido.conteos[id] ?? 0) + 1 };

		const { modified } = elegido.etag
			? await blobs.setJSON(elegido.clave, conteos, { onlyIfMatch: elegido.etag })
			: await blobs.setJSON(elegido.clave, conteos, { onlyIfNew: true });
		if (modified) return (sumarFragmentos(fragmentos)[id] ?? 0) + 1;
	}

	return null;
}
