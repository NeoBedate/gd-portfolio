/**
 * Spanish text for `../en/projects.ts`, by project id. Only the fields listed
 * in `ProjectTranslation` are translated; everything else (dates, media,
 * links, job titles, game names) comes from the English entry.
 *
 * Case studies translate their sections too, by position: `sections[0]`
 * holds the text of the English `sections[0]`. Media paths, page sizes and
 * layout always come from English. Game names, job titles, platforms and
 * in-game text stay in English.
 *
 * Tests check that every id exists and that each translated list has as
 * many items as the English one, section by section.
 */

import type {
  AnnotatedMap,
  BeatChart,
  Comparison,
  MetricsSheet,
  PipelineChart,
  PipelineTask,
  ProjectDetails,
  ProjectResponsibilities,
  ProjectVideo,
  TraversalMark,
} from '../en/projects';

/** The text of one case-study section. */
export type SectionTranslation = Partial<
  Pick<
    ProjectResponsibilities,
    | 'task'
    | 'taskExecution'
    | 'taskCaption'
    | 'taskImageAlt'
    | 'captions'
    | 'alts'
    | 'cameraDiagrams'
  > & {
    /** The text of each of the section's `comparisons`, in the same order. */
    comparisons: Array<
      Pick<
        Comparison,
        'beforeLabel' | 'afterLabel' | 'beforeAlt' | 'afterAlt' | 'caption'
      >
    >;
    /** The text of each of the section's `maps`: one label per annotation. */
    maps: Array<
      Pick<AnnotatedMap, 'alt' | 'caption'> & {
        labels: string[];
        /** The map's beat chart: its title, caption and one label per beat. */
        beatChart?: Pick<BeatChart, 'title' | 'caption'> & { labels: string[] };
      }
    >;
    /** The text of the section's metrics sheet, item for item. */
    metrics: Pick<MetricsSheet, 'title' | 'intro' | 'scale' | 'groups'> & {
      gaps: Array<Pick<TraversalMark, 'value' | 'label'>>;
      heights: Array<Pick<TraversalMark, 'value' | 'label'>>;
    };
    /** The text of the section's pipeline chart, task for task. */
    pipeline: Pick<PipelineChart, 'title' | 'intro' | 'owners' | 'total'> & {
      tasks: Array<
        Pick<PipelineTask, 'name' | 'duration' | 'steps' | 'review'>
      >;
    };
  }
>;

export type ProjectTranslation = Partial<
  Pick<
    ProjectDetails,
    | 'name'
    | 'genre'
    | 'overview'
    | 'summary'
    | 'highlights'
    | 'team'
    | 'roleDetail'
    | 'ownership'
    | 'context'
    | 'problems'
    | 'results'
    | 'lessons'
    | 'imageAlts'
  > & {
    /** The text of each of the project's `videos`, in the same order. */
    videos: Array<Pick<ProjectVideo, 'title' | 'description'>>;
    /** The text of each of the project's `sections`, in the same order. */
    sections: SectionTranslation[];
  }
>;

