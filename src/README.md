# Source code layout (`src/`)

This folder follows a **layered structure**: data → hooks → UI → sections → app shell.

## Layers

```
main.tsx          Entry: providers (i18n, user notices) + mount <App />
App.tsx           Lists page sections in reading order (no business data)
sections/         Full-width CV blocks (Hero, About, Contact, …)
components/       Smaller, reusable pieces (layout, ui, icons, feedback)
config/           Static content and site constants (edit here to update CV)
i18n/             Translated UI strings (English + Swedish)
hooks/            Shared React logic (theme, scroll, typing effect, …)
lib/              Pure helpers (no React)
index.css         Global design system + responsive breakpoints
```

## Naming conventions

| Kind | Convention | Example |
|------|------------|---------|
| React component file | `PascalCase.tsx` | `HeroSection.tsx` |
| Hook file | `use` + `PascalCase.ts` | `useScrollHeader.ts` |
| Config file | `camelCase` + `Content` or domain | `experienceContent.ts` |
| CSS classes | BEM-like blocks from original CV | `hero__grid`, `nav__link` |

## Where to change what

| Goal | File(s) |
|------|---------|
| Email, phone, links, PDF path | `config/site.ts` |
| Menu links | `config/navigation.ts` |
| Jobs, skills, projects text | `config/*Content.ts` + `i18n/copy.ts` |
| Colors / spacing / responsive rules | `index.css` |
| New page section | Add `sections/MySection.tsx` and import in `App.tsx` |

## Related docs

- [hooks/README.md](hooks/README.md) — custom hooks
- [i18n/README.md](i18n/README.md) — translations
- [../README.md](../README.md) — project overview for GitHub