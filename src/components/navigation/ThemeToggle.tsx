import { IconButton } from "@/components/ui/IconButton";
import { IconMoon } from "@/components/icons/IconMoon";
import { IconSun } from "@/components/icons/IconSun";
import { useTheme } from "@/hooks/useTheme";

export function ThemeToggle() {
  const { toggle } = useTheme();

  return (
    <IconButton
      type="button"
      onClick={toggle}
      title="Toggle theme"
      aria-label="Toggle dark mode"
    >
      <IconMoon />
      <IconSun />
    </IconButton>
  );
}