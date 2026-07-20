export interface ExperienceItem {
  company: string;
  position: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Freelance",
    position: "Desarrolladora Full Stack",
    location: "Venezuela",
    period: "2024 — Presente",
    description: "Desarrollo de aplicaciones web personalizadas para clientes, enfocándome en soluciones escalables y optimizadas.",
    achievements: [
      "Desarrollé 5+ proyectos completos desde cero hasta producción",
      "Implementé sistemas de gestión de inventario y e-commerce",
      "Optimicé rendimiento de aplicaciones reduciendo tiempos de carga en 40%",
    ],
    technologies: ["laravel", "react", "python", "mysql", "tailwindcss", "git"],
  },
  {
    company: "Proyecto Académico",
    position: "Desarrolladora Backend",
    location: "Venezuela",
    period: "2024",
    description: "Desarrollo de sistemas de gestión académica como parte de proyectos universitarios, aplicando arquitectura MVC y buenas prácticas de desarrollo.",
    achievements: [
      "Diseñé e implementé bases de datos relacionales para sistemas de gestión",
      "Desarrollé APIs RESTful con Laravel para integración con frontends",
      "Implementé autenticación y control de acceso basado en roles (RBAC)",
    ],
    technologies: ["laravel", "php", "mysql", "git"],
  },
  {
    company: "Asistencia Técnica Independiente",
    position: "Soporte Técnico y Redes",
    location: "Venezuela",
    period: "2022 — 2023",
    description: "Soporte técnico a pequeñas empresas y usuarios domésticos, incluyendo configuración de redes, mantenimiento de equipos y migración de sistemas.",
    achievements: [
      "Configuré y mantuve redes LAN/WLAN para pequeñas oficinas",
      "Realicé migraciones de sistemas legacy a plataformas modernas",
      "Brindé capacitación técnica a usuarios no especializados",
    ],
    technologies: ["linux", "networking", "windows-server"],
  },
];
