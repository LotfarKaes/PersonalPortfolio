import { Section } from "@/components/ui/Section";
import { navItems } from "@/config/navigation";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * Tiny stubs so nav hash links work until Step 5 fills real content.
 */
export function SectionPlaceholders() {
  const { copy } = useI18n();

  return (
    <>
      {navItems.map((item) => (
        <Section key={item.id} id={item.id} className="!py-20">
          <p className="text-center text-ink-soft">
            <strong className="text-ink">{copy.nav[item.labelKey]}</strong>{" "}
            {copy.placeholders.step5}
          </p>
        </Section>
      ))}
    </>
  );
}