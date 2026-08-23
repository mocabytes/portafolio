import type { Lang } from "@/i18n/lang";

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

const MEDU_IMAGES_ES = [
  { src: "/images/medu/landing-fullscreen.webp", alt: "Página principal de Medu" },
  { src: "/images/medu/login-fullscreen.webp", alt: "Página de login" },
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
  { src: "/images/medu/proveedores-fullscreen.webp", alt: "Página de gestión de proveedores" },
  {
    src: "/images/medu/register-fullscreen.webp",
    alt: "Página de registro de usuarios del sistema",
  },
  {
    src: "/images/medu/userfullscreen.webp",
    alt: "Panel de control de usuario y perfil administrativo",
  },
];

const MEDU_IMAGES_EN = [
  { src: "/images/medu/landing-fullscreen.webp", alt: "Medu homepage" },
  { src: "/images/medu/login-fullscreen.webp", alt: "Login page" },
  {
    src: "/images/medu/medicinas-fullscreen.webp",
    alt: "Products page and batch management",
  },
  {
    src: "/images/medu/modal-crear-medicina.webp",
    alt: "Medicine and supplies registration form",
  },
  {
    src: "/images/medu/modal-registrar-movimiento.webp",
    alt: "Inventory movement registration modal",
  },
  { src: "/images/medu/proveedores-fullscreen.webp", alt: "Supplier management page" },
  {
    src: "/images/medu/register-fullscreen.webp",
    alt: "System user registration page",
  },
  {
    src: "/images/medu/userfullscreen.webp",
    alt: "User control panel and admin profile",
  },
];

export const PROJECTS: Record<Lang, Project[]> = {
  es: [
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
      images: MEDU_IMAGES_ES,
      demoUrl: "https://github.com/mocabytes/medu",
      codeUrl: "https://github.com/mocabytes/medu",
      featured: true,
      tourSteps: [
        {
          imageIndex: 1,
          title: "Acceso seguro",
          description: "Login con autenticación y control de acceso basado en roles (RBAC).",
        },
        {
          imageIndex: 0,
          title: "Dashboard",
          description: "Panel principal con métricas del inventario y alertas en tiempo real.",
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
      images: [{ src: "/coming-soon.webp", alt: "Portafolio de Maria Serrano" }],
      screenshotPending: true,
      demoUrl: "https://mariaserrano.tech/",
      codeUrl: "https://github.com/mocabytes/portafolio",
    },
  ],
  en: [
    {
      id: "medu",
      title: "Medu - Clinical Inventory Management System",
      status: "development",
      description:
        "Commercial-grade system for clinics and pharmacies built on the MVC architecture to optimize inventories and automated alerts.",
      longDescription:
        "A clinical inventory management system designed for pharmacies and clinics. **Technical challenges:** Implementing complex RBAC with multiple roles, query optimization to handle large inventory data volumes, and real-time alert synchronization. **Results:** Reduced inventory management time by 60%, implemented an alert system that prevented expiry losses, and scaled to support multiple clinics simultaneously. Features role-based access control (RBAC), reactive AJAX interfaces, and automated tasks (Cron Jobs) for expiry control.",
      accentColor: "#078C5B",
      techStack: ["php", "laravel", "mysql", "javascript", "ajax", "tailwindcss"],
      images: MEDU_IMAGES_EN,
      demoUrl: "https://github.com/mocabytes/medu",
      codeUrl: "https://github.com/mocabytes/medu",
      featured: true,
      tourSteps: [
        {
          imageIndex: 1,
          title: "Secure access",
          description: "Login with authentication and role-based access control (RBAC).",
        },
        {
          imageIndex: 0,
          title: "Dashboard",
          description: "Main panel with inventory metrics and real-time alerts.",
        },
        {
          imageIndex: 2,
          title: "Inventory management",
          description: "Control of medicines, batches, and expirations.",
        },
        {
          imageIndex: 4,
          title: "Movements",
          description: "Recording inventory in and out movements.",
        },
        {
          imageIndex: 3,
          title: "Medicine registration",
          description: "Registering new medicines and supplies.",
        },
        {
          imageIndex: 5,
          title: "Suppliers",
          description: "Supplier management.",
        },
      ],
    },
    {
      id: "manoscreativas",
      title: "Manos Creativas - Handicrafts Store",
      status: "development",
      description:
        "An online store for handmade products that connects artisans from different regions with people interested in acquiring unique handcrafted pieces.",
      longDescription:
        "An online store for handmade products that connects artisans from different regions with people interested in acquiring unique handcrafted pieces. **Technical challenges:** Payment gateway integration, real-time inventory management, and image optimization for fast loading. **Results:** Functional platform with a shopping cart, a catalog management system for artisans, and a scalable architecture to support multiple sellers. Built with Flask and Reflow for catalog management.",
      accentColor: "#5F1BF2",
      techStack: ["python", "flask", "bootstrap", "reflow"],
      images: [
        {
          src: "/coming-soon.webp",
          alt: "Manos Creativas homepage - Coming soon",
        },
      ],
      screenshotPending: true,
      demoUrl: "https://github.com/mocabytes/Manos-Creativas",
      codeUrl: "https://github.com/mocabytes/Manos-Creativas",
    },
    {
      id: "portfolio",
      title: "Personal Portfolio - Maria Serrano",
      status: "deployed",
      description:
        "Personal portfolio built with Astro and React, optimized for performance and accessibility.",
      longDescription:
        "This personal portfolio was designed to showcase skills and projects. **Technical challenges:** Implementing animations with Motion, image optimization with Astro Image, and PWA setup. **Results:** Website with a perfect Lighthouse score, smooth animations, dark/light mode, and a scalable component architecture. Uses Astro for static generation and React for interactive components.",
      accentColor: "#7C3AED",
      techStack: ["astro", "react", "typescript", "tailwindcss", "motion"],
      images: [{ src: "/coming-soon.webp", alt: "Maria Serrano portfolio" }],
      screenshotPending: true,
      demoUrl: "https://mariaserrano.tech/",
      codeUrl: "https://github.com/mocabytes/portafolio",
    },
  ],
};