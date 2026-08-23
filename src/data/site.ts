import type { Lang } from "@/i18n/lang";

export interface NavLink {
  id: string;
  label: string;
  href: string;
}

export const NAV_LINKS: Record<Lang, readonly NavLink[]> = {
  es: [
    { id: "hero", label: "Inicio", href: "#hero" },
    { id: "perfil", label: "Perfil", href: "#perfil" },
    { id: "fortalezas", label: "Fortalezas", href: "#fortalezas" },
    { id: "experiencia", label: "Experiencia", href: "#experiencia" },
    { id: "certificaciones", label: "Certificaciones", href: "#certificaciones" },
    { id: "proyectos", label: "Proyectos", href: "#proyectos" },
    { id: "contacto", label: "Contacto", href: "#contacto" },
  ],
  en: [
    { id: "hero", label: "Home", href: "#hero" },
    { id: "perfil", label: "About", href: "#perfil" },
    { id: "fortalezas", label: "Strengths", href: "#fortalezas" },
    { id: "experiencia", label: "Experience", href: "#experiencia" },
    { id: "certificaciones", label: "Certifications", href: "#certificaciones" },
    { id: "proyectos", label: "Projects", href: "#proyectos" },
    { id: "contacto", label: "Contact", href: "#contacto" },
  ],
};