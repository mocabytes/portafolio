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
];
