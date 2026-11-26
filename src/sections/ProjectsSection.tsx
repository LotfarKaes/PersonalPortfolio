import { IconCloud } from "@/components/icons/IconCloud";
import { IconCode } from "@/components/icons/IconCode";
import { IconExternal } from "@/components/icons/IconExternal";
import { IconLeaf } from "@/components/icons/IconLeaf";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TagList } from "@/components/ui/TagList";
import { projectItems } from "@/config/projectsContent";
import { useI18n } from "@/i18n/I18nProvider";

function ProjectCoverIcon({ type }: { type: "cloud" | "leaf" | "code" }) {
  if (type === "cloud") return <IconCloud className="project__leaf" />;
  if (type === "leaf") return <IconLeaf className="project__leaf" />;
  return <IconCode className="project__leaf" />;
}

export function ProjectsSection() {
  const { copy } = useI18n();
  const p = copy.projects;

  return (
    <Section id="projects" sectionNumber="04" alt>
      <Reveal>
        <SectionHeader eyebrow={p.eyebrow} titleHtml={p.title} />
      </Reveal>

      <div className="projects__grid">
        {projectItems.map((item, index) => (
          <Reveal
            key={"titleKey" in item ? item.titleKey : item.title}
            className="project"
            delay={index === 0 ? undefined : `${index * 0.1}s`}
          >
            <div className={`project__cover project__cover--${item.cover}`}>
              <span className="project__glyph">{item.glyph}</span>
              <ProjectCoverIcon type={item.icon} />
            </div>
            <div className="project__body">
              <h3 className="project__title">
                {"titleKey" in item ? p[item.titleKey] : item.title}
              </h3>
              <p className="project__desc">{p[item.descKey]}</p>
              <TagList tags={item.tags} />
              {"href" in item && item.href ? (
                <div className="project__links">
                  <a
                    className="project__link"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {p[item.linkKey]}
                    <IconExternal />
                  </a>
                </div>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}