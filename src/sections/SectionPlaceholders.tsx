import { Section } from "@/components/ui/Section";
import { navItems } from "@/config/navigation";

/**
 * Tiny stubs so nav hash links work until Step 5 fills real content.
 */
export function SectionPlaceholders() {
  return (
  <>
    {navItems.map((item) => (
      <Section key={item.id} id={item.id} className="!py-20">
        <p className="text-center text-ink-soft">
          <strong className="text-ink">{item.label}</strong> — full section in
          Step 5
        </p>
      </Section>
    ))}
  </>
  );
}