/**
 * The Experience page in Spanish: the Spanish version of
 * `../en/experience.ts`, in the same order. Only the words are here; the
 * company descriptions, skills and courses are keyed by the ids and names
 * the English file uses, so dates, logos and links are edited there. Job
 * titles and degree names stay in English.
 */

import profile from '@/data/profile.json';
import { AUTHOR_NAME } from '@/lib/utils';

import type { ExperienceText } from '../en/experience';

export const experience: ExperienceText = {
  title: 'Experiencia',
  description: `Trayectoria completa de ${AUTHOR_NAME}: AHEARTFULOFGAMES, CEU San Pablo, U-TAD, Gamelearn, Unusual Wonder.`,
  summary: [
    'Diseño espacios de acción para juegos de consola: traversal, arenas de combate y cámaras.',
    `En mis ${profile.professionalYears} años en la industria he lanzado 3 juegos de consola con licencias de DreamWorks y Nickelodeon (publicados por Outright Games) en PC, PlayStation, Xbox y Nintendo Switch, y dirigí el equipo de diseño de niveles que entregó los 40 niveles de TMNT: Mutants Unleashed. En AHEARTFULOFGAMES tuve un doble rol en diseño y producción, de los pipelines en Jira al día a día con clientes externos, mientras el estudio crecía de 6 a 31 personas.`,
    'También he enseñado diseño de videojuegos en la universidad a más de 300 alumnos, y ahora hago consultoría de diseño de juego y de niveles en un juego de acción 3D sin anunciar (bajo NDA).',
  ],
  skills: 'Habilidades',
  tools: 'Herramientas',
  resume: 'Trayectoria',
  education: 'Formación',
  courses: 'Asignaturas',
  coursesTitle: 'Asignaturas impartidas',
  credits: 'Créditos completos en MobyGames',
  present: 'Actualidad',
  code: 'Código',
};

/** Company descriptions, by id in `../en/experience.ts`. */
export const companyDescriptions: Record<string, string> = {
  '07_freelance':
    'Consultoría en un juego de acción 3D sin anunciar, bajo NDA.',
  '06_ahog':
    'AHEARTFULOFGAMES fue un estudio centrado en juegos de acción para niños y adolescentes. Nuestro objetivo era hacer juegos de calidad para ese público, un segmento del mercado al que se suele tratar mal en creatividad, complejidad de mecánicas y profundidad de contenido. Buscábamos mundos ricos, retos divertidos y representaciones sociales y visuales creíbles en nuestro trabajo con varias licencias conocidas, siempre con presupuestos de producción ajustados.',
  '05_ceu':
    'Esta universidad privada me dio la oportunidad de enseñar a ingenieros informáticos y arquitectos los fundamentos de los entornos virtuales a través de los videojuegos y el diseño de niveles, además de algunas nociones de producción de videojuegos.',
  '04_utad':
    'Volví a la universidad que me abrió las puertas de los videojuegos para impartir varias asignaturas de diseño de videojuegos. Durante 3 años trabajé con más de 300 alumnos en asignaturas básicas y avanzadas, sobre todo de mecánicas, desarrollo para móviles, producción y gestión de proyectos. Todas las asignaturas que impartí están al final de esta página.',
  '03_gamelearn':
    'Esta empresa usaba videojuegos para formar a empleados en campos como la negociación, los recursos humanos, la gestión del tiempo o la fidelización de clientes, entre muchos otros. Durante mi año allí ayudé a portar un juego antiguo para mejorar su UX y a desarrollar los procesos para crear juegos mucho más rápido y con mejor tecnología.',
  '02_unusualwonder':
    'Empecé en los videojuegos con 11 meses de prácticas, haciendo tareas de Level Designer durante la mayor parte de ese tiempo. Después me ascendieron a Junior Game Designer y trabajé en Fútbol Cuatro Fantasy (antes Epic Eleven) el resto de mi etapa en la empresa, ampliando mis responsabilidades como diseñador y aprendiendo arte y programación de varios seniors. También fue donde adquirí mi experiencia en desarrollo para móviles: monetización free-to-play, flujos de pantallas para comunicar el alcance, whiteboxing de niveles en Unity, equilibrio de economías antes y después del lanzamiento y análisis de feedback para introducir nuevas funcionalidades.',
  '01_pelta':
    'Una comunidad informal de aspirantes a desarrolladores que se juntaron para pasarlo bien y aprender a hacer juegos, en paralelo a los otros trabajos que tuve en esa época.',
};

/** Skill group names, by the English name in `../en/experience.ts`. */
export const skillGroupNames: Record<string, string> = {
  'Level Design': 'Diseño de niveles',
  'Game Design': 'Diseño de juego',
  Production: 'Producción',
  Leadership: 'Liderazgo',
};

/** Skills, by their English name in `../en/experience.ts`. */
export const skillNames: Record<string, string> = {
  Traversal: 'Traversal',
  'Combat arenas': 'Arenas de combate',
  Cameras: 'Cámaras',
  Blockout: 'Blockout',
  'Modular kits': 'Kits modulares',
  Metrics: 'Métricas',
  'Level flowcharts': 'Diagramas de flujo',
  Puzzles: 'Puzles',
  'Open-world maps': 'Mapas de mundo abierto',
  'F2P monetization': 'Monetización F2P',
  'Economy balancing': 'Equilibrio de economías',
  'Screen flows': 'Flujos de pantallas',
  'Feedback analysis': 'Análisis de feedback',
  'Jira pipelines': 'Pipelines en Jira',
  Scheduling: 'Planificación',
  Documentation: 'Documentación',
  'Creative reviews': 'Revisiones creativas',
  'External clients': 'Clientes externos',
  Outsourcing: 'Outsourcing',
  Localization: 'Localización',
  'Team leadership': 'Dirección de equipos',
  Mentoring: 'Mentoría',
  Teaching: 'Docencia',
  Communication: 'Comunicación',
};

/** Course titles, by course code in `../en/experience.ts`. */
export const courseTitles: Record<string, string> = {
  DIVI_2_1_DVI: 'Mecánicas de Juego (I)',
  DIVI_2_A_PII: 'Proyectos II',
  DIVI_3_1_DNP: 'Diseño para Nuevas Plataformas',
  DIPI_4_2_PA: 'IA para Game Designers',
  DIVI_1_1_F2D3D: 'Diseño de Juegos 2D',
  DIVI_3_B_PVI: 'Proyectos VI',
  MA_GD_GM: 'Mecánicas de Juego',
};

/** Tool category labels, by the English category name. */
export const toolCategories: Record<string, string> = {
  Art: 'Arte',
  'Game Engines': 'Motores de juego',
  Languages: 'Lenguajes',
  Productivity: 'Productividad',
  'Project Management': 'Gestión de proyectos',
  'Version Control': 'Control de versiones',
};
