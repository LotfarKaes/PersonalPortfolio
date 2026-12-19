/**
 * Paste real quotes in REFERENCE_PEOPLE below when you have permission.
 * Set SHOW_REFERENCES to false to hide this block on the live site.
 */
import { IconExternal } from "@/components/icons/IconExternal";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useI18n } from "@/i18n/I18nProvider";

export const SHOW_REFERENCES = true;

const REFERENCE_PEOPLE = [
  {
    id: "daniel-hansson",
    name: "Daniel Hansson",
    linkedIn: "https://www.linkedin.com/in/daniel-hansson-7564a490",
    role: {
      en: "Senior Specialist Server & Hosting, Naviair · Former colleague at Vessinge IT",
      sv: "Senior Specialist Server & Hosting, Naviair · Tidigare kollega på Vessinge IT",
    },
    quote: {
      en: "Reference available on request.",
      sv: "Referens lämnas på begäran.",
    },
  },
  {
    id: "peter-bornvik",
    name: "Peter Bornvik",
    linkedIn: "https://www.linkedin.com/in/peterbornvik",
    role: {
      en: "Owner, Claropto · Founder, Chairman of the Board, Svenska Samhällsfastigheter",
      sv: "Ägare, Claropto · Grundare, styrelseordförande, Svenska Samhällsfastigheter",
    },
    quote: {
      en: "Reference available on request.",
      sv: "Referens lämnas på begäran.",
    },
  },
  {
    id: "andreas-nilsson",
    name: "Andreas Nilsson",
    linkedIn: "https://www.linkedin.com/in/andreas-nilsson-6a5939236/",
    role: {
      en: "Kundansvarig ekonom · Client on Bredablick Förvaltning projects",
      sv: "Kundansvarig ekonom · Kund i projekt för Bredablick Förvaltning",
    },
    quote: {
      en: "Reference available on request.",
      sv: "Referens lämnas på begäran.",
    },
  },
  {
    id: "filip-palm",
    name: "Filip Palm",
    linkedIn: "https://www.linkedin.com/in/filippalm/",
    role: {
      en: "CTO, Limhamnshusgruppen & Vessinge IT · Former manager at Vessinge IT",
      sv: "CTO, Limhamnshusgruppen & Vessinge IT · Tidigare chef på Vessinge IT",
    },
    quote: {
      en: "Reference available on request.",
      sv: "Referens lämnas på begäran.",
    },
  },
] as const;

function initialsFromName(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ReferencesSection() {
  const { lang, copy } = useI18n();
  const r = copy.references;

  if (!SHOW_REFERENCES) {
    return null;
  }

  return (
    <Section id="references" sectionNumber="06" alt>
      <Reveal>
        <SectionHeader eyebrow={r.eyebrow} titleHtml={r.title} />
        <p className="references__intro">{r.intro}</p>
      </Reveal>

      <ul className="references__grid">
        {REFERENCE_PEOPLE.map((person, index) => (
          <li key={person.id}>
            <Reveal
              className="reference card"
              delay={index === 0 ? undefined : `${index * 0.1}s`}
            >
              <div
                className="reference__avatar"
                aria-hidden
                title={person.name}
              >
                {initialsFromName(person.name)}
              </div>
              <blockquote className="reference__quote">
                <p>{person.quote[lang]}</p>
              </blockquote>
              <div className="reference__meta">
                <p className="reference__name">{person.name}</p>
                <p className="reference__role">{person.role[lang]}</p>
              </div>
              <a
                className="project__link reference__link"
                href={person.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
              >
                {r.viewLinkedIn}
                <IconExternal />
              </a>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal>
        <p className="references__note">{r.note}</p>
      </Reveal>
    </Section>
  );
}