const projects: Record<string, ProjectTranslation> = {
  '13_freelanceNda': {
    name: 'Juego de acción 3D sin anunciar (bajo NDA)',
    highlights: [
      'Consultoría de Diseño: creación e implantación de flujos de trabajo, al tiempo que diseño métricas de movimiento, diagramas de flujo de niveles y reglas de blockout para un juego de acción 3D sin anunciar.',
    ],
  },
  '12_tmnt': {
    genre: 'Plataformas de acción',
    overview:
      'Un plataformas de acción en el que el jugador controla a las cuatro tortugas ninja y lucha por Nueva York para destapar una conspiración en torno a los "Mewbies" y el caos que están sembrando en la ciudad.',
    summary:
      'Como Lead, mi tarea era proporcionar las herramientas para crear espacios de juego centrados en la acción para un juego de más de 10 horas. Por la naturaleza del gameplay, los espacios debían estar diseñados con precisión para varias habilidades de traversal y de combate, así que guié a mi equipo con pautas, procesos, plazos y expectativas claros. Además, ayudé al equipo de Producción a crear nuestro proyecto de Jira y los procesos de toda la producción, un paso clave en el que hasta ese momento iba a ser nuestro proyecto más grande: 18 meses y 31 personas.',
    highlights: [
      'Dirigí un equipo de 4 level designers y el escalado de los flujos de producción para crear 40 niveles.',
      'Diseñé el 30 % de los niveles del juego y supervisé directamente el resto.',
      'Desarrollé un sistema de documentación para mejorar la calidad del feedback entre los clientes internos y externos y el equipo de diseño de niveles.',
      'Apoyé a Producción y QA con una implantación exitosa en Jira de nuestro calendario de producción y del pipeline de creación de niveles, para un equipo de más de 25 personas.',
    ],
    team: '31 personas',
    roleDetail: 'Equipo de diseño de niveles de 4 personas, incluido yo',
    ownership: [
      '12 de los 40 niveles de principio a fin, y la supervisión directa de los otros 28.',
      'Las pautas, los procesos y los plazos del equipo de diseño de niveles.',
      'Un sistema de documentación para el feedback entre el equipo de diseño de niveles y los clientes internos y externos.',
    ],
    context: [
      'Un plataformas de acción de más de 10 horas con licencia de Nickelodeon, publicado por Outright Games.',
      'El objetivo: de 40 a 50 niveles, además de set pieces y jefes, la mayoría conectados entre sí para las misiones.',
      'Los espacios tenían que construirse con precisión en torno a varias habilidades de traversal y de combate.',
      'La identidad visual única de la franquicia obligaba a dejar espacio al arte en cada nivel.',
      'Una producción de 18 meses para 31 personas.',
    ],
    problems: [
      {
        problem:
          'The Mall se construyó en torno a una estructura circular difícil de respetar con el trabajo de cámaras.',
        decision:
          'Descartamos la estructura circular y rehicimos el nivel desde cero.',
        outcome:
          'Los espacios rehechos funcionaban mejor con la cámara y para el traversal.',
      },
      {
        problem:
          'Los portales se crearon para servir de entrada y de salida, pero cuando la historia pasó de una estructura tipo rogue-like a una lineal, rara vez se usaban en los dos sentidos.',
        decision:
          'Las misiones pasaron a ser lineales: un punto de entrada, un camino, un punto de salida.',
        outcome:
          'Generó expectación y encajó con las restricciones de gameplay, pero aumentó la carga de producción en los niveles con muchos momentos narrativos.',
      },
      {
        problem:
          'De 40 a 50 niveles, además de set pieces y jefes, para un equipo de diseño de niveles de 4 personas.',
        decision:
          'Nos repartimos los niveles y, además, cada uno asumió una funcionalidad presente en todos ellos (cámaras, blockouts, arenas, set pieces), según sus puntos fuertes. Yo hablaba con QA a diario.',
        outcome:
          'Un equipo flexible y fiable que entregó más, y mejor, de lo esperado en producción y postproducción.',
      },
    ],
    results: [
      'Lanzado el 18 de octubre de 2024 en PC, PlayStation 4 y 5, Xbox One, Xbox Series X|S y Nintendo Switch.',
      '40 niveles entregados, 12 de ellos míos de principio a fin.',
    ],
    lessons: [
      'Pulir la sensación de la cámara más tarde. Le dedicamos mucho tiempo demasiado pronto, y nos costó tiempo.',
      'No diseñar en torno a funcionalidades que no están listas. Diseñamos alrededor de interactuables y props que aún estábamos esperando, y eso provocó muchas idas y venidas.',
    ],
    imageAlts: [
      'Logo de Teenage Mutant Ninja Turtles: Mutants Unleashed.',
      'Una tortuga en una estación de metro con niebla.',
      'Leo y Raph luchando contra enemigos en una guarida de las alcantarillas adornada con luces.',
      'Una tortuga en una calle de Uptown iluminada con neones al atardecer.',
      'Una tortuga en una esquina, bajo el letrero de neón de un Coffee Shop.',
      'Donnie golpeando con su bastón a un gran mutante en un estadio iluminado por focos.',
      'Una tortuga saliendo a la carrera de una tubería circular de las alcantarillas.',
    ],
    sections: [
      {
        task: 'Soluciones de traversal y combate',
        taskExecution: [
          'Probamos y entregamos niveles como prueba de concepto, sobre todo de traversal y combate. Eso nos llevó a pensar en los niveles principalmente como entidades aisladas, en lugar de conectarlos, y a dejar rastro de esa interconexión solo en los portales.',
          'Nos repartimos los niveles para maximizar la producción y llegar cuanto antes a los 40 niveles. Después, cada uno se ocupó de funcionalidades presentes en todos los niveles: así todos conocían el alcance completo del juego, pero cada uno podía apoyarse en sus puntos fuertes: cámaras, blockouts, creación de arenas, set pieces, etc.',
          'Al mismo tiempo, me encargué personalmente de rehacer algunos niveles desde cero (algunos estaban muy lejos de la calidad esperada tras las primeras pasadas) y empecé a comunicarme a diario con QA: documentando el layout de los niveles; los resultados esperados de las habilidades de traversal y combate y de los props interactivos; y los errores críticos en el flujo del juego.',
          'Tras año y medio, este enfoque mixto de responsabilidades dentro del departamento hizo de nuestro equipo un grupo muy flexible, centrado en unir al estudio tanto en funcionalidades como en contenido, y un pilar de fiabilidad dentro de nuestra estructura corporativa. Entregamos mucho más, y mucho mejor, de lo esperado durante la producción y la postproducción.',
        ],
        alts: [
          [
            'Blockout: Leo aprovechando ráfagas de viento para pasar junto a ventiladores que giran.',
            'Leo cruzando un salto con ráfagas de viento en una azotea, junto a un depósito de agua.',
          ],
          [
            'Blockout del atrio circular de The Mall, con plantas en forma de anillo.',
            'Otra vista del blockout de The Mall, con sus balcones redondos alrededor de un vacío central.',
          ],
          [
            'Leo subiendo a la carrera una escalera en el blockout de The Mall.',
            'Leo subiendo a la carrera una escalera en The Mall, con el arte final.',
          ],
          [
            'Blockout: Donnie subiendo una larga escalera.',
            'Leo deslizándose por la barandilla de una escalera llena de grafitis.',
          ],
          [
            'Blockout: una tortuga avanzando por un pasillo hacia el estadio.',
            'Leo avanzando por un pasaje oscuro, con el arte final.',
          ],
          [
            'Las cuatro tortugas entrando en el puente.',
            'Una tortuga saltando por los cables del puente.',
          ],
        ],
        captions: [
          '1. Nuestro proceso de blockout nos permitía modelar puzles de traversal rápidamente, lo que ayudó al ritmo de los niveles.',
          '2. Algunas capturas de BK_05, más tarde conocido en el juego como The Mall, con una estructura circular difícil de respetar con el trabajo de cámaras que tuvimos que descartar.',
          '3. Tras rehacerlo, aquí vemos uno de los espacios de The Mall, que funcionaba mejor con la cámara y para el traversal.',
          '4. Recreamos varios lugares icónicos de Nueva York, como las escaleras de West 167th Street (las «Joker Stairs»)...',
          '5. ...el Yankee Stadium...',
          '6. ...y el puente de Brooklyn, un nivel del que estoy especialmente orgulloso porque es mi propia reinterpretación del famoso puente. Aquí lo vemos con todo el arte.',
        ],
      },
      {
        task: 'Retos creativos',
        taskExecution: [
          'Los portales, las cámaras y el dressing artístico fueron los principales retos del flujo de trabajo de diseño de niveles.',
          'Al principio del desarrollo, cada portal debía servir a la vez de entrada y de salida para dar libertad al departamento de Narrativa. Sin embargo, cuando la narrativa pasó de una estructura «tipo rogue-like» a una más lineal, llegamos a un punto en el que los portales casi nunca se usaban para ambas cosas. Las misiones exigían: un punto de entrada; un camino; un punto de salida.',
          'Aunque este enfoque generaba expectación en lo narrativo y encajaba con las restricciones de gameplay, el paso a una estructura lineal tuvo un coste oculto: la carga de producción aumentó, sobre todo en los niveles con muchos momentos narrativos, así que nuestra primera estimación para la colocación de cámaras y el pulido de los blockouts se quedó corta. Las cámaras tenían que transmitir una fuerte sensación de dirección y de expectación, lo que alargó los tiempos de iteración.',
          'Por último, el equipo de diseño de niveles tenía que implementar props de gameplay para los retos de traversal y las arenas de combate, además de ambientar algunos rincones para que los niveles parecieran vivos. En todos estos aspectos se concentró la mayor parte del tiempo de iteración.',
        ],
        taskImageAlt:
          'Hoja de planificación del nivel del metro de Midtown: un diagrama del layout con los portales, las rutas de las misiones y fotos de referencia.',
        taskCaption:
          'Planificación del nivel del metro de Midtown, con los portales marcados y las misiones que lo atraviesan resaltadas.',
        alts: [
          [
            'Leo corriendo por una azotea con claraboyas.',
            'Una tortuga luchando en una azotea entre barriles y claraboyas.',
          ],
          [
            'Las tortugas corriendo por una azotea junto a las vías del tren.',
            'Una tortuga corriendo a toda velocidad por una calle llena de escombros.',
          ],
          [
            'Vista cenital del blockout de BK_02.',
            'Vista cenital de BK_02 con sus arenas y portales marcados en rojo.',
          ],
        ],
        captions: [
          '1. Aunque intentamos mantener el movimiento vectorial en pantalla, a veces optamos por una sensación más cinematográfica durante el combate',
          '2. Además del dressing artístico, el equipo de diseño de niveles llenó las secciones de traversal y las arenas de props interactivos para mantener la imagen vibrante de una Nueva York en crisis',
          '3. Después de decidir cómo se conecta el nivel con los demás, colocamos un primer layout con los portales a otros niveles y recorrimos todas las misiones que lo atravesarían.',
        ],
        comparisons: [
          {
            beforeLabel: 'Blockout',
            afterLabel: 'Propuesta',
            beforeAlt: 'Vista cenital del blockout de BK_02.',
            afterAlt:
              'La misma vista con la propuesta dibujada encima en líneas rojas, naranjas y azules.',
            caption:
              'BK_02 desde arriba: el blockout y la propuesta dibujada encima. En rojo, la parte del nivel jugable en conjunto; en naranja, los bloques de geometría recolocados; en azul, los portales recolocados dentro del nivel.',
          },
        ],
      },
      {
        task: 'Cámaras',
        taskExecution: [
          'En comparación con anteriores proyectos, en TMNT optamos por un enfoque híbrido para las cámaras, haciéndolas más cinematográficas sin perder la solidez que pide una acción de ritmo rápido. El diseño otorgaba la posibilidad de hasta 15 entidades en pantalla compitiendo por la atención del jugador, así que las cámaras tenían un pivote que anclaba el centro de la pantalla mientras ajustábamos a mano los ángulos de cámara, los bordes suaves y duros para el paneo, y los niveles de zoom.',
          'Cada área tenía tantos triggers de cámara como hicieran falta para que el traversal fuera divertido e interesante a la vista, con el rig que mejor le fuera: confiners de Cinemachine, que mantienen la cámara dentro de unos límites, o dolly shots, un carro que sigue un spline.',
          'Sim embargo, los portales eran harina de otro costal y necesitaban más atención: cada uno tenía dos triggers de cámara, uno para cuando el jugador entra y otro para cuando sale, para conseguir un efecto dramático en el plano.',
          'Las arenas, en cambio, no tienen paredes visibles: el borde de la cámara es la pared. Las cámaras de arena toman el relevo de las del área, con un tiro de cámara que coloca los límites para la batalla. Teniendo esto en cuenta nuestra intención siempre fue que las cámaras nunca debían sugerir un camino que no existe, al tiempo que separábamos las superficies por las que el jugador no puede andar con colliders.',
          'En espacios pequeños esto resultó todo un reto, ya que mantener la cámara cerca para evitar líos fuera de los límites del mapa era primordial. Lo resolvimos jugando con la apertura de las lentes, moviendo menos la cámara y dándonos cierto margen con planos negros que cubrían los espacios vacíos.',
          'Por último, cuando hicimos el cambio a misiones que transcurrían por varios niveles, decidimos que las cámaras siempre apuntasen hacia adelante. Trazar esas líneas invisibles que guiaran al jugador hacia el siguiente lugar era de suma importancia, ya que priorizábamos una orientación natural guiada por la cámara frente a la ayuda extradiegética.',
        ],
        taskImageAlt:
          'Leo corre por un vagón de metro y sube a su techo para pelear, mientras la cámara recorre la pantalla.',
        taskCaption:
          'En este caso, la cámara nos lleva de la esquina inferior izquierda a la superior derecha de la pantalla.',
        alts: [
          [
            'Leo cruza una plaza de puestos de comida mientras la cámara lo sigue en paneo.',
            'Donnie pelea en la misma plaza, y la cámara gira hacia un ángulo más cinematográfico.',
          ],
          [
            'Blockout: la cámara sigue a Leo desde detrás por un pasillo gris hacia una abertura.',
            'Arte final: tras un combate, la cámara gira hasta quedar detrás de Leo mientras avanza por un callejón hacia un claro iluminado.',
          ],
          [
            'Mikey pelea cruzando una calle y salta sobre un taxi en marcha.',
            'Mikey hace grind por los raíles del casco del dirigible y sale a su cubierta.',
          ],
        ],
        captions: [
          '1. En la misma plaza, intentamos mantener el movimiento vectorial en pantalla mientras se corre, pero optamos por una sensación más cinematográfica en cuanto empieza el combate.',
          '2. Una de las primeras decisiones fue poner algunas cámaras desde detrás para apoyar las revelaciones. Nuestra primera pasada era tosca... pero la segunda funcionó mejor con la cinemática que viene después.',
          '3. Y, por supuesto, las cámaras ayudaban a potenciar movimientos y situaciones especiales, como combates de alto riesgo o grinds peligrosos.',
        ],
        cameraDiagrams: {
          title: 'Cómo se montaban las cámaras',
          note: 'Esquema, no a escala.',
          framing: {
            title: 'Encuadre',
            pivot: 'Pivote',
            softEdges: 'Bordes suaves: paneo',
            zoom: 'Zoom',
            entities: 'Hasta 15 entidades',
            caption:
              'El pivote ancla la acción en el centro de la pantalla, los bordes suaves le dicen a la cámara cuándo hacer paneo, y cada cámara tiene su propio nivel de zoom.',
          },
          rigs: {
            title: 'Rigs de arena, vistos desde arriba',
            arena: 'Arena',
            confiner: 'Confiner',
            dolly: 'Dolly sobre un spline',
            caption:
              'Las cámaras de arena usaban un confiner o un dolly sobre un spline, pero siempre con una dirección de mirada fija que roza justo los límites de la arena.',
          },
        },
      },
      {
        task: 'Pautas de diseño de niveles',
        taskExecution: [
          'Nuestro objetivo principal era agilizar el diseño de niveles y poder producir al menos el doble o el triple de los niveles necesarios, para ofrecer a Dirección Creativa una selección de ideas, así que trabajamos a 3 niveles de profundidad.',
          '<i>A alto nivel</i>, partimos de un objetivo («de 40 a 50 niveles en total, además de set pieces y jefes: la mayoría interconectados para las misiones»), así que creamos un mapa de los distritos (que acabó siendo el mapa del juego) y buscamos lugares interesantes en cada uno. También estudiamos entornos comunes (azoteas, calles, alcantarillas y túneles de metro) para ayudar a los calendarios de producción de arte y gameplay.',
          '<i>A nivel intermedio</i>, seguimos un enfoque de 3 pasadas pensado para iterar rápido: bioma y foco de gameplay; colocación de cámaras y arenas; y correcciones de arte y colisiones. En la práctica, solían servir para probar la geometría y la cámara: según el feedback de producción de Outright Games, metimos en el calendario tantas pasadas como nos pidieron, perfeccionando primero la geometría y la cámara de las rutas. Estas pasadas, de las que la segunda era la más crucial pero también la que más tiempo llevaba, nos ayudaron a encontrar un tema para cada nivel sin perder la cohesión entre los espacios jugables.',
          '<i>A bajo nivel</i>, nos centramos primero en resolver los bloques de acción (retos de traversal, diseño de arenas y momentos narrativos), dejando espacio a la integración del arte por la identidad visual única de la franquicia. Los blockouts se sustituían por assets finales, y las superficies por texturas, con una herramienta de reemplazo.',
        ],
        taskImageAlt:
          "Mapa ilustrado de los distritos de Nueva York: Uptown, Midtown, Hell's Kitchen, Downtown, el Bronx, Queens, Brooklyn y Staten Island.",
        taskCaption:
          'Los cinco distritos, con Manhattan dividido en varias zonas reconocibles.',
        alts: [
          [
            'Diagrama del mapa de la ciudad y de la tipología de niveles, con los niveles agrupados por distrito.',
            'Diagrama de conexiones entre los niveles de Downtown, Brooklyn y Staten Island.',
          ],
          [
            'Diagrama de conexiones entre los niveles de Brooklyn, con el nivel Streets resaltado.',
            'Diagrama del layout de BK_02 con sus portales numerados a otros niveles.',
          ],
          [
            'Los muelles de HK_01 en la tercera pasada: un gran contenedor verde en el centro de la arena, junto a una furgoneta blanca.',
            'Los mismos muelles en la versión final, con el suelo ya decorado: el centro queda despejado, con un contenedor metálico más pequeño a la izquierda y la furgoneta a la derecha.',
          ],
          [
            'DT_06 en la segunda pasada: Donnie peleando en una plaza redonda elevada, con el suelo gris liso.',
            'La plaza redonda en la versión final, pintada con una gran calavera mexicana y adornada con banderines, con Leo peleando en ella.',
          ],
          [
            'BK_05 en la primera pasada: Leo entre mesas de cafetería y jardineras, con una iluminación azul plana.',
            'La misma zona de cafetería en la versión final: Leo peleando contra un enemigo junto a la escalera mecánica, entre mesas, una columna y escaparates.',
          ],
        ],
        captions: [
          '1. Los niveles se concibieron primero como parte de la ciudad y sus distritos.',
          '2. Después de decidir cómo se conecta el nivel con los demás, colocamos un primer layout con los portales a otros niveles y todas las misiones que lo atravesarían.',
          '3. HK_01, los muelles, en la tercera pasada y en la versión final, tras una pasada de arte posterior. El contenedor del centro era interesante, pero acabó dando muchos problemas de cámara.',
          '4. DT_06 en la segunda pasada y en la versión final. Su plaza redonda funcionó como un espacio abierto poco habitual para el primer combate contra el hipopótamo.',
          '5. BK_05, The Mall, en la primera pasada y en la versión final. Los personajes se leen mucho mejor en la versión final, en un nivel que se presta a lanzar objetos a los enemigos.',
        ],
      },
      {
        task: 'Pipeline de producción',
        taskExecution: [
          'Con un objetivo inicial de 40 a 50 niveles y 18 meses de producción, necesitábamos un pipeline que mi equipo de 4 personas pudiera seguir y que Producción pudiera controlar. Lo pusimos por escrito en 17 pasos, del blockout básico a los vídeos para clientes, cada uno con su estimación de tiempo y su departamento: Level Design, Environmental Art y el Director Creativo. No todas las tareas tenía que hacerlas la misma persona, pero para tener un proceso de validación riguroso, seguirlo paso a paso era de suma importancia.',
          'Nuestro proceso de diseño seguía tres grandes bloques de iteración: Crear, Refinar y Pulir. En Jira se convirtieron en seis tareas por nivel (Create Blockout, Refine Blockout, Refine Dressing, 1st Art Pass, Polish Blockout y 2nd Art Pass), que suman 20 días laborables por nivel sobre el papel. En la práctica, el trabajo de diseño de niveles solía llevarnos entre 2 y 3 semanas, según el feedback del cliente.',
          'Cada fase de blockout se cerraba con una muestra en vídeo y una Creative Review. El primer vídeo tenía que cubrir cada ruta de un portal a otro, en los dos sentidos; el segundo eran dos, uno con las arenas desactivadas para ver el blockout refinado y otro para las arenas; y el tercero enseñaba el nivel entero. Solo cuando un nivel estaba aprobado del todo grabábamos los vídeos finales para clientes internos y externos. Este enfoque exahustivo permitía a Narrativa seleccionar los caminos más interesantes para cada nivel. Por el camino, una única hoja de estado seguía cada nivel y cada hangout por todas las fases, de Create Blockout a Final Approval.',
          'Como último punto, me gustaría comentar qué fue bien y qué fue mal: Cuando llevamos a cabo nuestro post-mortem de Diseño de Niveles, dejamos constancia como puntos positivos de que los vídeos de review resultaron muy útiles y de que nuestra documentación siguió vigente durante bastante tiempo. Por otro lado, nos percatamos de que no respetamos nuestras propias métricas cuando teníamos tareas muy inmediatas entre manos, y eso nos golpeó a menudo según avanzamos en la producción; los niveles tuvieron muy poca iteración dados los tiempos de desarrollo, así que tuvimos que cargar con esa realidad y continuar; hacia el final tuvimos que arreglar cantidades ingentes de bugs, lo cual delata la necesidad de que QA entre en un desarrollo mucho antes. Por último, cabe destacar que desarrollamos las herramientas de review durante desarrollo a pesar de estar presupuestadas al inicio de la producción, lo que cuenta como otro error.',
        ],
        alts: [],
        captions: [],
        pipeline: {
          title: 'Un nivel, sobre el papel',
          intro:
            'Días laborables previstos por nivel, según nuestro pipeline de diseño de niveles. Cada Creative Review llevaba un día.',
          owners: {
            design: 'Diseño de Niveles',
            art: 'Arte de Entornos',
            review: 'Review o aprobación',
          },
          total: '20 días laborables sobre el papel',
          tasks: [
            {
              name: 'Create Blockout',
              duration: '3 días',
              steps:
                'Blockout básico, colocación de cámaras y sus offsets, setting de multijugador. 1.ª muestra en vídeo.',
              review: '1.ª Creative Review',
            },
            {
              name: 'Refine Blockout',
              duration: '3,5 días',
              steps:
                'Refinado del blockout, bloqueos de portales y multibloqueos de caminos, arenas, patrullas enemigas, navmesh. 2.ª muestra en vídeo.',
              review: '2.ª Creative Review',
            },
            {
              name: 'Refine Dressing',
              duration: '2,5 días',
              steps:
                'Refinado del dressing y deformaciones, pase de cámaras con arte ambiental con gameplay integrado. 3.ª muestra en vídeo.',
              review: '3.ª Creative Review',
            },
            {
              name: '1st Art Pass',
              duration: '3 días',
              steps:
                'El nivel pasa a arte para vestirlo con arte ambiental sin gameplay.',
            },
            {
              name: 'Polish Blockout',
              duration: '5 días',
              steps:
                'Pulido con el pase de arte y el feedback de gameplay, variaciones del nivel, refinado del multijugador, coleccionables y mecánicas secundarias.',
            },
            {
              name: '2nd Art Pass',
              duration: '3 días',
              steps: 'Vuelve a arte para pulirlo.',
              review: 'Aprobación final, y después vídeos para clientes',
            },
          ],
        },
      },
      {
        task: 'Mapas de niveles',
        taskExecution: [
          'Vistas cenitales de los niveles, renderizadas desde las escenas de Unity del juego y anotadas con las rutas de las misiones, las arenas y los coleccionables.',
        ],
        alts: [],
        captions: [],
        maps: [
          {
            alt: 'Vista cenital de DT_06: calles flanqueadas por edificios que se encuentran en una plaza redonda en el centro del nivel.',
            caption:
              'DT_06 desde arriba, renderizado desde la escena de Unity del nivel, con las rutas de sus dos primeras misiones a través de la plaza redonda.',
            labels: [
              'Primera misión',
              'Segunda misión',
              'Presentación del hipopótamo',
              'Grafiti',
            ],
            beatChart: {
              title: 'DT_06, primera misión: intensidad momento a momento',
              caption:
                'Los tiempos proceden de una captura de una build de desarrollo, así que difieren del juego publicado: los tiempos siempre varían entre las builds de desarrollo y la implementación final. La intensidad es mi valoración, de 1 a 5.',
              labels: [
                'Carrera por la calle hacia la plaza',
                'Entrada de El Hippo',
                'Combate en la plaza redonda',
                'Golpe final',
                'Desenlace',
              ],
            },
          },
          {
            alt: 'Vista cenital de HK_03: calles alrededor de un pequeño jardín en el centro de la manzana, con toldos de colores a lo largo de la calle que la cruza y una larga estructura en diagonal abajo a la izquierda.',
            caption:
              'HK_03 desde arriba, renderizado desde la escena de Unity del nivel, con las rutas de las misiones principales de los arcos 1 y 3 y una arena de combate.',
            labels: [
              'Misión principal del arco 1',
              'Misión principal del arco 3',
              'Arena de combate',
            ],
            beatChart: {
              title:
                'HK_03, misión principal del arco 1: intensidad momento a momento',
              caption:
                'Los tiempos proceden de una captura de una build de desarrollo, así que difieren del juego publicado: los tiempos siempre varían entre las builds de desarrollo y la implementación final. La intensidad es mi valoración, de 1 a 5.',
              labels: [
                'Llegada a las calles',
                'Primera escaramuza',
                'Carrera por la calle',
                'Segunda escaramuza',
                'A través del mercado',
                'Combate en la arena de la calle principal',
                'Golpe final',
                'Desenlace',
              ],
            },
          },
          {
            alt: 'Vista cenital de un tramo de BRIDGE: dos calzadas con una pasarela entre ellas, una torre en cada extremo y plataformas de madera a ambos lados.',
            caption:
              'La plataforma superior de BRIDGE, renderizada desde la escena de Unity del nivel y recortada al tramo que usan las misiones. La misión principal del arco 1 la cruza hasta una arena de combate.',
            labels: ['Misión principal del arco 1', 'Arena de combate'],
          },
          {
            alt: 'El mismo tramo bajo la calzada: vías de tren entre las vigas, cruzadas por dos pasarelas, con las plataformas de madera a ambos lados.',
            caption:
              'El mismo tramo bajo la calzada, donde continúa la misión principal del arco 1, con la ruta de una misión opcional del arco 2 y un grafiti.',
            labels: [
              'Misión principal del arco 1',
              'Misión opcional del arco 2',
              'Grafiti',
            ],
            beatChart: {
              title:
                'BRIDGE, misión principal del arco 1: intensidad momento a momento',
              caption:
                'Los tiempos proceden de una captura de una build de desarrollo, así que difieren del juego publicado: los tiempos siempre varían entre las builds de desarrollo y la implementación final. La intensidad es mi valoración, de 1 a 5.',
              labels: [
                'Subida al puente',
                'Escaramuza en la pasarela',
                'Hacia la calzada',
                'Combate entre los taxis',
                'Bajo la calzada',
                'Combate bajo la calzada',
                'Pasarelas sobre el agua',
              ],
            },
          },
        ],
      },
    ],
  },
  '11_dragons': {
    genre: 'Acción',
    overview:
      'Un plataformas 3D con vista (casi) isométrica en el que controlamos a Thunder y exploramos reinos muy distintos mientras reunimos nuevos aliados y luchamos contra dragones poderosos.',
    summary:
      "Cuando comenzamos 'Dragons' centré mis responsabilidades dentro de la empresa en el diseño de niveles, junto a mentorizar un level designer junior, sin dejar las tareas de producción del proyecto. Además, me encargué de la localización y coordiné con la producción externa para llevar el juego a más de 20 idiomas y lanzarlo en tiempo.",
    highlights: [
      'Diseñé el 60 % de los niveles del juego e integré su contenido jugable, como arenas, puzles y cámaras.',
      'Usé un sistema modular para el diseño de niveles y para mantener una producción ágil, creando niveles de 10 minutos de gameplay en menos de 2 semanas.',
      'Construí y mantuve las arenas de combate mientras colocaba enemigos, trampas y cámaras en ellas.',
      'Apoyé la creación de las mecánicas principales y de los flujos de desarrollo para integrarlas en los niveles.',
      'Me encargué de la producción y de la localización en particular, actuando como enlace entre nuestros proveedores y el cliente, y de su implementación en el juego.',
    ],
    videos: [
      {
        title: 'Diario de desarrollo',
        description:
          'El diario de desarrollo oficial del juego (2022). Juan Raigada, CEO y director creativo del estudio, y yo contamos cómo se concibió y se hizo el juego. Salgo a partir del 0:35.',
      },
    ],
    team: 'Unas 13 personas, más colaboradores externos',
    ownership: [
      '15 de los 25 niveles, con sus arenas, puzles y cámaras; además de la supervisión del resto.',
      'La mentoría de un level designer junior.',
      'La localización a más de 20 idiomas: su implementación en el motor y el contacto con la empresa de localización que contrató nuestra editora, para que las traducciones llegaran a tiempo al estudio.',
    ],
    context: [
      'Un plataformas de acción 3D para niños con licencia de DreamWorks, publicado por Outright Games.',
      'Una producción de 12 meses con 13 personas, más un par de colaboradores externos.',
      '25 niveles: 5 reinos con 5 niveles cada uno (3 niveles principales, 1 set piece y 1 combate contra un jefe).',
      'Cámaras isométricas colocadas a mano, para una acción de ritmo rápido con varios dragones en pantalla.',
      '4 dragones que reunir según avanza el jugador, los cualés abren nuevos caminos en niveles anteriores, reforzando la rejugabilidad y la exploración.',
    ],
    problems: [
      {
        problem:
          '25 niveles en 12 meses, con habilidades de traversal que fallaban con facilidad ante geometría modelada ad hoc.',
        decision:
          'Construimos los niveles con un kit modular que compró el estudio, siguiendo unas reglas de diseño de niveles que escribimos en equipo.',
        outcome:
          'Las secciones de traversal y combate se cerraban mucho más rápido, con niveles de 10 minutos terminados en menos de 2 semanas. Pero aprender a usar el kit y sortear sus bugs añadió tensión a la producción.',
      },
      {
        problem:
          'Los puzles tenían que entenderse con claridad para niños, desde una cámara isométrica fija.',
        decision:
          'Inclinamos ligeramente la cámara para encuadrar llaves y cerraduras, señalando al jugador que algo requería de su atención.',
        outcome:
          'Los puzles eran más fáciles de entender para los niños, pero no podíamos esconder las soluciones ni usar layouts complejos para animar a explorar.',
      },
      {
        problem:
          'Todos los reinos son subterráneos, pero las cavernas tenían que parecer grandes con una cámara fija.',
        decision:
          'Con el tiempo que nos ahorró el kit modular, trabajamos con Arte en varias capas de visualización ajustadas al campo de visión de la cámara.',
        outcome:
          'Cavernas grandes y de aspecto complejo. Equilibrarlas con un gameplay claro fue difícil, pero funcionó.',
      },
    ],
    results: [
      'Lanzado el 23 de septiembre de 2022 en PC, PlayStation 4 y 5, Xbox One, Xbox Series X|S y Nintendo Switch.',
      '25 niveles en 5 reinos, 15 de ellos míos.',
      'Producción exitosa, con flujos de trabajo claros y localizado a más de 20 idiomas.',
    ],
    lessons: [
      'Dejar tiempo para aprender una herramienta nueva. El kit modular fue una buena idea, pero en un proyecto de 12 meses no pudimos aprender a usarlo del todo ni arreglar los bugs que lo plagaban, y fuimos a matacaballo durante casi todo el proyecto.',
    ],
    imageAlts: [
      'Logo de DreamWorks Dragons: Legends of the Nine Realms.',
      'Un camino rocoso entre charcas de lava en el reino de fuego.',
      'Agujas de hielo y un arco helado en el reino de hielo.',
      'Una pared de caverna cubierta de cristales y raíces retorcidas.',
    ],
    sections: [
      {
        task: 'Cámaras y set pieces',
        taskExecution: [
          'En este proyecto teníamos que trabajar con cámaras colocadas a mano, con una vista isométrica que favorece la acción de ritmo rápido con varios dragones en pantalla.',
          'Por el camino quisimos evitar los cortes de cámara todo lo posible, para ayudar a la legibilidad y no marear con demasiados movimientos de cámara. Con esto en mente, creamos una cámara principal que sigue al jugador, mostrando siempre el camino hacia delante pero girándose cuando hace falta.',
          'Cuando hay puzles, arenas y secretos a la vista, la cámara suele transmitir de distintas formas que algo está pasando. Inclinando ligeramente la cámara para encuadrar llaves y cerraduras, hicimos que los puzles fueran más fáciles de entender para los niños.',
        ],
        taskImageAlt:
          'Un montaje de los dragones recorriendo cavernas de varios reinos, visto desde la cámara isométrica.',
        alts: [
          [
            'Set piece: Thunder a toda velocidad por una caverna oscura.',
            'Set piece: Plowhorn cruzando una caverna helada.',
          ],
          [
            "Un corte de cámara a la lava que sube, con la frase «Watch out, Thunder! That doesn't look good!».",
            'Puzle: Plowhorn entre cristales de hielo y de fuego.',
          ],
        ],
        captions: [
          '1. Para variar el ritmo, introdujimos set pieces con varios elementos, como lava o escombros que persiguen al jugador, o vientos helados que intentan frenarlo.',
          '2. Reservamos los cortes de cámara para momentos clave, como un peligro a punto de alcanzar al jugador o la revelación de un puzle que muestra lo que acaba de desbloquear un interruptor.',
        ],
      },
      {
        task: 'Pautas de diseño de niveles y modularización',
        taskExecution: [
          'El mundo de Dragons se divide en 5 reinos con 5 niveles cada uno, 25 niveles en total. En detalle, cada reino tiene: 3 niveles principales (con el foco en exploración, combate y narrativa); 1 set piece con mecánicas especiales; y 1 combate contra un jefe.',
          'Esta distribución reforzaba el aspecto de aventura del juego, con niveles más sencillos al principio que animaban a explorar. A medida que el jugador avanza a través de la narrativa concreta de cada reino e incorpora nuevos dragones al grupo, factorizamos la habilidades principales de cada dragón en esa exploración y progreso de los niveles, de uno en uno.',
          'Dicho progreso en la historia, descubriendo nuevas mecánicas y enemigos y completando su propio escuadrón de dragones, desbloquea nuevos caminos en niveles anteriores. Como cada nivel (a excepción de los set-pieces y los jefes) tiene 3 cristales, para conseguir todos los cristales el jugador tiene que volver atrás y combinar las habilidades específicas de los cuatro dragones.',
          'Centrándonos en la producción en sí, y junto a la introducción una amplia variedad de interactuables para expandir la jugabilidad (cristales explosivos, ráfagas de viento, pozos de lava, pinchos, muros de hielo...), introdujimos un plugin para crear niveles de forma modular. Esto nos dio flexibilidad para crear geometrías precisas sin preocuparnos demasiado de que las habilidades de movimiento fallasen: con un conjunto de módulos de geometría fijos, nos adaptamos a unas reglas de diseño de niveles preestablecidas y cerramos las secciones de traversal y combate mucho más rápido y eficientemente.',
          'Esta modularización nos dio tiempo para repensar los entornos junto con Arte. Por diégesis, todos los reinos son subterráneos, así que trabajamos en varias capas de visualización ajustadas al FOV de la cámara, con detalles que sugerían que estábamos en cavernas grandes y complejas. Ajustarlo a la necesidad de un gameplay claro fue difícil, pero satisfactorio.',
        ],
        alts: [
          [
            'Thunder cruzando un camino de la caverna, con la pista «The dragons must keep moving».',
            'Thunder volando sobre una amplia caverna.',
          ],
          [
            'Puzle: un bloque móvil junto a un camino bloqueado por cristales.',
            'Puzle: un bloque móvil junto a una charca de lava en el reino de fuego.',
          ],
        ],
        captions: [
          '1. Alejábamos la cámara siempre que podíamos para que los niveles parecieran más grandes y ricos.',
          '2. Los puzles de traversal consisten en seguir la pista de los bloques y de los cristales que los activan o desbloquean.',
        ],
        metrics: {
          title: 'Métricas de diseño de niveles',
          intro:
            'De la guía de diseño de niveles que escribimos en equipo, para todos los niveles del juego.',
          scale: 'Vista lateral. Cada cuadrado es 1 casilla.',
          gaps: [
            { value: '0–2 casillas', label: 'Se cruza volando' },
            { value: '3 casillas', label: 'Nunca' },
            { value: '4+ casillas', label: 'Solo con raíces' },
          ],
          heights: [
            { value: '1 casilla arriba', label: 'Se sube volando' },
            { value: '2 casillas arriba', label: 'Fuera de alcance' },
            { value: '2+ casillas abajo', label: 'Solo de bajada' },
          ],
          groups: [
            {
              title: 'Traversal',
              rules: [
                {
                  metric: '1 casilla = 1 m',
                  rule: 'La cuadrícula sobre la que se construye cada nivel. Una casilla es también una unidad de Unity.',
                },
                {
                  metric: '0–2 casillas',
                  rule: 'Cualquier dragón cruza volando un hueco así, en pasos de media casilla. No necesita marca, pero tiene que leerse con claridad desde la cámara en ese punto.',
                },
                {
                  metric: 'Nunca 3 casillas',
                  rule: 'Los huecos miden 2 casillas o menos, o 4 o más, para que el jugador nunca dude de si se pueden cruzar.',
                },
                {
                  metric: '4+ casillas',
                  rule: 'Un hueco así solo se cruza donde lo atraviesan raíces u otra pista visual.',
                },
                {
                  metric: '1 casilla arriba',
                  rule: 'Lo más alto que sube cualquier dragón, sea cual sea el hueco. 2 casillas hacia arriba quedan fuera de alcance a propósito.',
                },
                {
                  metric: '2+ casillas abajo',
                  rule: 'Las caídas así solo funcionan en un sentido: hacia abajo.',
                },
              ],
            },
            {
              title: 'Estructura de los niveles',
              rules: [
                {
                  metric: '3 áreas por nivel',
                  rule: 'Cada una con un tema claro, como «volar entre islas» o «llegar a la cima de la montaña», y al menos 3 pasos de dificultad creciente.',
                },
                {
                  metric: 'Cámara fija',
                  rule: 'Dentro de un área la cámara no gira: cada área es un diorama con un punto de vista claro.',
                },
                {
                  metric: '10–20 s',
                  rule: 'Las zonas de transición entre áreas: movimiento sencillo, y el único lugar donde gira la cámara.',
                },
                {
                  metric: 'Caminos alternativos',
                  rule: 'Los caminos que necesitan una mejora se separan al final de un área. Los caminos opcionales ocultos están en las zonas de transición.',
                },
                {
                  metric: '1–2 oleadas por arena',
                  rule: 'Los combates son breves. Un área de combate combina una arena pequeña que presenta a un enemigo con otra más grande de dos oleadas, 3 oleadas en total, y cada arena tiene su propio giro: nieve, vientos fuertes, columnas que bloquean proyectiles.',
                },
              ],
            },
            {
              title: 'Cámaras',
              rules: [
                {
                  metric: 'Al menos 45°',
                  rule: 'Las cámaras nunca se inclinan menos: el juego no tiene horizonte, y los planos más bajos cuestan demasiado rendimiento.',
                },
                {
                  metric: 'Jugarlo al revés',
                  rule: 'Cada nueva posición de cámara lleva justo antes una copia de la anterior, y cada nivel se juega al revés para comprobar sus cámaras.',
                },
              ],
            },
          ],
        },
      },
    ],
  },
  '10_spirit': {
    genre: 'Mundo abierto',
    overview:
      'Un juego de mundo abierto narrativo y relajado, basado en el universo de Spirit, en el que los jugadores exploran la fauna de un valle a lomos de Spirit y descubren los secretos de un antiguo mapa del tesoro relacionado con la madre de Lucky.',
    summary:
      'Hice a la vez de Game Designer y Producer mientras nos llevábamos la producción a casa y sacábamos adelante el proyecto durante la pandemia de COVID. Me ocupé de la localización, las tareas del proyecto, las reuniones con el cliente externo, la UI y, junto a otro diseñador, el diseño de niveles.',
    highlights: [
      'Creé los flujos de producción en Hack N Plan para un equipo de más de 10 personas y dirigí el día a día, gestionando los hitos y el reporting a stakeholders internos y externos.',
      'Fui mentor de artistas y game designers, generé confianza con los equipos de Arte y Programación y ayudé a cultivar una cultura sana en la empresa.',
      'Compartí el diseño de niveles con otro diseñador y me hice cargo del mapa del mundo: desarrollé la funcionalidad desde el concepto hasta la implementación final.',
      'Creé varios puzles de traversal, animales y coleccionables para poblar el mapa del mundo.',
    ],
    team: '11 personas en el equipo principal',
    ownership: [
      'El mapa del mundo, desde el concepto hasta la implementación final, incluido su tamaño de 5 km².',
      'El diseño de niveles, compartido con otro diseñador: puzles de traversal, animales y coleccionables por todo el mapa.',
      'La producción: flujos de trabajo, hitos, el día a día y el reporting a stakeholders internos y externos.',
      'La localización, tareas de UI y las reuniones con el cliente externo.',
    ],
    context: [
      'Un juego narrativo de mundo abierto con licencia de DreamWorks, publicado por Outright Games.',
      'El cliente externo pidió que montar a Spirit se sintiera como una experiencia en plena naturaleza, con paisajes que contemplar y espacio para recorrer.',
      'Un equipo principal de 11 personas que se llevó la producción a casa durante la pandemia de COVID.',
      'Siete plataformas, incluido el streaming en la nube en Stadia y Amazon Luna.',
    ],
    problems: [
      {
        problem:
          'Montar a Spirit tenía que sentirse como un viaje por la naturaleza, con paisajes que contemplar y espacio para recorrer.',
        decision:
          'Tras algunas pruebas, fijé el mapa del mundo en 5 km², con distintos biomas alrededor de un lago central.',
        outcome:
          'Daba la sensación de cabalgar por una región real. El equipo de Programación tuvo que cargar el terreno por fragmentos, lo que funcionó en todas las plataformas y permitió más detalle, pero nos frenó durante un tiempo.',
      },
      {
        problem:
          'La pandemia de COVID mandó la producción a casa en mitad del proyecto.',
        decision:
          'Creé los flujos de producción y dirigí el día a día, gestionando los hitos y el reporting a stakeholders internos y externos.',
        outcome:
          'Sacamos el proyecto adelante y lo lanzamos en siete plataformas.',
      },
    ],
    results: [
      'Lanzado en junio de 2021 en PC, PlayStation 4, Xbox One, Xbox Series X|S, Nintendo Switch, Stadia y Amazon Luna.',
      'Un mapa del mundo de 5 km², cargado por fragmentos en todas las plataformas.',
    ],
    lessons: [
      'Vigilar la ambición en la preproducción. El mapa de 5 km² necesitaba cargar el terreno por fragmentos, algo que acabó funcionando en todas las plataformas pero nos frenó durante un tiempo.',
      'Empezar pronto con la UI. Le importaba mucho más a nuestra editora que a nosotros, y en los siguientes proyectos empezamos con ella antes.',
    ],
    imageAlts: [
      "Logo de DreamWorks Spirit: Lucky's Big Adventure.",
      'Tres jinetes a caballo contemplando un valle de árboles en flor.',
      'Lucky saludando a Spirit en un prado.',
      'Lucky montando a Spirit a orillas del lago.',
      'Caballos y jinetes reunidos en un claro del bosque.',
    ],
    sections: [
      {
        task: 'El mapa del mundo',
        taskExecution: [
          'Spirit tiene un mapa de 5 km², uno de los principales retos del proyecto. Yo estaba a cargo de la funcionalidad y decidí ese tamaño porque uno de los mandatos del cliente externo era que montar a Spirit fuera una experiencia en plena naturaleza, con paisajes que contemplar y espacio suficiente para recorrer. Tras algunas pruebas, nos convenció mucho la sensación de atravesar una región real, con distintos biomas y rincones con encanto, así que nos quedamos con ese tamaño.',
          'Sin embargo, esto no salió gratis: el equipo de Programación tuvo que optar por una partición del mapa que carga y descarga fragmentos de terreno en tiempo real. Acabó funcionando en todas las plataformas y permitió más detalle, pero fue un lastre durante un tiempo. Fue una lección de humildad sobre los peligros de ser demasiado ambicioso en la preproducción.',
        ],
        alts: [
          [
            'Montando a Spirit por el valle de noche, hacia un marcador de misión.',
            'Montando a Spirit por un camino de tierra, hacia un marcador de misión.',
          ],
          [
            'Cabalgando junto al lago, hacia un marcador de misión.',
            'Cabalgando por un cañón rocoso al atardecer.',
          ],
          [
            'Un arroyo que corre entre rocas y helechos.',
            'Un sendero del bosque entre rocas y árboles.',
          ],
        ],
        captions: [
          '1. Queríamos que montar a Spirit se sintiera muy fluido, así que la cámara se alejaba para que los jugadores pudieran disfrutar del paisaje.',
          '2. El lago era un elemento central del juego: todos los biomas lo rodean por un lado u otro, con paisajes muy distintos.',
          '3. Trabajamos con artistas de entornos para crear rincones con encanto en varios lugares clave por los que el jugador pasaría a menudo.',
        ],
      },
    ],
  },
  '09_ceuProject': {
    highlights: [
      'Impartí Experiencias Avanzadas y Diseño de Videojuegos, centradas en los videojuegos de realidad virtual y su interacción con entornos reales y virtuales.',
      'Amplié el role-play de producción hasta convertirlo en una campaña en la que cada alumno afrontaba situaciones reales de la producción de un videojuego.',
    ],
  },
  '08_utadProject': {
    highlights: [
      'Impartí Mecánicas de Juego (I), Diseño para Nuevas Plataformas, Proyectos II y VI, IA para Diseñadores y varios talleres de Unity.',
      'Responsable de evaluar trabajos como GDD, preparar materiales académicos y organizar tutorías en estas asignaturas.',
      'Impulsé varias actividades de role-play como productor, ayudando a los alumnos a desarrollar proyectos en condiciones similares a las de la industria.',
    ],
  },
  '07_2100': {
    genre: 'Curso de formación',
    overview:
      'Un curso de formación con algo de progresión. Diseñado para enseñar a los empleados a desenvolverse de cara al público.',
    highlights: [
      'Pasé a un rol más integral y acerqué a artistas y agentes de customer success al desarrollo de videojuegos.',
      'Revisé cursos anteriores para elaborar informes sobre diseño, UX y mecánicas de juego.',
    ],
  },
  '06_merchants2': {
    genre: 'Aventura gráfica / Curso de formación',
    overview:
      'Una experiencia de 10 horas sobre cómo negociar en distintas situaciones, de la táctica a la estrategia general. Mi papel fue supervisar el remake como Product Manager y mejorar la UX como Game Designer.',
    highlights: [
      'Ayudé a portar Merchants a tecnologías web modernas, simplificando la UX y sentando las bases de otros proyectos.',
      'Asumí varias tareas de producción para cubrir un rol necesario, lo que puso de manifiesto la necesidad de un productor a tiempo completo.',
    ],
  },
  '05_futbol4': {
    genre: 'Fútbol fantasy',
    overview:
      'Llamado Epic Eleven durante el desarrollo, este proyecto aspiraba a ser uno de los primeros juegos de fútbol fantasy de España.',
    highlights: [
      'Desarrollé el gameplay principal junto con el CEO.',
      'Equilibré los salarios de los jugadores y ajusté el peso de las estadísticas en su valoración.',
    ],
  },
  '04_futbolstars': {
    genre: 'Puzle deportivo',
    overview:
      'Mi primer proyecto profesional, en el que creé niveles sin parar y me familiaricé con Unity rodeado de veteranos con más de 20 años de experiencia.',
    highlights: [
      'Creé casi 280 niveles en 6 meses con Unity 4.6; 68 llegaron al producto final.',
      'Hice tareas de QA durante la fase de lanzamiento del juego.',
      'Publicado en Play Store y App Store en 2014. Ya no está disponible.',
    ],
  },
  '03_developers': {
    genre: 'Tycoon',
    overview:
      'Nuestro intento de desarrollar un juego con un presupuesto real: creamos un concepto para optar a una ayuda europea. Como no la conseguimos, el proyecto quedó aparcado indefinidamente.',
    highlights: [
      'Creé todo el concepto del juego y el GDD.',
      'Documenté todos los sistemas del juego.',
    ],
  },
  '02_mercenaries': {
    genre: 'RPG de estrategia',
    overview:
      'Nuestro segundo intento fue una adaptación de Crownless al mercado móvil, para pulir nuestras habilidades en juegos para móviles.',
    highlights: [
      'Creé los arquetipos de personajes y la economía del juego.',
      'Planteé la economía como F2P.',
    ],
  },
  '01_crownless': {
    genre: 'RPG de acción',
    overview:
      'Nuestro primer juego fue un JRPG que buscaba recrear el espíritu de los clásicos de PSX.',
    highlights: [
      'Escribí el tratamiento del guion de toda la aventura.',
      'Diseñé las mecánicas principales en torno a los 7 personajes jugables.',
      'Dirigí el desarrollo como productor.',
    ],
  },
};

export default projects;
