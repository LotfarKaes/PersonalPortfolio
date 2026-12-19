import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projectItems } from "@/config/projectsContent";
import { useI18n } from "@/i18n/I18nProvider";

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
            className="h-full"
            delay={index === 0 ? undefined : `${index * 0.1}s`}
          >
            <ProjectCard item={item} projectsCopy={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}