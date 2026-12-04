/**
 * Interface text in both languages: navigation, buttons, headings and
 * labels. Page content (bios, projects, the résumé) lives in the data
 * files, with Spanish versions in `src/data/es/`.
 *
 * `es` must have every key `en` has; TypeScript enforces it.
 */

import type { Lang } from '@/lib/i18n';

const en = {
  langName: 'English',
  languageSwitch: {
    label: 'Language',
    /** Tooltip on the link to the other language. */
    goTo: 'Read this site in English',
  },
  skipToContent: 'Skip to content',
  /** The section menu of About, Experience and the case studies. */
  onThisPage: 'On this page',
  opensInNewTab: '(opens in new tab)',
  nav: {
    primary: 'Primary',
    home: 'home',
    about: 'About',
    experience: 'Experience',
    portfolio: 'Portfolio',
    archive: 'Archive',
    contact: 'Contact',
    devlog: 'Devlog',
    /** Tooltip under SRB, the home link, on desktop. */
    homePage: 'Home page',
    menu: 'Navigation menu',
  },
  theme: {
    label: 'Theme',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
  },
  cv: {
    button: 'CV',
    buttonLabel: 'Download CV (PDF, in English)',
    download: 'Download CV (PDF)',
    /** Tooltip on the CV buttons: which language the PDF is in. */
    tooltip:
      'The CV is in English. To get it in Spanish, change the language in the menu',
    /** The same, under the CV button in the phone menu, above Language. */
    menuNote: 'In English. Change the language below',
    linksLabel: 'CV in English (PDF):',
  },
  hero: {
    openToWork: 'Open to work',
    currently: 'Currently',
    seeWork: 'See my work',
    pauseVideo: 'Pause the background video',
    playVideo: 'Play the background video',
  },
  home: {
    selectedWork: 'Selected work',
    allProjects: 'All projects',
    byTheNumbers: 'By the numbers',
    whatIBring: 'What I bring',
    testimonials: 'What colleagues say',
  },
  testimonial: {
    /** "Level Designer at AHEARTFULOFGAMES" */
    at: 'at',
    readFull: 'Read the full recommendation on LinkedIn',
  },
  footer: {
    source: 'Source',
    lastUpdated: 'Last updated',
    explore: 'Explore',
    connect: 'Connect',
    /** Over the CV download buttons. */
    cvs: 'CV in English (PDF)',
    backToTop: 'Back to top',
    legal:
      'All game titles, trademarks, footage and screenshots belong to their respective owners and are shown here for portfolio purposes only.',
  },
  contact: {
    title: 'Get in Touch',
    responseTime: 'Usually respond within 24 hours',
    findMeOn: 'Or find me on',
    openToWork: 'Open to work',
  },
  about: {
    title: 'About Me',
  },
  experience: {
    title: 'Experience',
    skills: 'Skills',
    tools: 'Tools',
    resume: 'Resume',
    education: 'Education',
    courses: 'Courses',
    coursesTitle: 'University Courses',
    credits: 'Full game credits on MobyGames',
    present: 'Present',
    /** Before each course's code in the university's syllabus. */
    code: 'Code',
  },
  portfolio: {
    title: 'Portfolio',
    /** The page's intro, one paragraph each: a light note of what's ahead. */
    intro: [
      'Ninja turtles, dragons and an adventurous horse: three console games and their case studies.',
      "Between them you'll find blockouts, level maps, production pipelines and various elements of level design. In short, an honest look at my roles in professional productions and what I'd do differently next time.",
    ],
    selectedProjects: 'Selected Projects',
    /** The button to the Archive at the foot of the page, and its tooltip. */
    archiveLink: 'See the Archive',
    archiveNote: 'Past professional projects and indie development',
    responsibilities: 'Responsibilities',
    released: 'Released',
    facts: 'Project facts',
    studio: 'Studio',
    publisher: 'Publisher',
    genre: 'Genre',
    platforms: 'Platforms',
    releaseDate: 'Released',
    inProgress: 'In progress',
    engine: 'Engine',
    techStack: 'Tech stack',
    /** The store page's fact, e.g. Steam. */
    store: 'Store',
    team: 'Team',
    onProject: 'On the project',
    myRole: 'My role',
    owned: 'What I owned',
    links: 'Links',
    context: 'Context and constraints',
    problems: 'Problems, decisions, outcomes',
    problem: 'Problem',
    decision: 'Decision',
    outcome: 'Outcome',
    results: 'Results',
    lessons: "What I'd do differently",
    compare: 'Compare',
    mapKey: 'Map key',
    intensity: 'Intensity',
    metricGaps: 'Gaps',
    metricHeights: 'Heights',
    enlarge: '(enlarge)',
    lightbox: 'Enlarged media',
    closeLightbox: 'Close',
    previousItem: 'Previous image',
    nextItem: 'Next image',
    allProjects: 'All projects',
    otherProjects: 'Other projects',
    nextProject: 'Next project',
    screenshots: 'Screenshots',
    previousScreenshot: 'Previous screenshot',
    nextScreenshot: 'Next screenshot',
    playTrailer: 'Play the trailer',
    trailer: 'Trailer',
    previousMedia: 'Previous images',
    nextMedia: 'Next images',
    pauseClips: 'Pause the clips',
    playClips: 'Play the clips',
    videoCredit: 'Official video. All rights belong to their owners.',
    walkthrough: 'Narrated walkthrough',
    walkthroughVersions: 'Version',
    walkthroughVersion: { full: 'Full', short: 'Short' },
    playWalkthrough: 'Play the walkthrough',
    walkthroughNote: 'Narrated by me, in English.',
    watchOnYouTube: 'Watch on YouTube',
  },
  archive: {
    title: 'Archive',
    /** The page's intro, one paragraph each, in the tone of Portfolio's. */
    intro: [
      'Training courses, fantasy football and a kingdom without a crown: the projects that came before the console games.',
      "Here you'll find my first steps as a professional, from churning out puzzle levels to designing serious games, along with the indie games we made at Pelta Games to learn the craft. In short, where it all began.",
    ],
    otherProjects: 'Other Projects',
    learningProjects: 'Learning Projects',
  },
  notFound: {
    title: 'Page Not Found',
    message: "The page you're looking for doesn't exist or has been moved.",
    home: 'Go Home',
    contact: 'Contact Me',
  },
};

