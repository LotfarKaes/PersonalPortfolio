# i18n (Step 4+)

| File | Purpose |
|------|---------|
| `copy.ts` | All English + Swedish strings |
| `I18nProvider.tsx` | Shares `lang` + `copy` with the whole app |
| `useI18n()` | Read or change language from any component |

```tsx
const { lang, copy, setLang } = useI18n();
<p>{copy.hero.summary}</p>
```

The choice is saved in `localStorage` under `lang`.