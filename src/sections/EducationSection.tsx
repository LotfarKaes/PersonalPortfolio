import { CertificateList } from "@/components/certificates/CertificateList";
import { IconAward } from "@/components/icons/IconAward";
import { IconGradCap } from "@/components/icons/IconGradCap";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useI18n } from "@/i18n/I18nProvider";

export function EducationSection() {
  const { copy } = useI18n();
  const ed = copy.education;

  return (
    <Section id="education" sectionNumber="05">
      <Reveal>
        <SectionHeader eyebrow={ed.eyebrow} titleHtml={ed.title} />
      </Reveal>

      <div className="edu__grid">
        <Reveal className="card edu">
          <div className="edu__icon">
            <IconGradCap />
          </div>
          <div className="edu__content">
            <h3 className="edu__title">{ed.degree}</h3>
            <p className="edu__org">{ed.school}</p>
            <p className="edu__meta">2013 — 2016</p>
            <p className="edu__note">{ed.note}</p>
          </div>
        </Reveal>

        <Reveal className="card edu" delay="0.12s">
          <div className="edu__icon">
            <IconAward />
          </div>
          <div className="edu__content">
            <h3 className="edu__title">{ed.langTitle}</h3>
            <p className="edu__org">{ed.langOrg}</p>
            <ul className="edu__list">
              <li dangerouslySetInnerHTML={{ __html: ed.langSv }} />
              <li dangerouslySetInnerHTML={{ __html: ed.langEn }} />
            </ul>
          </div>
        </Reveal>
      </div>

      <CertificateList />
    </Section>
  );
}