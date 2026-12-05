/**
 * The words every page shares, in English: the menu, the footer, the CV
 * and theme buttons, and the page shown for a broken link. The Spanish
 * version is `../es/site.ts`.
 */

export const site = {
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
  /** The page shown for a link that leads nowhere. */
  notFound: {
    title: 'Page Not Found',
    message: "The page you're looking for doesn't exist or has been moved.",
    home: 'Go Home',
    contact: 'Contact Me',
  },
};

export type SiteText = typeof site;
