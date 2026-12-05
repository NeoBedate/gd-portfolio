/**
 * The words every page shares, in Spanish: the Spanish version of
 * `../en/site.ts`, in the same order.
 */

import type { SiteText } from '../en/site';

export const site: SiteText = {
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
  notFound: {
    title: 'Página no encontrada',
    message: 'La página que buscas no existe o se ha movido.',
    home: 'Ir al inicio',
    contact: 'Contactar',
  },
};
