# santibedate.com

Source code of the portfolio of **Santiago Rodríguez Bedate**, Game Designer, Level Designer and Producer.

**Live site:** [www.santibedate.com](https://www.santibedate.com)

Built on [mldangelo/personal-site](https://github.com/mldangelo/personal-site), an MIT-licensed template by Michael D'Angelo, with Next.js 16, React 19, TypeScript and Tailwind CSS v4. Static export, hosted on Vercel.

## Running it locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev      # http://localhost:3000
```

## Checks

```bash
npm run type-check
npm run lint
npm run format:check
npm test
npm run build    # static export to out/
```

## Where things live

- `src/content/en/`: every word on the site in English, one file per page (`home.ts`, `about.ts`, `experience.ts`, `portfolio.ts`, `archive.ts`, `contact.ts`), plus `site.ts` for the menu and footer and `projects.ts` for the games
- `src/content/es/`: the Spanish version of each, with the same file names
- `src/content/cv.ts`: both CVs, in English and Spanish (`npm run cv` prints the PDFs)
- `src/content/testimonials.ts`: colleagues' quotes, as written
- `src/data/`: everything that isn't text: routes, analytics, links, tools
- `public/images/`: screenshots, GIFs and logos
- `app/`: pages and styles

## License

The code is under the [MIT License](./LICENSE), inherited from the template.

Game footage, screenshots, logos and trademarks belong to their respective owners and are shown for portfolio purposes only. They are not covered by the MIT License.
