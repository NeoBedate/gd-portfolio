import fs from 'node:fs';
import path from 'node:path';

import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import CaseStudyList from '@/components/CaseStudy/CaseStudyList';
import CaseStudyRole from '@/components/CaseStudy/CaseStudyRole';
import CaseStudyWalkthrough from '@/components/CaseStudy/CaseStudyWalkthrough';
import ProblemCards from '@/components/CaseStudy/ProblemCards';
import ScreenshotViewer from '@/components/CaseStudy/ScreenshotViewer';
import SectionGallery from '@/components/CaseStudy/SectionGallery';
import CaseStudyPage, {
  caseStudyMetadata,
  caseStudyStaticParams,
} from '@/components/Pages/CaseStudyPage';
import type { ProjectDetails, Walkthrough } from '@/content/en/projects';
import { getCaseStudies, nextCaseStudy } from '@/lib/caseStudies';

const TMNT = 'tmnt-mutants-unleashed';
const DRAGONS = 'dragons-legends-of-the-nine-realms';
const SPIRIT = 'spirit-luckys-big-adventure';

describe('case-study pages', () => {
  it('exist for the three games, at the planned URLs, in portfolio order', () => {
    expect(getCaseStudies().map((p) => p.slug)).toEqual([
      TMNT,
      DRAGONS,
      SPIRIT,
    ]);
    expect(caseStudyStaticParams()).toEqual([
      { slug: TMNT },
      { slug: DRAGONS },
      { slug: SPIRIT },
    ]);
  });

  it('lead each game on to the next, and the last back to the first', () => {
    expect(nextCaseStudy(TMNT)?.slug).toBe(DRAGONS);
    expect(nextCaseStudy(DRAGONS)?.slug).toBe(SPIRIT);
    expect(nextCaseStudy(SPIRIT)?.slug).toBe(TMNT);
    expect(nextCaseStudy('no-such-game')).toBeUndefined();
  });

  it('give each page its own title, description and canonical URL', () => {
    const metadata = caseStudyMetadata(TMNT, 'en');

    expect(metadata.title).toBe(
      'Teenage Mutant Ninja Turtles: Mutants Unleashed · Lead Level Designer',
    );
    expect(metadata.description).toMatch(
      /^Lead Level Designer on Teenage Mutant Ninja Turtles: Mutants Unleashed\. Led a team of 4/,
    );
    expect(metadata.alternates?.canonical).toBe(
      'https://www.santibedate.com/portfolio/tmnt-mutants-unleashed/',
    );
    expect(caseStudyMetadata(TMNT, 'es').alternates?.canonical).toBe(
      'https://www.santibedate.com/es/portfolio/tmnt-mutants-unleashed/',
    );
  });

  it('give each page its own link-preview image, small enough for WhatsApp', () => {
    for (const { slug } of getCaseStudies()) {
      const images = [
        caseStudyMetadata(slug as string, 'en').openGraph?.images,
        caseStudyMetadata(slug as string, 'es').openGraph?.images,
      ];
      for (const list of images) {
        expect(list, slug).toEqual([
          expect.objectContaining({
            url: `/images/og/${slug}.jpg`,
            width: 1200,
            height: 630,
          }),
        ]);
      }
      const file = path.join(
        process.cwd(),
        'public',
        'images',
        'og',
        `${slug}.jpg`,
      );
      expect(fs.existsSync(file), file).toBe(true);
      expect(fs.statSync(file).size, file).toBeLessThan(300 * 1024);
    }
  });
});

