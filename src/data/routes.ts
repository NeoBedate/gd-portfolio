import { t } from '@/data/i18n/ui';
import { type Lang, localizePath } from '@/lib/i18n';
import { AUTHOR_NAME } from '@/lib/utils';

type NavKey =
  | 'about'
  | 'experience'
  | 'portfolio'
  | 'archive'
  | 'contact'
  | 'devlog';

export interface Route {
  /** The English label. Use {@link routeLabel} to show it. */
  label: string;
  /** The English path. Use {@link routeHref} to link to it. */
  path: string;
  /** Key of the label in the interface text (`t(lang).nav`). */
  key?: NavKey;
  index?: boolean;
  primary?: boolean;
  /** The page exists in English only, so every language links to it. */
  englishOnly?: boolean;
  /**
   * The block of the phone menu the link sits in: the work a studio comes
   * for, or everything else.
   */
  group?: 'work' | 'more';
}

// The header's order: the work first, then the rest.
const routes: Route[] = [
  {
    index: true,
    label: AUTHOR_NAME,
    path: '/',
  },
  {
    label: 'Experience',
    key: 'experience',
    path: '/experience',
    group: 'work',
  },
  {
    label: 'Portfolio',
    key: 'portfolio',
    path: '/portfolio',
    group: 'work',
  },
  {
    label: 'Contact',
    key: 'contact',
    path: '/contact',
    group: 'work',
  },
  /*{
    label: 'Writing',
    path: '/writing',
  },
  {
    label: 'Stats',
    path: '/stats',
  },*/
  {
    label: 'About',
    key: 'about',
    path: '/about',
    group: 'more',
  },
  {
    label: 'Archive',
    key: 'archive',
    path: '/archive',
    primary: true,
    group: 'more',
  },
];

/**
 * The devlog. It joins the header with its first published update: until
 * then its page only says that nothing is published yet.
 */
export const devlogRoute: Route = {
  label: 'Devlog',
  key: 'devlog',
  path: '/devlog',
  englishOnly: true,
  group: 'more',
};

/**
 * The header's links, in order: Experience, Portfolio, Contact, Devlog,
 * About, Archive. The devlog only when it has an update to show.
 */
export function navRoutes(withDevlog: boolean): Route[] {
  const links = routes.filter((route) => !route.index);
  if (!withDevlog) return links;

  const about = links.findIndex((route) => route.key === 'about');
  return [...links.slice(0, about), devlogRoute, ...links.slice(about)];
}

/** A route's label in the given language. */
export function routeLabel(route: Route, lang: Lang): string {
  return route.key ? t(lang).nav[route.key] : route.label;
}

/** Where a route's link points in the given language. */
export function routeHref(route: Route, lang: Lang): string {
  return route.englishOnly ? route.path : localizePath(route.path, lang);
}

export default routes;
