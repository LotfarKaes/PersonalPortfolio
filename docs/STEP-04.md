# Step 4 — English + Swedish (i18n)

**Big idea:** Instead of `data-i18n` in HTML, we keep **one dictionary** (`copy.ts`) and React **re-renders** when you pick EN or SV.

**Master list:** [GUIDE.md](./GUIDE.md)

---

## Story time (simple)

| Old HTML site | React app |
|---------------|-----------|
| `i18n.js` with `COPY.en` / `COPY.sv` | Same text in `src/i18n/copy.ts` |
| `CVI18n.applyLang("sv")` | `setLang("sv")` from `useI18n()` |
| `localStorage.lang` | Still `localStorage.lang` |

---

## New files

```text
src/i18n/copy.ts          ← all strings (EN + SV)
src/i18n/I18nProvider.tsx ← shares language with the app
src/i18n/types.ts           ← nav label key types
```

`main.tsx` wraps the app:

```tsx
<I18nProvider>
  <App />
</I18nProvider>
```

---

## How to use in any component

```tsx
import { useI18n } from "@/i18n/I18nProvider";

export function MyBlock() {
  const { lang, copy, setLang } = useI18n();

  return (
    <div>
      <p>{copy.hero.summary}</p>
      <p>Current: {lang}</p>
    </div>
  );
}
```

| Piece | Meaning |
|-------|---------|
| `lang` | `"en"` or `"sv"` |
| `copy` | All text for the current language |
| `setLang` | Switch language (saves to browser) |

---

## What updates when you click SV?

- Page `<title>` and meta description  
- Skip link, nav labels, burger labels  
- Hero (greeting, summary, buttons, typewriter phrases)  
- Footer line  
- Placeholder section labels  

Step 5 will hook up **about**, **skills**, etc. from the same `copy` object.

---

## Context (5th grade)

**Context** is like a **backpack** every component can open.

`I18nProvider` puts `{ lang, copy, setLang }` in the backpack.  
`useI18n()` opens it. No need to pass props through 10 layers.

---

## Try it

```powershell
npm run dev
```

1. Click **SV** — hero starts with *Hej, jag är…*  
2. Typewriter uses Swedish phrases  
3. Nav shows *Om mig*, *Kompetens*, …  
4. Refresh — language should stay (localStorage)  
5. Check browser tab title in EN vs SV  

---

## Git (Step 4)

```powershell
git add .
git commit -m "Step 4: English and Swedish i18n with React context"
git push
```

---

## Homework

1. Open `copy.ts` and find `hero.typed` for both languages.  
2. Change one Swedish word, save, click SV again.  
3. Search `useI18n` in the project — see every file that reads copy.

---

## Next: Step 5

Reply **Step 5** to build real **About, Skills, Experience, Projects, Education, Contact** sections using the strings already in `copy.ts`.