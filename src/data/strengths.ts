import type { Lang } from "@/i18n/lang";

export interface StrengthCard {
  column: "hire" | "differentiate";
  title: string;
  description: string;
  icon: string;
}

export const STRENGTH_COLUMNS: Record<Lang, readonly { id: string; heading: string }[]> = {
  es: [
    { id: "hire", heading: "¿Por qué contratarme?" },
    { id: "differentiate", heading: "¿Qué me diferencia?" },
  ],
  en: [
    { id: "hire", heading: "Why hire me?" },
    { id: "differentiate", heading: "What sets me apart?" },
  ],
};

export const STRENGTHS: Record<Lang, StrengthCard[]> = {
  es: [
    {
      column: "hire",
      title: "Sinergía en sistemas y desarrollo",
      description:
        "Tengo la versatilidad para moverme fluidamente entre el desarrollo de software y la infraestructura de redes o soporte técnico de sistemas.",
      icon: "multitool",
    },
    {
      column: "hire",
      title: "Criterio estético y estructural",
      description:
        "Mi formación en diseño aporta una perspectiva única para estructurar código limpio y construir interfaces visualmente impecables, lógicas y funcionales.",
      icon: "detail",
    },
    {
      column: "hire",
      title: "Gestión y resolución proactiva",
      description:
        "Mi experiencia previa en coordinación me permite comunicarme con claridad, absorber responsabilidades bajo presión y liderar soluciones dentro del equipo.",
      icon: "comfort",
    },
    {
      column: "differentiate",
      title: "Autonomía técnica global",
      description:
        "Con un nivel de inglés avanzado (C1) y formación bajo estándares internacionales, consumo documentación compleja y soluciono problemas de forma autodidacta.",
      icon: "critical",
    },
    {
      column: "differentiate",
      title: "Desarrollo eficiente",
      description:
        "Optimizo mis tiempos mediante prompt engineering avanzado para acelerar el desarrollo, modelado y refactorización, manteniendo el control arquitectónico absoluto.",
      icon: "ai",
    },
    {
      column: "differentiate",
      title: "Lógica de negocio robusta",
      description:
        "Me enfoco en construir arquitecturas estables en el backend y bases de datos relacionales, garantizando que los sistemas sean rápidos, seguros y escalables.",
      icon: "adapt",
    },
  ],
  en: [
    {
      column: "hire",
      title: "Systems and development synergy",
      description:
        "I have the versatility to move fluidly between software development and network infrastructure or system technical support.",
      icon: "multitool",
    },
    {
      column: "hire",
      title: "Aesthetic and structural judgment",
      description:
        "My design background brings a unique perspective to structuring clean code and building visually impeccable, logical, and functional interfaces.",
      icon: "detail",
    },
    {
      column: "hire",
      title: "Proactive management and resolution",
      description:
        "My previous coordination experience lets me communicate clearly, take on responsibility under pressure, and lead solutions within the team.",
      icon: "comfort",
    },
    {
      column: "differentiate",
      title: "Global technical autonomy",
      description:
        "With an advanced English level (C1) and training under international standards, I consume complex documentation and solve problems self-taught.",
      icon: "critical",
    },
    {
      column: "differentiate",
      title: "Efficient development",
      description:
        "I optimize my time with advanced prompt engineering to accelerate development, modeling, and refactoring while keeping full architectural control.",
      icon: "ai",
    },
    {
      column: "differentiate",
      title: "Robust business logic",
      description:
        "I focus on building stable backend architectures and relational databases, ensuring systems are fast, secure, and scalable.",
      icon: "adapt",
    },
  ],
};