// next/link drops the trailing slash in tests; the export adds it back.
describe('CaseStudyPage', () => {
  it('shows the game, my role and links to the next game and the portfolio', () => {
    render(<CaseStudyPage slug={TMNT} lang="en" />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Teenage Mutant Ninja Turtles: Mutants Unleashed',
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Lead Level Designer').length).toBeGreaterThan(
      0,
    );

    // The same two buttons at the top of the page and at its foot.
    const navs = screen.getAllByRole('navigation', { name: 'Other projects' });
    expect(navs).toHaveLength(2);
    for (const nav of navs) {
      const [all, next] = within(nav).getAllByRole('link');
      expect(all).toHaveAccessibleName('All projects');
      expect(all).toHaveAttribute(
        'href',
        expect.stringMatching(/^\/portfolio\/?$/),
      );
      expect(all).toHaveClass('nav-cv');
      expect(next).toHaveAccessibleName('Next project: Dragons');
      expect(next).toHaveAttribute(
        'href',
        expect.stringMatching(new RegExp(`^/portfolio/${DRAGONS}/?$`)),
      );
      expect(next).toHaveClass('nav-cv');
    }
  });

  it('links between the Spanish pages on the Spanish site', () => {
    render(<CaseStudyPage slug={DRAGONS} lang="es" />);

    const [nav] = screen.getAllByRole('navigation', {
      name: 'Otros proyectos',
    });
    expect(
      within(nav as HTMLElement).getByRole('link', {
        name: 'Todos los proyectos',
      }),
    ).toHaveAttribute('href', expect.stringMatching(/^\/es\/portfolio\/?$/));
    expect(
      within(nav as HTMLElement).getByRole('link', {
        name: 'Proyecto siguiente: Spirit',
      }),
    ).toHaveAttribute(
      'href',
      expect.stringMatching(new RegExp(`^/es/portfolio/${SPIRIT}/?$`)),
    );
  });

  it('leads from the last game back to the first', () => {
    render(<CaseStudyPage slug={SPIRIT} lang="en" />);

    const [nav] = screen.getAllByRole('navigation', { name: 'Other projects' });
    expect(
      within(nav as HTMLElement).getByRole('link', {
        name: 'Next project: TMNT',
      }),
    ).toHaveAttribute(
      'href',
      expect.stringMatching(new RegExp(`^/portfolio/${TMNT}/?$`)),
    );
  });

  it("leaves colleagues' words to the home page", () => {
    for (const slug of [TMNT, DRAGONS, SPIRIT]) {
      const { container, unmount } = render(
        <CaseStudyPage slug={slug} lang="en" />,
      );
      expect(container.querySelector('blockquote'), slug).toBeNull();
      unmount();
    }
  });

  it('lists in its menu only the sections below it', () => {
    render(<CaseStudyPage slug={TMNT} lang="en" />);

    const menu = screen.getByRole('navigation', { name: 'On this page' });
    expect(
      within(menu)
        .getAllByRole('link')
        .map((link) => link.textContent),
    ).toEqual([
      'Narrated walkthrough',
      'Traversal and combat solutions',
      'Creative challenges',
      'Camera work',
      'Level Guidelines',
      'Production pipeline',
      'Level maps',
    ]);
  });

  it('splits a section with a visual in halves, swapping sides from one section to the next', () => {
    const { container } = render(<CaseStudyPage slug={TMNT} lang="en" />);

    const layout = (title: string) => {
      const section = screen
        .getByRole('heading', { level: 2, name: title })
        .closest('section') as HTMLElement;
      return [...section.classList]
        .filter((name) => name.startsWith('case-study-section--'))
        .join(' ');
    };
    expect(layout('Traversal and combat solutions')).toBe(
      'case-study-section--full',
    );
    expect(layout('Creative challenges')).toBe(
      'case-study-section--split case-study-section--text-end',
    );
    expect(layout('Camera work')).toBe(
      'case-study-section--split case-study-section--text-start',
    );
    expect(layout('Level Guidelines')).toBe(
      'case-study-section--split case-study-section--text-end',
    );
    expect(layout('Production pipeline')).toBe(
      'case-study-section--split case-study-section--text-start',
    );
    // The level maps' text runs across; each level gets a row, its maps
    // beside its chart (the bridge has two, the deck and under it).
    expect(layout('Level maps')).toBe('case-study-section--full');
    const rows = [...container.querySelectorAll('.case-study-map-row')];
    expect(
      rows.map((row) => row.querySelectorAll('.annotated-map').length),
    ).toEqual([1, 1, 2]);
    for (const row of rows) {
      expect(row.children[0]).toHaveClass('case-study-map-row-maps');
      expect(row.children[1]).toHaveClass('beat-chart');
    }

    // The title heads both halves; the camera drawings sit with the image,
    // beside the text.
    const camera = screen
      .getByRole('heading', { level: 2, name: 'Camera work' })
      .closest('section') as HTMLElement;
    expect(camera.firstElementChild).toHaveClass('game-detail-section-title');
    const visual = camera.querySelector('.case-study-section-visual');
    expect(
      visual?.querySelector('.game-detail-section-taskImage'),
    ).not.toBeNull();
    expect(visual?.querySelector('.camera-diagrams')).not.toBeNull();
  });

  it('plays the Dragons developer diary with sound and controls, credited', () => {
    render(<CaseStudyPage slug={DRAGONS} lang="en" />);

    const heading = screen.getByRole('heading', { name: 'Developer diary' });
    const section = heading.closest('section') as HTMLElement;
    const video = section.querySelector('video');

    expect(video).toHaveAttribute('controls');
    expect(video).not.toHaveAttribute('muted');
    expect(video).toHaveAttribute('preload', 'none');
    expect(
      within(section).getByText(/All rights belong to their owners/),
    ).toBeInTheDocument();
  });

  it('gives every image and clip on the page alt text', () => {
    const { container } = render(<CaseStudyPage slug={TMNT} lang="en" />);

    const media = container.querySelectorAll('article img, article video');
    expect(media.length).toBeGreaterThan(0);
    for (const element of media) {
      const label =
        element.getAttribute('alt') ?? element.getAttribute('aria-label');
      expect(label, element.outerHTML).toBeTruthy();
    }
  });

  it('gives each task image its size, so the page keeps its place as images load', () => {
    for (const project of getCaseStudies()) {
      for (const section of project.sections ?? []) {
        if (!section.taskImage) continue;
        expect(section.taskImageSize, section.taskImage).toBeDefined();
      }
    }
  });
});

