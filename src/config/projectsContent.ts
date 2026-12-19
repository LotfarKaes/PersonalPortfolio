import { site } from "@/config/site";

export const projectItems = [
  {
    cover: "bloom" as const,
    glyph: "flow.",
    icon: "cloud" as const,
    title: "SvenskaFlow",
    descKey: "p1desc" as const,
    tags: ["Next.js", "React", "TypeScript", "AI tutor"],
    href: "https://svenskaflow.se",
    linkKey: "p1link" as const,
  },
  {
    cover: "wander" as const,
    glyph: "bloom.",
    icon: "leaf" as const,
    title: "Bloomkini",
    descKey: "p2desc" as const,
    tags: ["Summaries", "Kids learning", "Auth & trial"],
    href: "https://bloomkini.com",
    linkKey: "p1link" as const,
  },
  {
    cover: "pulse" as const,
    glyph: "CRM+",
    icon: "code" as const,
    titleKey: "p3title" as const,
    metaKey: "p3meta" as const,
    descKey: "p3desc" as const,
    detailTitleKey: "p3detailTitle" as const,
    detailsKey: "p3details" as const,
    tagsKey: "p3tags" as const,
    href: site.linkedIn,
    linkKey: "p3link" as const,
  },
] as const;