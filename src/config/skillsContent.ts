export type SkillBarItem =
  | { label: string; value: number }
  | { labelKey: "bar2" | "bar4"; value: number };

export const skillBars: SkillBarItem[] = [
  { label: "React, Next.js & TypeScript", value: 95 },
  { labelKey: "bar2", value: 90 },
  { label: "PHP (Laravel)", value: 88 },
  { labelKey: "bar4", value: 85 },
  { label: "PostgreSQL, MySQL & Prisma", value: 85 },
];

export const stackChips = [
  "Tailwind CSS",
  "Prisma",
  "Docker",
  "Git",
  "Linux",
  "CI/CD",
  "REST-API",
  "LLM-API",
  "jQuery",
  "SQL Server",
] as const;