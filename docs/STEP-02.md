# Step 2 — Folders, layout, and reusable components

**Big idea:** Step 1 started the car. Step 2 builds the **toolbox** — buttons, cards, and page frame — so Step 3 can build the real CV without copy-pasting code.

**Also read:** [GUIDE.md](./GUIDE.md) (full quest list for all steps)

---

## Story time (5th grade version)

Imagine your CV website is a **school project poster**:

1. **`App.tsx`** is the board you pin everything on.
2. **`AppLayout`** is the frame: skip link, main area, footer.
3. **`Button`, `Card`, `Chip`** are stamps you use again and again.
4. **`site.ts`** is a sticky note with your email and PDF path — write once, use everywhere.
5. **`StepTwoPreview`** is practice paper. Step 3 swaps it for the real poster.

---

## What we added (file by file)

### `src/config/site.ts`

```ts
export const site = {
  fullName: "Lotfar Kaes",
  email: "lotfar.kaes@gmail.com",
  cvPdf: "/assets/Lotfar_Kaes_CV.pdf",
  // ...
};
```

If your email changes, you edit **one file**, not fifty.

---

### `src/components/layout/AppLayout.tsx`

Wraps every page:

```tsx
<AppLayout>
  <StepTwoPreview />
</AppLayout>
```

**Children** = whatever you put between the tags. That is a React pattern you will use forever.

---

### `src/components/ui/Button.tsx` — props example

```tsx
<Button href="mailto:you@example.com">Get in touch</Button>
<Button variant="ghost" href="/assets/CV.pdf" download>PDF</Button>
```

| Prop | Meaning |
|------|---------|
| `href` | Makes a link (`<a>`) instead of `<button>` |
| `variant="primary"` | Green filled (default) |
| `variant="ghost"` | White outline |
| `children` | Text and icons **inside** the button |

---

### `src/components/ui/Section.tsx`

Same as HTML `<section id="about">` but with:

- `sectionNumber="01"` → faint big number in the corner
- `alt` → cream band background (like `.section--alt`)

---

### `src/lib/cn.ts`

Merges class names:

```ts
cn("btn", isActive && "btn--primary")
```

If `isActive` is false, that part is skipped. Keeps Tailwind tidy.

---

### `src/sections/StepTwoPreview.tsx`

Temporary page that **shows off** the toolbox.  
Step 3 adds `Hero.tsx` + `SiteHeader.tsx` and removes the “Step 2” banner.

---

## Your folder tree now

```text
src/components/ui/     ← small reusable pieces
src/components/layout/ ← page frame
src/components/brand/  ← logo
src/components/icons/  ← SVG icons
src/sections/          ← big page blocks
src/config/            ← facts (email, links)
```

Import shortcut: `@/components/ui` means `src/components/ui`.

---

## Try it yourself

```powershell
npm run dev
```

Checklist:

1. Top banner says **Step 2**
2. Brand **lotfar.kaes** with leaf icon
3. Green **Get in touch** + outline **Download CV**
4. Two cards explain component vs prop
5. Footer at bottom
6. Press **Tab** once — **Skip to content** appears for keyboard users

---

## Git (Step 2)

```powershell
git add .
git commit -m "Step 2: layout shell and reusable UI components"
git push
```

---

## Homework (optional, 10 minutes)

1. Open `site.ts` and read each field.
2. Change one `Chip` text in `StepTwoPreview.tsx`, save, watch hot reload.
3. Find `variant="ghost"` — change to `primary` on one button and see the difference.

---

## Next: Step 3

Reply **Step 3** when ready. We add:

- Sticky navigation (+ mobile menu)
- Real **Hero** with profile card
- Tech **marquee** strip

Same style as your HTML CV — now as React components.