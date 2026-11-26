# Step 5 — Full CV sections

**Big idea:** Your one-page CV is complete. Each block is its own React file under `src/sections/`, using strings from `copy.ts` and facts from `config/`.

**Master list:** [GUIDE.md](./GUIDE.md)

---

## What we added

| Section file | HTML `id` | What it shows |
|--------------|-----------|----------------|
| `AboutSection.tsx` | `#about` | Story + quick facts + chips |
| `SkillsSection.tsx` | `#skills` | Progress bars + stack + AI card |
| `ExperienceSection.tsx` | `#experience` | Timeline jobs |
| `ProjectsSection.tsx` | `#projects` | Three project cards |
| `EducationSection.tsx` | `#education` | Degree + languages |
| `ContactSection.tsx` | `#contact` | Rows + quote card + copy email |

**Removed:** `SectionPlaceholders.tsx` — real content replaced the stubs.

---

## Two kinds of data (important)

1. **`copy.ts`** — text that **changes with EN/SV** (paragraphs, titles, labels)  
2. **`config/*Content.ts`** — structure that stays the same in both languages:
   - skill % values  
   - project URLs and tags  
   - timeline tag chips  

Example:

```ts
// config/skillsContent.ts
{ labelKey: "bar2", value: 90 }  // label from copy, number from config
```

---

## Scroll reveal + skill bars

- **`Reveal`** — adds `data-reveal` and `.in-view` when you scroll near it  
- Skill **bars fill** when the `.skill-bars` card gets `.in-view` (same as the HTML site)

---

## Try it

```powershell
npm run dev
```

Checklist:

1. Scroll from About → Contact — layout matches your HTML CV  
2. Skill bars animate when Skills scrolls into view  
3. Switch **SV** — section text updates (tags/URLs stay)  
4. Nav links land on real sections  
5. Contact **copy email** button shows a checkmark briefly  
6. Project links open SvenskaFlow + Bloomkini  

---

## Git (Step 5)

```powershell
git add .
git commit -m "Step 5: About, Skills, Experience, Projects, Education, Contact"
git push
```

---

## Homework

1. Open `ExperienceSection.tsx` — follow one job from `experienceContent.ts` to `copy.experience`.  
2. Change a project URL in `projectsContent.ts`.  
3. Add one chip to `stackChips` in `skillsContent.ts`.

---

## Next: Step 6

Reply **Step 6** for polish: back-to-top button, any remaining motion tweaks, and final deployment checklist.