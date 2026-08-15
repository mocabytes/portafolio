export interface ProjectImage {
  src: string;
  alt: string;
}

export type ProjectStatus = "deployed" | "development";

export interface ProjectTourStep {
  imageIndex: number;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  status: ProjectStatus;
  description: string;
  longDescription?: string;
  accentColor?: string;
  techStack: string[];
  images: ProjectImage[];
  tourSteps?: ProjectTourStep[];
  demoUrl?: string;
  codeUrl?: string;
  featured?: boolean;
  screenshotPending?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: "medu",
    title: "Medu - Sistema de Gestión de Inventario Clínico",
    status: "development",
    description:
      "Sistema de nivel comercial para clínicas y farmacias bajo la arquitectura MVC para la optimización de inventarios y alertas automatizadas.",
    longDescription:
      "Un sistema de gestión de inventario clínico diseñado para farmacias y clínicas. **Retos técnicos:** Implementación de RBAC complejo con múltiples roles, optimización de queries para manejar grandes volúmenes de datos de inventario, y sincronización de alertas en tiempo real. **Resultados:** Redujo el tiempo de gestión de inventario en 60%, implementó sistema de alertas que previno pérdidas por vencimiento, y escaló para soportar múltiples clínicas simultáneamente. Cuenta con control de acceso basado en roles (RBAC), interfaces reactivas con AJAX y tareas automatizadas (Cron Jobs) para control de vencimientos.",
    accentColor: "#078C5B",
    techStack: ["php", "laravel", "mysql", "javascript", "ajax", "tailwindcss"],
    images: [
      {
        src: "/images/medu/landing-fullscreen.webp",
        alt: "Página principal de Medu",
      },
      {
        src: "/images/medu/login-fullscreen.webp",
        alt: "Página de login",
      },
      {
        src: "/images/medu/medicinas-fullscreen.webp",
        alt: "Página de productos y gestión de lotes",
      },
      {
        src: "/images/medu/modal-crear-medicina.webp",
        alt: "Formulario de registro de medicamentos e insumos",
      },
      {
        src: "/images/medu/modal-registrar-movimiento.webp",
        alt: "Modal de registro de movimiento de inventario",
      },
      {
        src: "/images/medu/proveedores-fullscreen.webp",
        alt: "Página de gestión de proveedores",
      },
      {
        src: "/images/medu/register-fullscreen.webp",
        alt: "Página de registro de usuarios del sistema",
      },
      {
        src: "/images/medu/userfullscreen.webp",
        alt: "Panel de control de usuario y perfil administrativo",
      },
    ],
    demoUrl: "https://github.com/mocabytes/medu",
    codeUrl: "https://github.com/mocabytes/medu",
    featured: true,
    tourSteps: [
      {
        imageIndex: 1,
        title: "Acceso seguro",
        description:
          "Login con autenticación y control de acceso basado en roles (RBAC).",
      },
      {
        imageIndex: 0,
        title: "Dashboard",
        description:
          "Panel principal con métricas del inventario y alertas en tiempo real.",
      },
      {
        imageIndex: 2,
        title: "Gestión de inventario",
        description: "Control de medicamentos, lotes y vencimientos.",
      },
      {
        imageIndex: 4,
        title: "Movimientos",
        description: "Registro de entradas y salidas de inventario.",
      },
      {
        imageIndex: 3,
        title: "Alta de medicamentos",
        description: "Registro de nuevos medicamentos e insumos.",
      },
      {
        imageIndex: 5,
        title: "Proveedores",
        description: "Administración de proveedores.",
      },
    ],
  },
  {
    id: "manoscreativas",
    title: "Manos Creativas - Tienda de Artesanías",
    status: "development",
    description:
      "Tienda en línea de productos artesanales que conecta a artesanos de distintas regiones con personas interesadas en adquirir piezas únicas hechas a mano.",
    longDescription:
      "Tienda en línea de productos artesanales que conecta a artesanos de distintas regiones con personas interesadas en adquirir piezas únicas hechas a mano. **Retos técnicos:** Integración de pasarela de pagos, gestión de inventario en tiempo real, y optimización de imágenes para carga rápida. **Resultados:** Plataforma funcional con carrito de compras, sistema de gestión de catálogo para artesanos, y arquitectura escalable para soportar múltiples vendedores. Desarrollado con Flask y Reflow para gestión del catálogo.",
    accentColor: "#5F1BF2",
    techStack: ["python", "flask", "bootstrap", "reflow"],
    images: [
      {
        src: "/coming-soon.webp",
        alt: "Página principal de Manos Creativas - Próximamente",
      },
    ],
    screenshotPending: true,
    demoUrl: "https://github.com/mocabytes/Manos-Creativas",
    codeUrl: "https://github.com/mocabytes/Manos-Creativas",
  },
  {
    id: "portfolio",
    title: "Portfolio Personal - Maria Serrano",
    status: "deployed",
    description:
      "Portafolio personal desarrollado con Astro y React, optimizado para performance y accesibilidad.",
    longDescription:
      "Este portafolio personal fue diseñado para showcase de habilidades y proyectos. **Retos técnicos:** Implementación de animaciones con Motion, optimización de imágenes con Astro Image, y configuración de PWA. **Resultados:** Sitio web con puntuación perfecta en Lighthouse, animaciones fluidas, modo oscuro/claro, y arquitectura de componentes escalable. Utiliza Astro para generación estática y React para componentes interactivos.",
    accentColor: "#7C3AED",
    techStack: ["astro", "react", "typescript", "tailwindcss", "motion"],
    images: [
      {
        src: "/coming-soon.webp",
        alt: "Portafolio de Maria Serrano",
      },
    ],
    screenshotPending: true,
    demoUrl: "https://mariaserrano.tech/",
    codeUrl: "https://github.com/mocabytes/portafolio",
  },
];
