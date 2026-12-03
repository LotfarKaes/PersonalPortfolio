# Personal Portfolio — Lotfar Kaes

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)

Modern, responsive CV / portfolio site for **Lotfar Kaes**. Built with **React**, **TypeScript**, **Tailwind CSS**, and **Vite**, migrated from the original HTML + CSS template in `cv-website/Modern_CV/`.

## Table of contents

- [Live features](#live-features)
- [Quick start](#quick-start)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Code quality & conventions](#code-quality--conventions)
- [Responsive design](#responsive-design)
- [Accessibility & user notices](#accessibility--user-notices)
- [Internationalization (i18n)](#internationalization-i18n)
- [Learning path (course steps)](#learning-path-course-steps)
- [Deployment](#deployment)
- [Author](#author)

## Live features

- Single-page CV with hero, skills, experience, projects, education, and contact
- **English / Swedish** language toggle (saved in `localStorage`)
- **Light / dark** theme (respects `prefers-color-scheme` via `useTheme`)
- **Responsive layout** — desktop nav, mobile burger menu, fluid typography (`clamp`)
- **User-friendly notices** — copy email and language change show clear on-screen messages
- Scroll animations, skip link, back-to-top, print stylesheet
- PDF CV download and external links (LinkedIn, GitHub, projects)

## Quick start

**Requirements:** Node.js 18+ and npm.

```bash
git clone <your-repo-url>
cd PersonalPortfolio
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Scripts

| Command           | Purpose                                      |
|-------------------|----------------------------------------------|
| `npm run dev`     | Start Vite dev server with hot reload        |
| `npm run build`   | Type-check + production build → `dist/`      |
| `npm run preview` | Serve the production build locally           |
| `npm run lint`    | Run ESLint on the project                    |

## Project structure

```
PersonalPortfolio/
├── public/              # Static assets (images, PDF, _redirects)
├── docs/                # Step-by-step course guides (STEP-01 … STEP-06)
├── src/
│   ├── App.tsx          # Root: composes all page sections
│   ├── main.tsx         # React entry + providers
│   ├── index.css        # Design tokens, layout, responsive breakpoints
│   ├── components/
│   │   ├── brand/       # Logo / site name
│   │   ├── certificates/
│   │   ├── contact/     # e.g. copy-email control
│   │   ├── feedback/    # User-visible notices (toasts)
│   │   ├── github/
│   │   ├── icons/       # Small inline SVG icons
│   │   ├── layout/      # Header, footer, skip link, shell
│   │   ├── navigation/  # Theme + language toggles
│   │   └── ui/          # Reusable Button, Card, Section, …
│   ├── config/          # Site facts, nav, section content (data only)
│   ├── hooks/           # Custom hooks (scroll, theme, typing, …)
│   ├── i18n/            # COPY strings + I18nProvider
│   ├── lib/             # Utilities (e.g. `cn` for class names)
│   └── sections/        # One component per CV section (Hero, About, …)
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

See also **[src/README.md](src/README.md)** for folder conventions inside `src/`.

## Code quality & conventions

| Practice | Where |
|----------|--------|
| **Typed data** | `src/config/*`, `src/i18n/copy.ts` |
| **Reusable UI** | `src/components/ui/` |
| **No magic strings in JSX** | Text from `useI18n().copy` or `site` config |
| **Path aliases** | `@/` → `src/` (see `vite.config.ts`) |
| **Comments** | File-level docs on entry points; section headers in `index.css` |

Content that might change (email, links, job history) lives in **`config/`**, not inside presentation components.

## Responsive design

The layout is **mobile-first** and tested at common breakpoints defined in `src/index.css`:

| Breakpoint | Behavior |
|------------|----------|
| **≤ 860px** | Burger menu; language toggle in header actions |
| **≤ 960px** | Single-column hero, about, skills, contact grids |
| **≤ 560px** | Tighter padding, stacked footer, timeline spacing |
| **≤ 400px** | Smaller marquee type; compact section titles |

`index.html` includes `viewport` meta for correct scaling on phones and tablets.

## Accessibility & user notices

- **Skip to content** link for keyboard users
- **Focus-visible** outlines and semantic landmarks (`<main>`, `<nav>`, headings)
- **`aria-live` notices** when copying email or changing language (`UserNoticeProvider`)
- **Reduced motion** media query disables heavy animations when requested by the OS

## Internationalization (i18n)

- All UI strings: `src/i18n/copy.ts` (`en` + `sv`)
- Wrap app in `<I18nProvider>`; use `const { lang, copy, setLang } = useI18n()` in components
- Details: [src/i18n/README.md](src/i18n/README.md)

## Learning path (course steps)

**Start here:** [docs/GUIDE.md](docs/GUIDE.md)

| Step | Topic | Guide |
|------|--------|--------|
| 1 | Project setup | [STEP-01.md](docs/STEP-01.md) |
| 2 | Layout + reusable components | [STEP-02.md](docs/STEP-02.md) |
| 3 | Hero + navigation | [STEP-03.md](docs/STEP-03.md) |
| 4 | i18n (EN/SV) | [STEP-04.md](docs/STEP-04.md) |
| 5 | All CV sections | [STEP-05.md](docs/STEP-05.md) |
| 6 | Polish + deploy | [STEP-06.md](docs/STEP-06.md) |

## Deployment

```bash
npm run build
```

Upload the `dist/` folder to any static host (Netlify, GitHub Pages, etc.). The repo may include `public/_redirects` for SPA routing on Netlify.

## Author

**Lotfar Kaes** — Senior full-stack developer, Malmö, Sweden.

- Email: lotfar.kaes@gmail.com
- LinkedIn: [linkedin.com/in/lotfar-kaes](https://www.linkedin.com/in/lotfar-kaes)
- GitHub: [github.com/LotfarKaes](https://github.com/LotfarKaes)