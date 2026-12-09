/**
 * The Portfolio page in Spanish, and the headings and buttons every case
 * study shares: the Spanish version of `../en/portfolio.ts`, in the same
 * order. The games themselves are in `projects.ts`.
 */

import type { PortfolioText } from '../en/portfolio';

export const portfolio: PortfolioText = {
  title: 'Portfolio',
  description:
    "Diseño de niveles y producción en 3 juegos de consola: TMNT: Mutants Unleashed, DreamWorks Dragons: Legends of the Nine Realms y DreamWorks Spirit: Lucky's Big Adventure.",
  intro: [
    'Tortugas ninja, dragones y un caballo aventurero: tres juegos de consola y sus correspondientes casos de estudio.',
    'Entre los tres encontrarás blockouts, mapas de niveles, pipelines de producción y varios elementos del diseño de niveles. En definitiva, una mirada honesta de mis roles en producciones profesionales y lo que aprendí de mis errores mientras aprendía la artesanía que es hacer videojuegos.',
  ],
  selectedProjects: 'Proyectos destacados',
  archiveLink: 'Ver el Archivo',
  archiveNote: 'Proyectos profesionales previos y desarrollo indie',

  // The case studies, from here down.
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
};
