# Portfolio

**English** | [Português](README.pt-BR.md)

Source code of my personal website, [lucasmedici.vercel.app](https://lucasmedici.vercel.app).

<p>
  <img src="docs/screenshot-light.png" alt="Home page in the light theme" width="49%" />
  <img src="docs/screenshot-dark.png" alt="Home page in the dark theme" width="49%" />
</p>

It is a single page with my experience, projects, education, stack and contact details, in English and Portuguese, with a light and a dark theme.

## Tech stack

- Next.js 16 (App Router), React 19 and TypeScript
- Tailwind CSS 4
- lucide-react and react-icons
- Vercel for hosting and analytics

## Getting started

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/LucasMedici/lucas-medici-portfolio.git
cd lucas-medici-portfolio
npm install
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000).

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs ESLint |

## Project structure

```text
src/
├── app/           # layout, home page, metadata, robots.txt, sitemap and Open Graph image
├── assets/fonts/  # fonts used to render the Open Graph image
├── components/    # one component per page section, shared pieces in ui/
├── data/          # site content
└── lib/           # theme and language hooks, head scripts, SEO helpers
public/            # profile photo and project images
docs/              # README screenshots
```

All the copy lives in `src/data/`, so changing the content does not touch the components:

| File | Contents |
| --- | --- |
| `translations.ts` | Interface text, hero, experience, about and contact |
| `projects.ts` | Projects: image, stack, links, name and description |
| `learning.ts` | Degree and courses |
| `skills.ts` | Stack, grouped by category |
| `profile.ts` | Name, photo, email and social links |

Portuguese is the source text, and each entry keeps its English version next to it.

## Language and theme

On the first visit, the language follows the browser (any Portuguese locale gets Portuguese, everything else gets English) and the theme follows the system setting. Both can be changed in the header, and the choice is saved in `localStorage`.

The HTML is rendered in Portuguese. Two inline scripts in `<head>` run before the first paint: `themeScript.ts` sets the theme, and `localeScript.ts` keeps the page hidden until React renders the English copy. This way the page never flashes the wrong theme or language.

## Deployment

Vercel deploys every push to `main`, and each pull request gets a preview URL. Preview builds serve a `robots.txt` that blocks crawlers.

The page has a canonical URL, a sitemap, `Person` JSON-LD and an Open Graph image generated with `next/og`. They all use `https://lucasmedici.vercel.app` by default; set `NEXT_PUBLIC_SITE_URL` to use another domain.

## License

All rights reserved. The code is public for reference; the content, photos and images are mine.

Contact: [LinkedIn](https://www.linkedin.com/in/lucasmedici) · [GitHub](https://github.com/LucasMedici) · lucasrpmedici@gmail.com
