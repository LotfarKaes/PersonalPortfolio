# Portfolio build guide (easy mode)

Read this like a **video game quest list**.  
Do one step, test, commit, push. Then do the next step.

**Words to know**

| Word | Think of it like… |
|------|-------------------|
| **React** | LEGO bricks for your website |
| **Component** | One LEGO brick (a button, a card, a header) |
| **Prop** | A sticker you put on the brick (“make this green”) |
| **Folder** | A drawer where we keep similar bricks |

---

## Master to-do (all steps)

Copy this into your notes and tick boxes when done.

### Step 1 — Turn the engine on ✅

- [x] Install Node packages (`npm install`)
- [x] Run the dev server (`npm run dev`)
- [x] See the welcome page in the browser
- [x] Colors/fonts match the old HTML CV
- [x] CV PDF + photo in `public/assets/`
- [x] Git commit + push

**Learn more:** [STEP-01.md](./STEP-01.md)

---

### Step 2 — Sort the drawers + shared bricks ✅

- [x] Run `npm run dev` and scroll the new demo page
- [x] See **footer** with brand + copyright
- [x] Click **Skip to content** with Tab key (accessibility)
- [x] Try **Get in touch** and **Download CV** buttons
- [x] Read `src/config/site.ts` — your name, email, links in one place
- [x] Open `src/components/ui/Button.tsx` — learn what a **prop** is
- [x] Git commit + push

**Learn more:** [STEP-02.md](./STEP-02.md)

---

### Step 3 — Top of the house (nav + hero) ✅

- [x] Fixed header with links (About, Skills, …)
- [x] Mobile burger menu
- [x] Hero section with profile photo card
- [x] Typing line under your name
- [x] Marquee tech strip
- [x] Theme toggle (moon / sun)
- [x] Git commit + push

**Learn more:** [STEP-03.md](./STEP-03.md)

---

### Step 4 — Two languages (EN / SV) ✅

- [x] Click SV — hero + nav change to Swedish
- [x] Click EN — back to English
- [x] Refresh page — language stays the same
- [x] Browser tab title changes with language
- [x] Read `src/i18n/copy.ts` and `useI18n()`
- [x] Git commit + push

**Learn more:** [STEP-04.md](./STEP-04.md)

---

### Step 5 — Rest of the CV pages ✅

- [x] Scroll all six sections (About → Contact)
- [x] Skill bars fill on scroll
- [x] EN/SV on section text
- [x] Copy email on Contact works
- [x] Git commit + push

**Learn more:** [STEP-05.md](./STEP-05.md)

---

### Step 6 — Magic polish + deploy 👈 you are here

- [x] Dark / light theme toggle
- [x] Scroll reveal animations
- [x] Typing line in hero
- [x] Back-to-top button
- [x] Copy email button
- [ ] Escape closes mobile menu
- [ ] Print preview (Ctrl+P)
- [ ] `npm run build` + `npm run preview`
- [ ] Deploy to Vercel/Netlify (optional)
- [ ] Git commit + push

**Learn more:** [STEP-06.md](./STEP-06.md)

---

## Folder map (after Step 2)

```text
src/
├── App.tsx                 ← "Use these sections"
├── main.tsx                ← "Start React"
├── index.css               ← "Colors + button/card styles"
├── config/site.ts          ← "Your real-world info"
├── lib/cn.ts               ← "Glue class names together"
├── components/
│   ├── ui/                 ← Buttons, cards, sections (reused everywhere)
│   ├── layout/             ← Page shell (skip link, footer)
│   ├── brand/              ← lotfar.kaes logo row
│   └── icons/              ← Small SVG pictures
├── sections/               ← Big parts of the page (Hero, About, …)
├── i18n/                   ← Step 4: translations
└── hooks/                  ← Step 6: theme, scroll helpers
```

---

## How we work (every step)

1. **Read** the step guide in `docs/`
2. **Run** `npm run dev`
3. **Look** at the browser
4. **Commit** with a short message
5. **Push** so your code is safe online
6. **Ask** for the next step in chat

---

## Stuck? Quick fixes

| Problem | Try this |
|---------|----------|
| White screen | Check the terminal for red errors |
| Styles look wrong | Hard refresh: `Ctrl + Shift + R` |
| Port busy | Close other `npm run dev` windows |
| Build fails | Run `npm install` again, then `npm run build` |

---

## Original HTML site (reference)

Still at: `cv-website/ Modern_CV/`  
We copy the **look and words**, not the old file structure.