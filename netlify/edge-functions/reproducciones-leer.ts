/**
 * GET /api/reproducciones → { "radio-atalaias-rou": 12, ... }
 *
 * Conteos de todas las radios en una sola respuesta (las que todavía no tienen
 * ninguna reproducción no aparecen). La grilla de la home la consulta cada 30 s
 * mientras la pestaña está visible — ver RadioGrid.astro.
 */
import { leerConteos } from '../../src/lib/reproducciones.ts';

export default async () => {
	try {
		return Response.json(await leerConteos(), {
			headers: {
				// El navegador siempre revalida; la CDN de Netlify guarda la respuesta
				// 30 s, así que todos los visitantes que consultan en esa ventana
				// comparten una sola invocación (requiere `cache: 'manual'` abajo).
				'Cache-Control': 'public, max-age=0, must-revalidate',
				'Netlify-CDN-Cache-Control': 'public, s-maxage=30',
			},
		});
	} catch (error) {
		console.error('No se pudieron leer los conteos', error);
		return Response.json({ error: 'no disponible' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
	}
};

export const config = {
	path: '/api/reproducciones',
	method: 'GET',
	cache: 'manual',
};
