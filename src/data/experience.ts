import type { Lang } from "@/i18n/lang";

export interface ExperienceItem {
  company: string;
  position: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export const EXPERIENCE: Record<Lang, ExperienceItem[]> = {
  es: [
    {
      company: "Freelance",
      position: "Desarrolladora",
      location: "Venezuela",
      period: "2024 — Presente",
      description:
        "Desarrollo independiente de soluciones web de extremo a extremo. Gestión directa con clientes para traducir requerimientos comerciales en arquitecturas escalables e interfaces optimizadas.",
      achievements: [
        "Lideré el ciclo de vida completo (diseño, desarrollo y despliegue) de 3+ proyectos web, asegurando la entrega autónoma desde la toma de requerimientos hasta la puesta en producción.",
        "Diseñé y programé lógicas de negocio robustas para plataformas e-commerce y sistemas de inventario (ej. Medu), traduciendo necesidades comerciales en soluciones técnicas escalables.",
        "Reduje los tiempos de carga en un 40% mediante la refactorización de código, implementación de buenas prácticas en el frontend y optimización de consultas a bases de datos.",
      ],
      technologies: ["laravel", "react", "python", "mysql", "tailwindcss", "git"],
    },
    {
      company: "CANTV",
      position: "Prácticas Profesionales - Gerencia de Red",
      location: "Porlamar, Venezuela",
      period: "2026",
      description:
        "Soporte operativo especializado enfocado en la administración de infraestructura de redes, control de incidencias y documentación técnica para el departamento de Gestión de Tecnología y Operaciones (GTO).",
      achievements: [
        "Gestioné la infraestructura de redes y el seguimiento de incidencias durante 180 horas de prácticas profesionales dentro de la Gerencia General de Tecnología y Operaciones (GTO), garantizando la continuidad operativa.",
        "Elaboré documentación técnica especializada para estandarizar los procesos de soporte y optimizar la resolución de problemas del sistema.",
      ],
      technologies: ["redes", "soporte", "documentación", "infraestructura", "monitoreo"],
    },
    {
      company: "Canguro",
      position: "Subgerente de Tienda / Soporte Técnico",
      location: "Venezuela",
      period: "2025 — 2026",
      description:
        "Gestión operativa de sucursal combinando liderazgo comercial, control de inventarios y soporte técnico especializado para garantizar la satisfacción del cliente.",
      achievements: [
        "Impulsé el crecimiento de ventas en un 25% al identificar necesidades de clientes y ejecutar estrategias de upselling efectivas, demostrando visión de negocio.",
        "Diagnostiqué y resolví incidencias técnicas de hardware y software en más de 150 dispositivos, manteniendo un alto estándar de calidad y satisfacción del usuario bajo presión.",
        "Coordiné la inducción técnica de nuevos ingresos, estandarizando el uso del ERP Odoo y los flujos operativos para reducir la curva de aprendizaje del equipo.",
      ],
      technologies: ["odoo", "soporte", "hardware", "software", "ventas", "gestión"],
    },
  ],
  en: [
    {
      company: "Freelance",
      position: "Developer",
      location: "Venezuela",
      period: "2024 — Present",
      description:
        "Independent end-to-end web solutions development. Direct client management to translate business requirements into scalable architectures and optimized interfaces.",
      achievements: [
        "Led the complete lifecycle (design, development, and deployment) of 3+ web projects, delivering autonomously from requirements gathering to production.",
        "Designed and built robust business logic for e-commerce platforms and inventory systems (e.g., Medu), turning business needs into scalable technical solutions.",
        "Cut load times by 40% through code refactoring, frontend best practices, and database query optimization.",
      ],
      technologies: ["laravel", "react", "python", "mysql", "tailwindcss", "git"],
    },
    {
      company: "CANTV",
      position: "Professional Internship - Network Management",
      location: "Porlamar, Venezuela",
      period: "2026",
      description:
        "Specialized operational support focused on network infrastructure administration, incident control, and technical documentation for the Technology and Operations Management (GTO) department.",
      achievements: [
        "Managed network infrastructure and incident tracking during 180 hours of professional internship within the General Technology and Operations Management (GTO), ensuring operational continuity.",
        "Produced specialized technical documentation to standardize support processes and optimize system troubleshooting.",
      ],
      technologies: ["networking", "support", "documentation", "infrastructure", "monitoring"],
    },
    {
      company: "Canguro",
      position: "Assistant Store Manager / Technical Support",
      location: "Venezuela",
      period: "2025 — 2026",
      description:
        "Branch operational management combining commercial leadership, inventory control, and specialized technical support to guarantee customer satisfaction.",
      achievements: [
        "Drove 25% sales growth by identifying customer needs and executing effective upselling strategies, demonstrating business acumen.",
        "Diagnosed and resolved hardware and software technical issues across 150+ devices, maintaining a high standard of quality and user satisfaction under pressure.",
        "Coordinated technical onboarding for new hires, standardizing the Odoo ERP and operational flows to shorten the team's learning curve.",
      ],
      technologies: ["odoo", "support", "hardware", "software", "sales", "management"],
    },
  ],
};