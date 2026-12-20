export type NivelPastor = 'mundial' | 'nacional' | 'liderazgo' | 'regional' | 'local';

export interface SeccionBiografia {
	titulo: string;
	parrafos: string[];
}

export interface Pastor {
	id: string;
	nombre: string;
	nivel: NivelPastor;
	pais?: string;
	/** Ruta a la foto real del pastor. `undefined` = mostrar silueta placeholder. */
	foto?: string;
	descripcion?: string;
	/** Slug para /institucional/pastores/{slug}/. Solo los pastores con `biografia` tienen página propia. */
	slug?: string;
	/**
	 * Biografía completa, adaptada del material institucional real que envió
	 * el cliente (2026-09-07). Se muestra en la página propia del pastor, no
	 * en la tarjeta del grid — por eso vive aparte de `descripcion`.
	 */
	biografia?: SeccionBiografia[];
}

/**
 * Manoel Nunes da Luz y Shirley Rivero da Luz son los pastores nacionales
 * del proyecto en general (no de un país en particular) — confirmado por
 * Néstor el 2026-08-01. El Excel del cliente los había etiquetado "Pastor
 * Nacional Brasil", pero eso era un error de esa planilla: no hay un
 * pastor nacional separado por país.
 */
export const pastores: Pastor[] = [
	{
		id: 'nacional-1',
		nombre: 'Manoel Nunes da Luz y Shirley Rivero da Luz',
		nivel: 'nacional',
		foto: '/images/pastores/manoel-shirley.webp',
		descripcion: 'Fundador del proyecto y Dirección nacional.',
		slug: 'manoel-nunes-da-luz',
		biografia: [
			{
				titulo: 'Fundadores del Proyecto Atalaias Rou',
				parrafos: [
					'El Pastor Manoel Nunes da Luz, conocido ministerialmente como Pastor Mndaluz, junto a su esposa Shirley Rivero da Luz, son los fundadores del Proyecto Atalaias Rou, una iniciativa cristiana nacida en Uruguay con una visión evangelística, misionera y comunicacional orientada a anunciar el Evangelio de Jesucristo a través de las nuevas tecnologías.',
					'Su trayectoria está marcada por el compromiso con la predicación de la Palabra de Dios, la oración, la evangelización y el uso de los medios de comunicación como herramientas para alcanzar personas, familias y comunidades más allá de las fronteras.',
				],
			},
			{
				titulo: 'Una visión nacida para alcanzar naciones',
				parrafos: [
					'El Proyecto Atalaias Rou surge con una visión clara: usar la comunicación digital como herramienta al servicio de la Gran Comisión. A partir de ahí fueron naciendo las Radios Atalaias, con contenidos cristianos en español y portugués, y espacios de predicación, mensajes, reflexiones, alabanzas y enseñanza de la Palabra — entre ellos "La Voz del Atalaia", pensado como canal de comunicación y proclamación del mensaje cristiano.',
					'Para sus fundadores, la radio y las plataformas digitales no son solo medios tecnológicos, sino instrumentos evangelísticos capaces de atravesar fronteras, conectar corazones y llevar una palabra de fe, esperanza y salvación — resumido en la frase "La radio que cruza fronteras y conecta corazones, siempre en sintonía con Dios."',
				],
			},
			{
				titulo: 'Ministerio, comunicación y misión',
				parrafos: [
					'La labor de los Pastores Manoel Nunes da Luz y Shirley Rivero da Luz integra tres dimensiones: Fe, para anunciar a Jesucristo y proclamar la Palabra de Dios; Comunicación, para usar la radio, Internet y las plataformas digitales y ampliar el alcance del mensaje; y Misión, para llevar el Evangelio más allá de las fronteras geográficas, dentro de una visión cristiana internacional. Esa integración expresa una convicción de sus fundadores: cada recurso disponible puede convertirse en una herramienta para cumplir el llamado de la Gran Comisión.',
				],
			},
			{
				titulo: 'Un proyecto con identidad y propósito',
				parrafos: [
					'El Proyecto Atalaias Rou busca permanecer fiel a un propósito esencial: anunciar a Cristo, edificar la fe de quienes escuchan y alcanzar a quienes todavía necesitan conocer el mensaje del Evangelio. Desde Uruguay, sus fundadores proyectan una visión que trasciende las fronteras nacionales, usando la tecnología como herramienta contemporánea al servicio de un mensaje eterno.',
				],
			},
			{
				titulo: 'Un legado en construcción',
				parrafos: [
					'La historia de los Pastores Manoel Nunes da Luz y Shirley Rivero da Luz junto al Proyecto Atalaias Rou sigue escribiéndose en cada transmisión, cada mensaje, cada oración y cada iniciativa evangelística. Su legado no se define solo por una emisora o una plataforma digital, sino por la visión de poner la comunicación al servicio de la misión y la tecnología al servicio del Evangelio.',
				],
			},
		],
	},
];

export const etiquetasNivel: Record<NivelPastor, string> = {
	mundial: 'Pastor mundial',
	nacional: 'Pastor nacional',
	liderazgo: 'Liderazgo',
	regional: 'Pastor regional',
	local: 'Pastor local',
};
