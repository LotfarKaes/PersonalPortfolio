# Step 6 — Polish + deploy

**Big idea:** Small UX details + a production build = a portfolio you can share online.

**Master list:** [GUIDE.md](./GUIDE.md)

---

## What we added in Step 6

| Feature | Where |
|---------|--------|
| **Back to top** | `BackToTop.tsx` + `useBackToTop.ts` |
| **Escape closes mobile menu** | `SiteHeader.tsx` |
| **No background scroll when menu open** | `SiteHeader.tsx` |
| **Print-friendly CV** | `@media print` in `index.css` |
| **Reduced motion** | Respect `prefers-reduced-motion` |
| **Reveal timing** | Matches HTML CV (26px / 0.7s) |

---

## Back to top (simple)

After you scroll **600px**, a green button appears.  
Click → smooth scroll to `#home` (or instant if reduced motion is on).

```tsx
const visible = useBackToTop(600);
```

---

## Ship to the internet (3 easy options)

### 1. Build locally first (always)

```powershell
npm run build
npm run preview
```

Open the preview URL and click through the full CV.

---

### 2. Vercel (good for React)

1. Push your repo to GitHub  
2. Go to [vercel.com](https://vercel.com) → **Import Project**  
3. Framework: **Vite**  
4. Build command: `npm run build`  
5. Output folder: `dist`  
6. Deploy  

---

### 3. Netlify

1. Push to GitHub  
2. [netlify.com](https://netlify.com) → **Add site**  
3. Build: `npm run build`  
4. Publish directory: `dist`  

---

### 4. Static files only

After `npm run build`, upload everything inside **`dist/`** to any web host.

Your PDF and photo live in `dist/assets/` automatically.

---

## Git (final step)

```powershell
git add .
git commit -m "Step 6: back-to-top, print styles, motion polish"
git push
```

---

## Final checklist (you did it!)

- [ ] `npm run build` passes  
- [ ] EN + SV work  
- [ ] Dark mode works  
- [ ] Mobile menu + Escape key  
- [ ] Back to top after scrolling  
- [ ] Copy email on Contact  
- [ ] Print preview looks clean (Ctrl+P)  

---

## You built this stack

```text
React 19 + TypeScript + Vite + Tailwind CSS 4
```

Every step is in `docs/STEP-01.md` … `STEP-06.md`.  
Keep learning by changing `copy.ts`, colors in `index.css`, or adding a new section component.

Congratulations — your modern portfolio is ready for the next 5–10 years.