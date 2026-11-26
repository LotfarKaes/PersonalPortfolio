import type { CSSProperties } from "react";
import { CardText, CardTitle } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillBars, stackChips } from "@/config/skillsContent";
import { useI18n } from "@/i18n/I18nProvider";

export function SkillsSection() {
  const { copy } = useI18n();
  const s = copy.skills;

  return (
    <Section id="skills" sectionNumber="02" alt>
      <Reveal>
        <SectionHeader eyebrow={s.eyebrow} titleHtml={s.title} />
      </Reveal>

      <div className="skills__grid">
        <Reveal className="card skill-bars">
          <CardTitle>{s.core}</CardTitle>
          <ul>
            {skillBars.map((bar) => {
              const label =
                "labelKey" in bar ? s[bar.labelKey] : bar.label;
              return (
                <li key={label} className="bar">
                  <p className="bar__top">
                    <span>{label}</span>
                    <b>{bar.value}%</b>
                  </p>
                  <div className="bar__track">
                    <span
                      className="bar__fill"
                      style={
                        {
                          "--value": `${bar.value}%`,
                        } as CSSProperties
                      }
                    />
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="skill-bars__hint">{s.barHint}</p>
        </Reveal>

        <div className="skills__side">
          <Reveal className="card" delay="0.12s">
            <CardTitle>{s.stack}</CardTitle>
            <ul className="chips">
              {stackChips.map((name) => (
                <Chip key={name}>{name}</Chip>
              ))}
            </ul>
          </Reveal>
          <Reveal className="card" delay="0.2s">
            <CardTitle>{s.aiTitle}</CardTitle>
            <CardText>{s.aiText}</CardText>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}