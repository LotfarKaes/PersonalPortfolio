import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TagList } from "@/components/ui/TagList";
import { experienceItems } from "@/config/experienceContent";
import { useI18n } from "@/i18n/I18nProvider";

export function ExperienceSection() {
  const { copy } = useI18n();
  const e = copy.experience;

  return (
    <Section id="experience" sectionNumber="03">
      <Reveal>
        <SectionHeader eyebrow={e.eyebrow} titleHtml={e.title} />
      </Reveal>

      <ol className="timeline">
        {experienceItems.map((item, index) => (
          <li key={item.whenKey} className="timeline__item">
            <Reveal delay={index === 0 ? undefined : `${index * 0.1}s`}>
              <p className="timeline__when">{e[item.whenKey]}</p>
              <h3
                className="timeline__role"
                dangerouslySetInnerHTML={{ __html: e[item.roleKey] }}
              />
              <p className="timeline__desc">{e[item.descKey]}</p>
              {"leadKey" in item ? (
                <p className="timeline__desc timeline__desc--lead">
                  {e[item.leadKey]}
                </p>
              ) : null}
              <TagList tags={item.tags} />
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}