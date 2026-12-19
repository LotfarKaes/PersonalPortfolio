import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillGroups } from "@/config/skillsContent";
import { useI18n } from "@/i18n/I18nProvider";

export function SkillsSection() {
  const { copy } = useI18n();
  const s = copy.skills;

  return (
    <Section id="skills" sectionNumber="02" alt>
      <Reveal>
        <SectionHeader eyebrow={s.eyebrow} titleHtml={s.title} />
        <p className="skills__intro">{s.intro}</p>
      </Reveal>

      <div className="skills__groups">
        {skillGroups.map((group, index) => (
          <Reveal
            key={group.titleKey}
            className="card skills__group-card"
            delay={index === 0 ? undefined : `${index * 0.07}s`}
          >
            <h3 className="skills__group-title">{s[group.titleKey]}</h3>
            <ul className="chips">
              {group.skills.map((name) => (
                <Chip key={name}>{name}</Chip>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}