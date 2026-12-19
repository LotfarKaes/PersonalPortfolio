export const skillGroups = [
  {
    titleKey: "groupFrontend" as const,
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Vue.js",
      "Responsive UI",
    ],
  },
  {
    titleKey: "groupBackend" as const,
    skills: [
      "Node.js",
      "Laravel",
      "C# / .NET",
      "PostgreSQL",
      "MySQL",
      "Prisma",
      "REST APIs",
    ],
  },
  {
    titleKey: "groupAiCloud" as const,
    skills: ["LLM APIs", "AI product integration", "Cloud hosting"],
  },
  {
    titleKey: "groupDevOps" as const,
    skills: [
      "Git",
      "Docker",
      "Linux",
      "CI/CD",
      "Auth (sessions / OAuth)",
      "Stripe payments",
      "Vercel deployment",
    ],
  },
] as const;