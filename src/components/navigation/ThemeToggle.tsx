import { IconMoon } from "@/components/icons/IconMoon";
import { IconSun } from "@/components/icons/IconSun";
import { IconButton } from "@/components/ui/IconButton";
import { useTheme } from "@/hooks/useTheme";
import { useI18n } from "@/i18n/I18nProvider";

export function ThemeToggle() {
  const { toggle } = useTheme();
  const { copy } = useI18n();

  return (
    <IconButton
      type="button"
      onClick={toggle}
      title={copy.theme.title}
      aria-label={copy.theme.label}
    >
      <IconMoon />
      <IconSun />
    </IconButton>
  );
}