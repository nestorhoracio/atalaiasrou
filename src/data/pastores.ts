export type NivelPastor = 'mundial' | 'nacional' | 'liderazgo' | 'regional';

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
				titulo: 'Vínculo con IMTF – Torre Fuerte',
				parrafos: [
					'Dentro de esta visión ministerial y misionera, los Pastores Manoel Nunes da Luz y Shirley Rivero da Luz están vinculados al trabajo de la Iglesia Misionera Torre Fuerte (IMTF), participando en actividades de evangelización, predicación, oración y expansión de la obra cristiana. La Sede Mundial de IMTF, establecida en Richmond, Virginia (Estados Unidos), es un punto de referencia para la coordinación y expansión de la visión ministerial y misionera internacional.',
					'La dirección mundial está representada por los Pastores Hugo y Narci Palma, mientras que en el área de misiones internacionales se destaca el Pastor y Evangelista Billy Roulet, Representante Mundial de Misiones, vinculado a la promoción y coordinación de la visión misionera de IMTF en distintas naciones. Desde Uruguay, Manoel y Shirley integran esta visión internacional con el desarrollo del Proyecto Atalaias Rou, tendiendo un puente entre ministerio, comunicación y misión.',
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
					'"Torre fuerte es el nombre de Jehová; a Él correrá el justo, y será levantado" (Proverbios 18:10).',
				],
			},
		],
	},
	{
		id: 'liderazgo-1',
		nombre: 'Billy Roulet',
		nivel: 'liderazgo',
		foto: '/images/pastores/billy-roulet.webp',
		descripcion: 'Representante Mundial de Misiones, IMTF Internacional (Richmond, Virginia, EE.UU.).',
		slug: 'billy-roulet',
		biografia: [
			{
				titulo: 'Representante Mundial de Misiones de IMTF Internacional',
				parrafos: [
					'El Pastor y Evangelista Billy Roulet desarrolla un ministerio de carácter evangelístico y misionero, vinculado a la Iglesia Misionera Torre Fuerte (IMTF) Internacional, donde se desempeña como Representante Mundial de Misiones. Su ministerio se caracteriza por una marcada vocación misionera, evangelística y pastoral, participando en campañas, cruzadas, reuniones especiales, cultos de predicación y oración, y distintas actividades destinadas a la expansión del Evangelio y al fortalecimiento de la obra cristiana.',
					'Desde Richmond, Virginia (Estados Unidos), desarrolla una labor de alcance internacional, colaborando con la obra de IMTF en diferentes regiones de América.',
				],
			},
			{
				titulo: 'Una trayectoria sin fronteras',
				parrafos: [
					'Su labor ministerial trascendió las fronteras de los Estados Unidos hacia distintas naciones de Centroamérica y Sudamérica, dentro de una visión misionera orientada a establecer vínculos, fortalecer congregaciones, acompañar pastores y predicadores, y anunciar el Evangelio. Ese servicio se desarrolló especialmente a través de campañas evangelísticas, cruzadas misioneras, predicación de la Palabra, reuniones de oración, conferencias y encuentros ministeriales, visitas a iglesias y congregaciones, y la cooperación con pastores y líderes locales.',
				],
			},
			{
				titulo: 'Presencia en Centroamérica, Sudamérica y Estados Unidos',
				parrafos: [
					'Dentro de la visión internacional de IMTF, el ministerio del Pastor Billy Roulet mantuvo presencia y vínculos en distintos países de Centroamérica —entre ellos Guatemala, El Salvador, Honduras, Nicaragua y Costa Rica— como parte de una visión de expansión misionera y de establecimiento de vínculos entre iglesias, pastores y ministros.',
					'En Sudamérica, su presencia en Brasil refleja el carácter internacional de su llamado misionero, y en Uruguay participó de actividades de IMTF en Montevideo, San José de Mayo, Salto y Paso de los Toros, con reuniones de predicación, oración, evangelización y fortalecimiento de la obra. Argentina también forma parte del ámbito sudamericano contemplado dentro de esta expansión.',
				],
			},
			{
				titulo: 'Una visión misionera sin fronteras',
				parrafos: [
					'Como Representante Mundial de Misiones de IMTF Internacional, el servicio del Pastor Billy Roulet se resume en evangelizar, orar, predicar, fortalecer, conectar y enviar: un esfuerzo por construir puentes entre iglesias, ministros y comunidades de distintas naciones, promoviendo la unidad de la obra cristiana y el cumplimiento de la misión evangelizadora.',
					'Su ministerio internacional, con presencia documentada en Estados Unidos, Brasil y Uruguay, se proyecta también hacia distintas naciones de Centroamérica, bajo el lema "Llevando el Evangelio más allá de las fronteras."',
				],
			},
		],
	},
	{
		id: 'liderazgo-2',
		nombre: 'Leonardo Rodríguez y su esposa Isabella',
		nivel: 'liderazgo',
		foto: '/images/pastores/leonardo-isabella.webp',
		descripcion: 'Coordinador general del Proyecto Atalaias Rou.',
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
	liderazgo: 'Liderazgo',
	regional: 'Pastor regional',
};
