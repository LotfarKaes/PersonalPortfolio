import { useId, useState } from "react";
import { IconCloud } from "@/components/icons/IconCloud";
import { IconCode } from "@/components/icons/IconCode";
import { IconExternal } from "@/components/icons/IconExternal";
import { IconLeaf } from "@/components/icons/IconLeaf";
import { TagList } from "@/components/ui/TagList";
import type { projectItems } from "@/config/projectsContent";
import type { CopyPack } from "@/i18n/copy";
import { cn } from "@/lib/cn";

type ProjectItem = (typeof projectItems)[number];

function ProjectCoverIcon({ type }: { type: "cloud" | "leaf" | "code" }) {
  if (type === "cloud") return <IconCloud className="project__leaf" />;
  if (type === "leaf") return <IconLeaf className="project__leaf" />;
  return <IconCode className="project__leaf" />;
}

function projectTags(item: ProjectItem, projectsCopy: CopyPack["projects"]) {
  if ("tagsKey" in item) {
    return [...projectsCopy[item.tagsKey]];
  }
  return [...item.tags];
}

type ProjectCardProps = {
  item: ProjectItem;
  projectsCopy: CopyPack["projects"];
};

export function ProjectCard({ item, projectsCopy }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const title =
    "titleKey" in item ? projectsCopy[item.titleKey] : item.title;
  const tags = projectTags(item, projectsCopy);
  const collapsible = "detailsKey" in item;

  return (
    <article className="project">
      <div className={`project__cover project__cover--${item.cover}`}>
        <span className="project__glyph">{item.glyph}</span>
        <ProjectCoverIcon type={item.icon} />
      </div>

      <div className="project__body">
        <div className="project__content">
          <h3 className="project__title">{title}</h3>
          {"metaKey" in item ? (
            <p className="project__meta">{projectsCopy[item.metaKey]}</p>
          ) : null}
          <p
            className={cn(
              "project__desc",
              collapsible && !expanded && "project__desc--clamp",
            )}
          >
            {projectsCopy[item.descKey]}
          </p>

          {collapsible ? (
            <div
              id={panelId}
              className="project__expandable"
              aria-hidden={!expanded}
            >
              <div className="project__details">
                <h4 className="project__details-title">
                  {projectsCopy[item.detailTitleKey]}
                </h4>
                <ul className="project__details-list">
                  {projectsCopy[item.detailsKey].map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <TagList tags={tags} />
            </div>
          ) : (
            <TagList tags={tags} />
          )}
        </div>

        <div
          className={cn(
            "project__foot",
            collapsible && "project__foot--bordered",
          )}
        >
          {collapsible ? (
            <button
              type="button"
              className="project__toggle"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setExpanded((open) => !open)}
            >
              {expanded
                ? projectsCopy.showLess
                : projectsCopy.showMore}
            </button>
          ) : null}
          {"href" in item && item.href ? (
            <div className="project__links">
              <a
                className="project__link"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {projectsCopy[item.linkKey]}
                <IconExternal />
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}