export type UiStrings = typeof en;

const es: UiStrings = {
  langName: 'Español',
  languageSwitch: {
    label: 'Idioma',
    goTo: 'Leer esta web en español',
  },
  skipToContent: 'Saltar al contenido',
  onThisPage: 'En esta página',
  opensInNewTab: '(se abre en una pestaña nueva)',
  nav: {
    primary: 'Principal',
    home: 'inicio',
    about: 'Sobre mí',
    experience: 'Experiencia',
    portfolio: 'Portfolio',
    archive: 'Archivo',
    contact: 'Contacto',
    devlog: 'Devlog',
    homePage: 'Página de inicio',
    menu: 'Menú de navegación',
  },
  theme: {
    label: 'Tema',
    toLight: 'Cambiar a modo claro',
    toDark: 'Cambiar a modo oscuro',
  },
  cv: {
    button: 'CV',
    buttonLabel: 'Descargar CV (PDF, en español)',
    download: 'Descargar CV (PDF)',
    tooltip:
      'El CV está en español. Para tenerlo en inglés, cambia el idioma en el menú',
    menuNote: 'En español. Cambia el idioma abajo',
    linksLabel: 'CV en español (PDF):',
  },
  hero: {
    openToWork: 'Disponible',
    currently: 'Actualmente',
    seeWork: 'Ver mi trabajo',
    pauseVideo: 'Pausar el vídeo de fondo',
    playVideo: 'Reproducir el vídeo de fondo',
  },
  home: {
    selectedWork: 'Trabajo destacado',
    allProjects: 'Todos los proyectos',
    byTheNumbers: 'En cifras',
    whatIBring: 'Qué aporto',
    testimonials: 'Lo que dicen mis compañeros',
  },
  testimonial: {
    at: 'en',
    readFull: 'Leer la recomendación completa en LinkedIn',
  },
  footer: {
    source: 'Código fuente',
    lastUpdated: 'Última actualización:',
    explore: 'Explorar',
    connect: 'Encuéntrame',
    cvs: 'CV en español (PDF)',
    backToTop: 'Volver arriba',
    legal:
      'Todos los títulos, marcas, vídeos y capturas de los juegos pertenecen a sus respectivos propietarios y se muestran aquí solo como portfolio.',
  },
  contact: {
    title: 'Hablemos',
    responseTime: 'Suelo responder en menos de 24 horas',
    findMeOn: 'O encuéntrame en',
    openToWork: 'Qué busco',
  },
  about: {
    title: 'Sobre mí',
  },
  experience: {
    title: 'Experiencia',
    skills: 'Habilidades',
    tools: 'Herramientas',
    resume: 'Trayectoria',
    education: 'Formación',
    courses: 'Asignaturas',
    coursesTitle: 'Asignaturas impartidas',
    credits: 'Créditos completos en MobyGames',
    present: 'Actualidad',
    code: 'Código',
  },
  portfolio: {
    title: 'Portfolio',
    intro: [
      'Tortugas ninja, dragones y un caballo aventurero: tres juegos de consola y sus correspondientes casos de estudio.',
      'Entre los tres encontrarás blockouts, mapas de niveles, pipelines de producción y varios elementos del diseño de niveles. En definitiva, una mirada honesta de mis roles en producciones profesionales y lo que haría diferente la próxima vez.',
    ],
    selectedProjects: 'Proyectos destacados',
    archiveLink: 'Ver el Archivo',
    archiveNote: 'Proyectos profesionales anteriores y desarrollo indie',
    responsibilities: 'Responsabilidades',
    released: 'Lanzado en',
    facts: 'Datos del proyecto',
    studio: 'Estudio',
    publisher: 'Editora',
    genre: 'Género',
    platforms: 'Plataformas',
    releaseDate: 'Lanzamiento',
    inProgress: 'En desarrollo',
    engine: 'Motor',
    techStack: 'Tecnología',
    store: 'Tienda',
    team: 'Equipo',
    onProject: 'En el proyecto',
    myRole: 'Mi rol',
    owned: 'De qué fui responsable',
    links: 'Enlaces',
    context: 'Contexto y restricciones',
    problems: 'Problemas, decisiones y resultados',
    problem: 'Problema',
    decision: 'Decisión',
    outcome: 'Resultado',
    results: 'Resultados',
    lessons: 'Qué haría distinto',
    compare: 'Comparar',
    mapKey: 'Leyenda del mapa',
    intensity: 'Intensidad',
    metricGaps: 'Huecos',
    metricHeights: 'Alturas',
    enlarge: '(ampliar)',
    lightbox: 'Imagen ampliada',
    closeLightbox: 'Cerrar',
    previousItem: 'Imagen anterior',
    nextItem: 'Imagen siguiente',
    allProjects: 'Todos los proyectos',
    otherProjects: 'Otros proyectos',
    nextProject: 'Proyecto siguiente',
    screenshots: 'Capturas',
    previousScreenshot: 'Captura anterior',
    nextScreenshot: 'Captura siguiente',
    playTrailer: 'Ver el tráiler',
    trailer: 'Tráiler',
    previousMedia: 'Imágenes anteriores',
    nextMedia: 'Imágenes siguientes',
    pauseClips: 'Pausar los clips',
    playClips: 'Reproducir los clips',
    videoCredit:
      'Vídeo oficial. Todos los derechos pertenecen a sus propietarios.',
    walkthrough: 'Recorrido narrado',
    walkthroughVersions: 'Versión',
    walkthroughVersion: { full: 'Completa', short: 'Corta' },
    playWalkthrough: 'Ver el recorrido',
    walkthroughNote: 'Narrado por mí, en inglés.',
    watchOnYouTube: 'Ver en YouTube',
  },
  archive: {
    title: 'Archivo',
    intro: [
      'Cursos de formación, fútbol fantasy y un reino sin corona: los proyectos que vinieron antes de los juegos de consola.',
      'Aquí encontrarás mis primeros pasos como profesional, desde producir niveles de puzles a destajo hasta diseñar juegos serios, junto con los juegos indie que hicimos en Pelta Games para aprender el oficio. En definitiva, donde empezó todo.',
    ],
    otherProjects: 'Otros proyectos',
    learningProjects: 'Proyectos de aprendizaje',
  },
  notFound: {
    title: 'Página no encontrada',
    message: 'La página que buscas no existe o se ha movido.',
    home: 'Ir al inicio',
    contact: 'Contactar',
  },
};

const ui: Record<Lang, UiStrings> = { en, es };

/** The interface text for a language. */
export function t(lang: Lang): UiStrings {
  return ui[lang];
}
