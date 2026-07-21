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

export const TECH_DATA: TechItem[] = [
  // --- FRONTEND ---
  {
    id: "javascript",
    name: "JavaScript",
    color: "#F7DF1E",
    category: "frontend",
    proficiency: "expert",
    yearsOfExperience: 5,
    description: "Desarrollo full-stack con vanilla JS y frameworks modernos",
  },
  {
    id: "typescript",
    name: "TypeScript",
    color: "#3178C6",
    category: "frontend",
    proficiency: "advanced",
    yearsOfExperience: 3,
    description: "Tipado estático para aplicaciones escalables",
  },
  {
    id: "react",
    name: "React",
    color: "#61DAFB",
    category: "frontend",
    proficiency: "expert",
    yearsOfExperience: 4,
    description: "SPAs, hooks, y arquitectura de componentes",
  },
  {
    id: "nextjs",
    name: "Next.js",
    color: "#FFFFFF",
    category: "frontend",
    proficiency: "advanced",
    yearsOfExperience: 2,
    description: "SSR, SSG, y App Router",
  },
  {
    id: "astro",
    name: "Astro",
    color: "#FF5D01",
    category: "frontend",
    proficiency: "advanced",
    yearsOfExperience: 1,
    description: "Sitios estáticos con Islands Architecture",
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    color: "#38B2AC",
    category: "frontend",
    proficiency: "advanced",
    yearsOfExperience: 3,
    description: "Utility-first CSS para diseño rápido",
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    color: "#7952B3",
    category: "frontend",
    proficiency: "advanced",
    yearsOfExperience: 4,
    description: "Prototipado rápido con componentes responsive",
  },

  // --- BACKEND ---
  {
    id: "php",
    name: "PHP",
    color: "#777BB4",
    category: "backend",
    proficiency: "advanced",
    yearsOfExperience: 4,
    description: "Desarrollo de APIs REST y aplicaciones web",
  },
  {
    id: "laravel",
    name: "Laravel",
    color: "#FF2D20",
    category: "backend",
    proficiency: "advanced",
    yearsOfExperience: 3,
    description: "Framework PHP con Eloquent ORM",
  },
  {
    id: "nodejs",
    name: "Node.js",
    color: "#339933",
    category: "backend",
    proficiency: "expert",
    yearsOfExperience: 4,
    description: "APIs REST/GraphQL con Express/Fastify",
  },
  {
    id: "python",
    name: "Python",
    color: "#3776AB",
    category: "backend",
    proficiency: "intermediate",
    yearsOfExperience: 2,
    description: "Backend automation y data processing",
  },

  // --- BASES DE DATOS ---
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

  // --- TESTING ---
  {
    id: "jest",
    name: "Jest",
    color: "#C21325",
    category: "testing",
    proficiency: "advanced",
    yearsOfExperience: 2,
    description: "Testing unitario y de integración",
  },

  // --- HERRAMIENTAS Y ENTORNO ---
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
