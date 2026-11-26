# Step 1 — React + Vite + Tailwind (project foundation)

**Goal:** Turn your static HTML CV folder into a **modern React app** — same colors and fonts, ready for components in Step 2.

Think of it like building a house:

| Piece | What it is (simple) |
|--------|---------------------|
| **Vite** | The fast tool that runs and bundles your site |
| **React** | UI built from small reusable **components** (like LEGO bricks) |
| **TypeScript** | JavaScript + labels on data so fewer bugs |
| **Tailwind CSS** | Style with class names instead of one giant CSS file |
| **public/** | Files copied as-is (PDF, profile photo) |

---

## Folder map (Step 1)

```text
PersonalPortfolio/
├── public/assets/          ← profile.jpg, Lotfar_Kaes_CV.pdf
├── src/
│   ├── main.tsx              ← plugs React into index.html
│   ├── App.tsx               ← temporary welcome screen
│   └── index.css             ← Tailwind + your color theme
├── index.html                ← page shell (fonts, meta)
├── vite.config.ts            ← Vite + React + Tailwind
├── package.json              ← dependencies & npm scripts
├── .gitignore                ← ignore node_modules, dist, .env
└── docs/STEP-01.md           ← this guide
```

**Later steps (preview):**

- `src/components/` — buttons, icons, layout
- `src/sections/` — Hero, About, Skills, …
- `src/i18n/` — EN/SV text (from your `i18n.js`)

---

## What each important file does

### `index.html`

The browser loads this first. The empty `<div id="root">` is where React paints the whole app.

### `src/main.tsx`

```tsx
createRoot(...).render(<App />);
```

Translation: “Take the `App` component and show it inside `#root`.”

### `src/App.tsx`

Right now a **placeholder** so you know setup works. Step 2+ replaces it with your real CV layout.

### `src/index.css`

- `@import "tailwindcss"` — turns on Tailwind.
- `@theme { ... }` — your **design tokens** (same palette as `style.css`: paper background, forest green, terracotta accent).
- `[data-theme="dark"]` — ready for dark mode in a later step.

### `vite.config.ts`

Connects three plugins: **React** (JSX), **Tailwind** (CSS), and **`@/` → `src/`** path shortcut.

---

## Commands (run in project folder)

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

You should see **lotfar.kaes** on a warm cream background with green accents.

```bash
npm run build
```

Creates `dist/` for deployment (Netlify, Vercel, GitHub Pages, etc.).

---

## Git — commit Step 1

```bash
git add .
git commit -m "Step 1: React, Vite, Tailwind foundation with CV theme tokens"
git push
```

---

## Props & components (peek ahead)

In Step 2 you will see:

```tsx
<Button variant="primary">Get in touch</Button>
```

`variant` is a **prop** — a value you pass into a component, like filling in a form field. The component decides how it looks.

---

## Checklist before Step 2

- [ ] `npm install` finished without errors
- [ ] `npm run dev` shows the Step 1 welcome page
- [ ] `public/assets/profile.jpg` exists
- [ ] You committed and pushed Step 1

When ready, continue with **Step 2** — [STEP-02.md](./STEP-02.md) and the master list in [GUIDE.md](./GUIDE.md).