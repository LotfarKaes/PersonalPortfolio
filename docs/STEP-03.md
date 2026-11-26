# Step 3 — Navigation + Hero + Marquee

**Big idea:** The top of your site is what people see first. We rebuilt the **header**, **hero**, and **tech strip** from your HTML CV as React **sections** and **hooks**.

**Master list:** [GUIDE.md](./GUIDE.md)

---

## Story time (simple)

| Part | What it does |
|------|----------------|
| **SiteHeader** | Sticky menu at the top (desktop links + phone burger) |
| **HeroSection** | Your name, typewriter line, buttons, profile card |
| **Marquee** | Moving list of technologies |
| **hooks/** | Small helpers (`useTheme`, `useTypingEffect`, …) |
| **SectionPlaceholders** | Empty rooms until Step 5 (so nav links scroll somewhere) |

---

## New files (map)

```text
src/components/layout/SiteHeader.tsx   ← nav bar
src/components/navigation/           ← language + theme buttons
src/sections/HeroSection.tsx           ← main intro
src/sections/Marquee.tsx               ← scrolling tech
src/sections/SectionPlaceholders.tsx   ← stub sections
src/config/navigation.ts               ← menu labels + #links
src/data/heroCopy.en.ts                ← English hero text
src/hooks/useScrollHeader.ts           ← “add shadow when scrolled”
src/hooks/useActiveSection.ts         ← highlight current nav link
src/hooks/useTypingEffect.ts           ← typewriter under your name
src/hooks/useTheme.ts                  ← light / dark mode
```

---

## What is a hook? (easy)

A **hook** is a function that starts with `use` and helps a component remember things or run effects.

Example — typewriter line:

```tsx
const typedLine = useTypingEffect(copy.typed);
```

You give it **phrases**; it returns the **current text** to show on screen.

---

## What is state? (easy)

**State** is data that can change and re-draw the UI.

In `SiteHeader`:

```tsx
const [menuOpen, setMenuOpen] = useState(false);
```

- `menuOpen` — is the mobile menu open? (`true` / `false`)
- `setMenuOpen` — function to open or close it
- Burger button calls `setMenuOpen(!menuOpen)`

---

## Language buttons (EN / SV)

You see **EN** and **SV** flags. In Step 3 they **only switch which button looks active**.  
**Step 4** will change all the words on the page when you click them.

---

## Dark mode (bonus)

The sun/moon button already works — same as your old site (`data-theme` on `<html>`).  
We moved this early so the header feels complete.

---

## Try it

```powershell
npm run dev
```

Checklist:

1. Fixed header with About → Contact links  
2. Shrinks / gets blur when you scroll  
3. Active link underline follows the section  
4. Hero: blobs, badge, gradient name, **typing line**, photo card  
5. Marquee moves (pause on hover)  
6. Resize window &lt; 860px → burger menu  
7. Theme toggle changes light/dark  
8. Footer still at bottom  

---

## Git (Step 3)

```powershell
git add .
git commit -m "Step 3: site header, hero section, tech marquee"
git push
```

---

## Homework (optional)

1. Open `navigation.ts` and add a `console.log` — see it does not appear in nav until you add to `navItems`.  
2. Change one phrase in `heroCopy.en.ts` and watch the hero update.  
3. Find `useActiveSection` — read the `IntersectionObserver` comment.

---

## Next: Step 4

Reply **Step 4** for **English + Swedish** (`i18n`) — all text from your old `i18n.js`, saved in the browser.