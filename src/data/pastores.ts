export type NivelPastor = 'mundial' | 'nacional' | 'regional';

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
 * TODO (ver ROADMAP.md): falta 1 pastor regional más (regional-1, Jorge de
 * Abreu y Elisa Rodríguez de la Región Litoránea, llegó el 2026-09-07). El
 * cliente pidió explícitamente usar material fotográfico propio, no imágenes
 * genéricas — no colocar fotos de stock, dejar el placeholder de silueta
 * hasta tener la foto real.
 *
 * Manoel Nunes da Luz y Shirley Rivero da Luz son los pastores nacionales
 * del proyecto en general (no de un país en particular) — confirmado por
 * Néstor el 2026-08-01. El Excel del cliente los había etiquetado "Pastor
 * Nacional Brasil", pero eso era un error de esa planilla: no hay un
 * pastor nacional separado por país.
 */
export const pastores: Pastor[] = [
	{
		id: 'mundial-1',
		nombre: 'Hugo y Narci Palma',
		nivel: 'mundial',
		foto: '/images/pastores/hugo-narci-palma.webp',
		descripcion: 'Dirección Mundial de IMTF, Richmond, Virginia (Estados Unidos).',
		slug: 'hugo-y-narci-palma',
		biografia: [
			{
				titulo: 'Una visión que nació para alcanzar las naciones',
				parrafos: [
					'La historia de los Pastores Hugo y Narci Palma está marcada por la evangelización, las misiones y el deseo de llevar el mensaje de Jesucristo más allá de las fronteras. Juntos desarrollaron una trayectoria de servicio cristiano en la que la predicación, la oración, el establecimiento de nuevos trabajos y el acompañamiento de obreros y congregaciones ocupan un lugar central.',
					'De esa visión nace y se fortalece la Iglesia Misionera Torre Fuerte (IMTF): no solo una congregación local, sino una obra con perspectiva misionera e internacional, orientada a anunciar a Jesucristo, alcanzar familias, formar discípulos y abrir nuevos espacios para el Evangelio. Su identidad se resume en cuatro pilares: evangelizar, orar, discipular y establecer.',
				],
			},
			{
				titulo: 'Una visión para América',
				parrafos: [
					'Con el tiempo, la visión de los Pastores Hugo y Narci Palma fue adquiriendo una dimensión internacional: Centroamérica y Sudamérica pasaron a ocupar un lugar importante dentro de la proyección evangelística y misionera de la obra, con contactos ministeriales, campañas evangelísticas y proyectos destinados a establecer su presencia en distintos países.',
					'La visión no consiste solamente en llegar a un lugar, sino en sembrar para que la obra continúe después de la visita del evangelista o misionero — levantando una red de pastores, evangelistas, obreros y familias comprometidos con la extensión del Reino de Dios.',
				],
			},
			{
				titulo: 'Brasil, un enorme campo misionero',
				parrafos: [
					'Por su extensión territorial, diversidad cultural y población, Brasil ocupa un lugar especial dentro de la visión sudamericana de IMTF: un campo donde pueden surgir nuevos trabajos, congregaciones y líderes que continúen llevando adelante la misión, más allá de las campañas puntuales.',
				],
			},
			{
				titulo: 'Uruguay, una etapa especial de la obra',
				parrafos: [
					'Dentro de Sudamérica, Uruguay ocupa un lugar muy significativo en el desarrollo de los trabajos de IMTF, con reuniones evangelísticas, predicación, oración, visitas ministeriales y apertura de nuevos espacios para el Evangelio en distintos puntos del territorio.',
					'En Montevideo se realizaron reuniones especiales y encuentros ministeriales que reunieron a creyentes, pastores y personas que necesitaban escuchar el mensaje de Jesucristo. En Salto se proyectaron trabajos de evangelización y oración vinculados a la apertura y fortalecimiento de IMTF. En San José de Mayo, la colaboración entre ministros y congregaciones permitió desarrollar reuniones de predicación y oración que se transformaron en nuevos proyectos evangelísticos. Y hacia Paso de los Toros se extendió también la obra, ampliando el campo de acción de la misión hacia nuevas familias y comunidades.',
				],
			},
			{
				titulo: 'Levantando obreros y nuevos trabajos',
				parrafos: [
					'La visión de IMTF entiende que una obra misionera no puede depender de una sola persona: implica levantar hombres y mujeres dispuestos a servir, evangelizar, pastorear, enseñar y trabajar en favor de las comunidades. El verdadero éxito de una misión no se mide solamente por la cantidad de reuniones realizadas, sino por las vidas transformadas, los obreros levantados y los trabajos que continúan creciendo.',
				],
			},
			{
				titulo: 'Proyecto Atalaias Rou',
				parrafos: [
					'Dentro de esta etapa de comunicación y evangelización adquiere especial importancia el Proyecto Atalaias Rou. La figura del atalaya representa a quien permanece atento, anuncia y advierte — una visión que hoy se aplica a una generación que utiliza la comunicación, los medios digitales, las transmisiones y las redes sociales como herramientas para anunciar el Evangelio.',
					'La tecnología cambia, pero la misión permanece: anunciar a Cristo y alcanzar vidas. Así, el Proyecto Atalaias Rou se convierte en una plataforma para conectar personas, iglesias, pastores, evangelistas y proyectos misioneros de distintos lugares de América.',
				],
			},
			{
				titulo: 'Un legado que continúa',
				parrafos: [
					'El legado de una pareja pastoral no está únicamente en edificios o acontecimientos, sino en las personas: en quienes escucharon una predicación y decidieron seguir a Cristo, en el pastor que recibió ánimo para continuar, en el obrero que descubrió su llamado, en la congregación que nació de una pequeña reunión. Por eso la historia de los Pastores Hugo y Narci Palma no debe contemplarse solamente como una historia del pasado: es una historia que continúa escribiéndose.',
					'"Hasta que toda América pueda escuchar" resume la visión hacia el futuro: abrir nuevas puertas, establecer nuevos trabajos, fortalecer los existentes, unir ministros, preparar obreros y, sobre todas las cosas, continuar anunciando el Evangelio.',
				],
			},
		],
	},
	{
		id: 'nacional-1',
		nombre: 'Manoel Nunes da Luz y Shirley Rivero da Luz',
		nivel: 'nacional',
		foto: '/images/pastores/manoel-shirley.webp',
		descripcion: 'Fundador del proyecto y Dirección nacional.',
		slug: 'manoel-nunes-da-luz',
		biografia: [
			{
				titulo: 'Fundador del Proyecto Atalaias Rou',
				parrafos: [
					'El Pastor Manoel Nunes da Luz, conocido ministerialmente como Pastor Mndaluz, es un ministro cristiano y comunicador comprometido con la predicación del Evangelio y con el uso de los medios de comunicación para llevar el mensaje de Jesucristo a las naciones.',
					'Desde Uruguay, impulsa el Proyecto Atalaias Rou: una iniciativa evangelística y de comunicación cristiana que busca anunciar la Palabra de Dios, fortalecer la fe y conectar personas y comunidades mediante las nuevas tecnologías.',
				],
			},
			{
				titulo: 'Una radio con propósito',
				parrafos: [
					'El Proyecto Atalaias Rou nació con una visión misionera: llevar el Evangelio más allá de las fronteras geográficas usando la radio por Internet como herramienta para alcanzar hogares, familias y personas de distintos países. De ahí nacieron las Radios Atalaias, con programación cristiana en español y portugués, y el espacio "La Voz del Atalaia", destinado a mensajes, predicaciones, reflexiones y alabanzas.',
					'"La radio que cruza fronteras y conecta corazones, siempre en sintonía con Dios" resume la visión del Pastor Mndaluz: para él, la radio no es solamente un medio de comunicación, sino una herramienta evangelística que busca alcanzar tanto a quienes ya conocen al Señor como a quienes necesitan escuchar una palabra de esperanza, fe y salvación.',
				],
			},
			{
				titulo: 'Ministerio y visión',
				parrafos: [
					'Paralelamente a su labor comunicacional, el Pastor Manoel Nunes da Luz está vinculado al trabajo ministerial y misionero de la Iglesia Misionera Torre Fuerte (IMTF), desarrollando actividades de evangelización, predicación, oración y apoyo a la expansión de la obra cristiana.',
					'Su visión ministerial está marcada por el llamado a anunciar, edificar y enviar, entendiendo que la Iglesia debe utilizar cada recurso disponible para cumplir la Gran Comisión — "desde Uruguay para el mundo", llevando el mensaje a través de plataformas digitales que permiten que las transmisiones se escuchen en distintos países.',
				],
			},
			{
				titulo: 'Vínculo con IMTF – Torre Fuerte',
				parrafos: [
					'La Sede Mundial de IMTF está establecida en Richmond, Virginia, Estados Unidos, y es un punto de referencia para la coordinación y expansión de la visión ministerial y misionera hacia diferentes naciones. La dirección mundial está representada por los Pastores Hugo y Narci Palma.',
					'Como Representante Internacional de Misiones se destaca el Pastor y Evangelista Billy Roulet, responsable de la promoción, coordinación y acompañamiento de la visión misionera internacional de IMTF.',
					'Desde Uruguay, el Pastor Manoel Nunes da Luz participa de esta visión internacional, uniendo su labor ministerial con el desarrollo del Proyecto Atalaias Rou y sus herramientas de comunicación evangelística: ministerio, comunicación y misión reunidos en un mismo propósito.',
				],
			},
			{
				titulo: 'Un legado de servicio',
				parrafos: [
					'La historia ministerial y comunicacional del Pastor Manoel Nunes da Luz puede entenderse como la unión de tres propósitos: Fe, para anunciar a Jesucristo; Comunicación, para utilizar la radio y las plataformas digitales; y Misión, para llevar el mensaje de Dios desde Uruguay hacia las naciones.',
					'"Torre fuerte es el nombre de Jehová; a Él correrá el justo, y será levantado" (Proverbios 18:10). Su trabajo continúa desarrollándose con la visión de que cada transmisión, cada palabra y cada proyecto puedan convertirse en una oportunidad para llevar esperanza, fortalecer vidas y anunciar el Evangelio de Jesucristo.',
				],
			},
		],
	},
	{
		id: 'regional-1',
		nombre: 'Jorge de Abreu y Elisa Rodríguez',
		nivel: 'regional',
		foto: '/images/pastores/jorge-de-abreu-elisa-rodriguez.webp',
		descripcion: 'Primera Región (Región Litoránea), con sede en Salto.',
	},
	{ id: 'regional-2', nombre: 'Nombre pendiente', nivel: 'regional' },
];

export const etiquetasNivel: Record<NivelPastor, string> = {
	mundial: 'Pastor mundial',
	nacional: 'Pastor nacional',
	regional: 'Pastor regional',
};
