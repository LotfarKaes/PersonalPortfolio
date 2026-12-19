import { GitHubActivityCard } from "@/components/github/GitHubActivityCard";
import { IconLeaf } from "@/components/icons/IconLeaf";
import { Chip, ChipList } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/config/site";
import { useI18n } from "@/i18n/I18nProvider";

export function AboutSection() {
  const { copy } = useI18n();
  const a = copy.about;

  return (
    <Section id="about" sectionNumber="01">
      <Reveal>
        <SectionHeader eyebrow={a.eyebrow} titleHtml={a.title} />
      </Reveal>

      <div className="about__grid">
        <Reveal className="about__text">
          <p>{a.p1}</p>
          <p>{a.p2}</p>
          <p>{a.p3}</p>
        </Reveal>

        <Reveal className="card facts" delay="0.15s">
          <aside aria-label={a.factsLabel}>
          <h3 className="facts__title">
            <IconLeaf className="icon" />
            <span>{a.factsTitle}</span>
          </h3>
          <ul className="facts__list">
            <li>
              <span>{a.factName}</span>
              <strong>{a.factNameValue}</strong>
            </li>
            <li>
              <span>{a.factLive}</span>
              <strong>{site.location}</strong>
            </li>
            <li>
              <span>{a.factLang}</span>
              <strong>{a.factLangVal}</strong>
            </li>
            <li>
              <span>{a.factFocus}</span>
              <strong>Fullstack &amp; SaaS</strong>
            </li>
            <li>
              <span>{a.factWork}</span>
              <strong>Agilt · TDD · SCRUM</strong>
            </li>
          </ul>
          </aside>
        </Reveal>
      </div>

      <Reveal>
        <ChipList className="about__chips mt-6">
          <Chip soft>{a.chip1}</Chip>
          <Chip soft>{a.chip2}</Chip>
          <Chip soft>{a.chip3}</Chip>
          <Chip soft>{a.chip4}</Chip>
        </ChipList>
      </Reveal>

      <GitHubActivityCard />
    </Section>
  );
}