describe('CaseStudyPage: the template', () => {
  it('lists the facts the data has, and leaves out the rest', () => {
    render(<CaseStudyPage slug={TMNT} lang="en" />);

    const facts = screen.getByLabelText('Project facts');
    const fact = (label: string) =>
      within(facts).getByText(label).nextElementSibling?.textContent;

    expect(fact('Publisher')).toBe('Outright Games');
    expect(fact('Engine')).toBe('Unity');
    expect(fact('Released')).toBe('Oct 2024');
    expect(fact('On the project')).toBe('Mar 2022 – Aug 2024');
    expect(fact('Platforms')).toContain('Nintendo Switch');
    expect(fact('Genre')).toBe('3D · Action platformer');
    expect(fact('Tech stack')).toBe(
      'Unity, Plastic SCM, Jira, Confluence, GDocs, Excel, Draw.io',
    );
    // The store and the engine show their logos, their names kept for
    // screen readers and as tooltips.
    const steam = within(facts).getByRole('link', { name: /^Steam/ });
    expect(steam).toHaveAttribute(
      'href',
      expect.stringContaining('store.steampowered.com'),
    );
    expect(steam).toHaveAttribute('title', 'Steam');
    expect(steam.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    const engine = within(facts).getByTitle('Unity');
    expect(engine.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');

    // The two logos come first, in a table of their own.
    const [logos, rest] = [...facts.querySelectorAll('dl')];
    expect(
      [...(logos?.querySelectorAll('dt') ?? [])].map((dt) => dt.textContent),
    ).toEqual(['Engine', 'Store']);
    expect(rest).not.toContainElement(steam);
  });

  it('reads in the order of the introduction, then the details', () => {
    render(<CaseStudyPage slug={TMNT} lang="en" />);

    const headings = screen
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent);
    const order = [
      'What I owned',
      'Context and constraints',
      'Results',
      "What I'd do differently",
      'Problems, decisions, outcomes',
      'Narrated walkthrough',
    ].map((title) => headings.indexOf(title));
    expect(order.every((index) => index >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it('states what I owned instead of the responsibilities, when known', () => {
    render(<CaseStudyPage slug={TMNT} lang="en" />);

    const owned = screen.getByRole('heading', { name: 'What I owned' });
    expect(owned.nextElementSibling).toHaveTextContent(
      '12 of the 40 levels end-to-end',
    );
    expect(
      screen.queryByRole('heading', { name: 'Responsibilities' }),
    ).toBeNull();
  });

  it('falls back to the responsibilities, and skips empty sections', () => {
    const project: ProjectDetails = {
      id: 'xx_test',
      coverImage: '',
      name: 'Test Game',
      overview: '',
      position: 'Level Designer',
      highlights: ['Built the levels.'],
    };
    const { container } = render(
      <>
        <CaseStudyRole project={project} lang="en" />
        <ProblemCards cards={project.problems} lang="en" headingId="problems" />
        <CaseStudyList
          headingId="lessons"
          title="Lessons"
          items={project.lessons}
        />
      </>,
    );

    expect(
      screen.getByRole('heading', { name: 'Responsibilities' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Built the levels.')).toBeInTheDocument();
    expect(container.querySelectorAll('section')).toHaveLength(0);
  });

  it('shows the problem cards, results and lessons', () => {
    render(<CaseStudyPage slug={TMNT} lang="en" />);

    const cards = screen
      .getByRole('heading', { name: 'Problems, decisions, outcomes' })
      .closest('section') as HTMLElement;
    expect(within(cards).getAllByRole('listitem')).toHaveLength(3);
    expect(within(cards).getAllByText('Decision')).toHaveLength(3);

    for (const title of ['Context and constraints', 'Results']) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    }
    expect(
      screen.getByText(/Polish the camera feel later/),
    ).toBeInTheDocument();
  });

  it('opens the store page in a new tab, once, among the facts', () => {
    render(<CaseStudyPage slug={TMNT} lang="en" />);

    const steam = screen.getByRole('link', { name: /^Steam/ });
    expect(steam.closest('.case-study-facts')).not.toBeNull();
    expect(steam).toHaveAttribute(
      'href',
      expect.stringContaining('store.steampowered.com'),
    );
    expect(steam).toHaveAttribute('target', '_blank');
  });
});

describe('CaseStudyWalkthrough', () => {
  const walkthroughs: Walkthrough[] = [
    {
      version: 'full',
      youtubeId: 'fullId00000',
      duration: '2:26',
      poster: '/full.webp',
    },
    {
      version: 'short',
      youtubeId: 'shortId0000',
      duration: '0:56',
      poster: '/short.webp',
    },
  ];
  const renderWalkthrough = () =>
    render(
      <CaseStudyWalkthrough
        name="Game"
        walkthroughs={walkthroughs}
        lang="en"
        headingId="walkthrough"
      />,
    );

  it('loads nothing from YouTube until play is pressed', () => {
    const { container } = renderWalkthrough();

    expect(container.querySelector('iframe')).toBeNull();
    expect(container.querySelector('img')).toHaveAttribute('src', '/full.webp');

    fireEvent.click(
      screen.getByRole('button', { name: 'Play the walkthrough: Full, 2:26' }),
    );
    const iframe = screen.getByTitle('Narrated walkthrough: Game (Full, 2:26)');
    expect(iframe.getAttribute('src')).toBe(
      'https://www.youtube-nocookie.com/embed/fullId00000?autoplay=1&rel=0',
    );
  });

  it('switches versions, stopping the one that plays', () => {
    const { container } = renderWalkthrough();
    const full = screen.getByRole('button', { name: 'Full 2:26' });
    const short = screen.getByRole('button', { name: 'Short 0:56' });
    expect(full).toHaveAttribute('aria-pressed', 'true');
    expect(short).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(screen.getByRole('button', { name: /^Play/ }));
    fireEvent.click(short);

    expect(container.querySelector('iframe')).toBeNull();
    expect(short).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelector('img')).toHaveAttribute(
      'src',
      '/short.webp',
    );
    expect(
      screen.getByRole('link', { name: /Watch on YouTube/ }),
    ).toHaveAttribute('href', 'https://youtu.be/shortId0000');
  });

  it('opens on the TMNT page, linked from the top and the section menu', () => {
    const { container } = render(<CaseStudyPage slug={TMNT} lang="en" />);

    const heading = screen.getByRole('heading', {
      level: 2,
      name: 'Narrated walkthrough',
    });
    expect(
      screen.getByRole('link', { name: 'Narrated walkthrough 2:25' }),
    ).toHaveAttribute('href', `#${heading.id}`);
    const menu = screen.getByRole('navigation', { name: 'On this page' });
    expect(
      within(menu).getByRole('link', { name: 'Narrated walkthrough' }),
    ).toHaveAttribute('href', `#${heading.id}`);
    expect(container.querySelector('iframe')).toBeNull();
  });

  it('says in Spanish that the narration is in English', () => {
    render(<CaseStudyPage slug={TMNT} lang="es" />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Recorrido narrado' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Narrado por mí, en inglés\./)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Completa 2:25' }),
    ).toBeInTheDocument();
  });

  it('is left out of pages without one', () => {
    render(<CaseStudyPage slug={DRAGONS} lang="en" />);

    expect(
      screen.queryByRole('heading', { name: 'Narrated walkthrough' }),
    ).toBeNull();
  });
});

describe('ScreenshotViewer', () => {
  const images = ['/a.webp', '/b.webp', '/c.webp'];
  const alts = ['Logo.', 'A rooftop.', 'A sewer.'];
  const trailer = 'https://www.youtube.com/embed/abc?si=x';

  it('steps through the screenshots with labelled buttons, wrapping around', () => {
    render(<ScreenshotViewer name="Game" images={images} alts={alts} />);

    expect(screen.getByRole('img')).toHaveAttribute('alt', 'Logo.');
    expect(screen.getByText('1 / 3')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next screenshot' }));
    expect(screen.getByRole('img')).toHaveAttribute('alt', 'A rooftop.');
    expect(screen.getByText('2 / 3')).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', { name: 'Previous screenshot' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Previous screenshot' }),
    );
    expect(screen.getByRole('img')).toHaveAttribute('alt', 'A sewer.');
  });

  it('loads the trailer only when asked, and stops it on the next screenshot', () => {
    const { container } = render(
      <ScreenshotViewer
        name="Game"
        images={images}
        alts={alts}
        trailer={trailer}
      />,
    );
    expect(container.querySelector('iframe')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Play the trailer' }));
    const iframe = screen.getByTitle('Trailer: Game');
    expect(iframe.getAttribute('src')).toContain('autoplay=1');

    fireEvent.click(screen.getByRole('button', { name: 'Next screenshot' }));
    expect(container.querySelector('iframe')).toBeNull();
    expect(
      screen.queryByRole('button', { name: 'Play the trailer' }),
    ).toBeNull();
  });
});

describe('SectionGallery', () => {
  const pairs = [
    ['/one.webp', '/two.webp'],
    ['/three.webp', '/four.webp'],
  ];
  const alts = [
    ['One.', 'Two.'],
    ['Three.', 'Four.'],
  ];
  const captions = ['First pair.', 'Second pair.'];

  it('shows one pair and its caption at a time', () => {
    render(<SectionGallery pairs={pairs} alts={alts} captions={captions} />);

    expect(screen.getByText('First pair.')).toBeInTheDocument();
    expect(screen.getByAltText('One.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next images' }));
    expect(screen.getByText('Second pair.')).toBeInTheDocument();
    expect(screen.getByAltText('Four.')).toBeInTheDocument();
    expect(screen.queryByAltText('One.')).toBeNull();
  });

  it('has no arrows when there is a single pair', () => {
    render(
      <SectionGallery
        pairs={pairs.slice(0, 1)}
        alts={alts.slice(0, 1)}
        captions={captions.slice(0, 1)}
      />,
    );

    expect(screen.queryByRole('button')).toBeNull();
  });

  describe('with clips', () => {
    const clips = [
      ['/one.mp4', '/two.mp4'],
      ['/three.webp', '/four.webp'],
    ];

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it('orders its controls previous, pause, next; the switch pauses the clips', () => {
      const pause = vi
        .spyOn(HTMLMediaElement.prototype, 'pause')
        .mockImplementation(() => {});
      render(<SectionGallery pairs={clips} alts={alts} captions={captions} />);

      expect(
        screen.getAllByRole('button').map((b) => b.getAttribute('aria-label')),
      ).toEqual(['Previous images', 'Pause the clips', 'Next images']);

      fireEvent.click(screen.getByRole('button', { name: 'Pause the clips' }));
      expect(pause).toHaveBeenCalledTimes(2);
      expect(
        screen.getByRole('button', { name: 'Play the clips' }),
      ).toBeInTheDocument();

      // The setting holds while the visitor steps through.
      fireEvent.click(screen.getByRole('button', { name: 'Next images' }));
      fireEvent.click(screen.getByRole('button', { name: 'Next images' }));
      expect(
        screen.getByRole('button', { name: 'Play the clips' }),
      ).toBeInTheDocument();
    });

    it('starts paused for visitors who ask for reduced motion', () => {
      vi.spyOn(window, 'matchMedia').mockImplementation(
        (query: string) =>
          ({
            matches: query.includes('reduce'),
            media: query,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
          }) as unknown as MediaQueryList,
      );
      render(
        <SectionGallery
          pairs={clips.slice(0, 1)}
          alts={alts.slice(0, 1)}
          captions={captions.slice(0, 1)}
        />,
      );

      // A single pair: no arrows, just the switch, offering to play.
      expect(screen.getAllByRole('button')).toHaveLength(1);
      expect(
        screen.getByRole('button', { name: 'Play the clips' }),
      ).toBeInTheDocument();
    });
  });
});
