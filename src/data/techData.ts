import type { Lang } from "@/i18n/lang";

export type ProficiencyLevel = "expert" | "advanced" | "intermediate";

export interface TechItem {
  id: string;
  name: string;
  color: string;
  category: "frontend" | "backend" | "database" | "tools" | "testing";
  proficiency?: ProficiencyLevel;
  yearsOfExperience?: number;
  description?: string;
  projects?: string[];
  website?: string;
}

const BASE_TECH: Omit<TechItem, "description">[] = [
  {
    id: "javascript",
    name: "JavaScript",
    color: "#F7DF1E",
    category: "frontend",
    proficiency: "expert",
    yearsOfExperience: 5,
  },
  {
    id: "typescript",
    name: "TypeScript",
    color: "#3178C6",
    category: "frontend",
    proficiency: "advanced",
    yearsOfExperience: 3,
  },
  {
    id: "react",
    name: "React",
    color: "#61DAFB",
    category: "frontend",
    proficiency: "expert",
    yearsOfExperience: 4,
  },
  {
    id: "nextjs",
    name: "Next.js",
    color: "#FFFFFF",
    category: "frontend",
    proficiency: "advanced",
    yearsOfExperience: 2,
  },
  {
    id: "astro",
    name: "Astro",
    color: "#FF5D01",
    category: "frontend",
    proficiency: "advanced",
    yearsOfExperience: 1,
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    color: "#38B2AC",
    category: "frontend",
    proficiency: "advanced",
    yearsOfExperience: 3,
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    color: "#7952B3",
    category: "frontend",
    proficiency: "advanced",
    yearsOfExperience: 4,
  },
  {
    id: "php",
    name: "PHP",
    color: "#777BB4",
    category: "backend",
    proficiency: "advanced",
    yearsOfExperience: 4,
  },
  {
    id: "laravel",
    name: "Laravel",
    color: "#FF2D20",
    category: "backend",
    proficiency: "advanced",
    yearsOfExperience: 3,
  },
  {
    id: "nodejs",
    name: "Node.js",
    color: "#339933",
    category: "backend",
    proficiency: "expert",
    yearsOfExperience: 4,
  },
  {
    id: "python",
    name: "Python",
    color: "#3776AB",
    category: "backend",
    proficiency: "intermediate",
    yearsOfExperience: 2,
  },
  {
    id: "mysql",
    name: "MySQL",
    color: "#4479A1",
    category: "database",
    proficiency: "advanced",
    yearsOfExperience: 4,
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    color: "#336791",
    category: "database",
    proficiency: "advanced",
    yearsOfExperience: 3,
  },
  {
    id: "git",
    name: "Git",
    color: "#F05032",
    category: "tools",
    proficiency: "expert",
    yearsOfExperience: 5,
  },
  {
    id: "github",
    name: "GitHub",
    color: "#181717",
    category: "tools",
    proficiency: "expert",
    yearsOfExperience: 5,
  },
  {
    id: "vite",
    name: "Vite",
    color: "#646CFF",
    category: "tools",
    proficiency: "intermediate",
    yearsOfExperience: 2,
  },
  {
    id: "linux",
    name: "Linux",
    color: "#FCC624",
    category: "tools",
    proficiency: "intermediate",
    yearsOfExperience: 3,
  },
  {
    id: "vercel",
    name: "Vercel",
    color: "#000000",
    category: "tools",
    proficiency: "advanced",
    yearsOfExperience: 2,
  },
];

const DESCRIPTIONS_ES: Partial<Record<string, string>> = {
  javascript: "Desarrollo con vanilla JS y frameworks modernos",
  typescript: "Tipado estático para aplicaciones escalables",
  react: "SPAs, hooks, y arquitectura de componentes",
  nextjs: "SSR, SSG, y App Router",
  astro: "Sitios estáticos con Islands Architecture",
  tailwindcss: "Utility-first CSS para diseño rápido",
  bootstrap: "Prototipado rápido con componentes responsive",
  php: "Desarrollo de APIs REST y aplicaciones web",
  laravel: "Framework PHP con Eloquent ORM",
  nodejs: "APIs REST/GraphQL con Express/Fastify",
  python: "Backend automation y data processing",
};

const DESCRIPTIONS_EN: Partial<Record<string, string>> = {
  javascript: "Development with vanilla JS and modern frameworks",
  typescript: "Static typing for scalable applications",
  react: "SPAs, hooks, and component architecture",
  nextjs: "SSR, SSG, and App Router",
  astro: "Static sites with Islands Architecture",
  tailwindcss: "Utility-first CSS for fast design",
  bootstrap: "Rapid prototyping with responsive components",
  php: "REST APIs and web application development",
  laravel: "PHP framework with Eloquent ORM",
  nodejs: "REST/GraphQL APIs with Express/Fastify",
  python: "Backend automation and data processing",
};

export const TECH_DATA: Record<Lang, TechItem[]> = {
  es: BASE_TECH.map((tech) =>
    DESCRIPTIONS_ES[tech.id] ? { ...tech, description: DESCRIPTIONS_ES[tech.id] } : tech
  ),
  en: BASE_TECH.map((tech) =>
    DESCRIPTIONS_EN[tech.id] ? { ...tech, description: DESCRIPTIONS_EN[tech.id] } : tech
  ),
};
