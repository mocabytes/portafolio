import type { Lang } from "@/i18n/lang";

export interface StatConfig {
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  variant: "default" | "alt" | "cyan" | "red";
  duration?: number;
}

export interface PersonalInfo {
  name: string;
  fullName: string;
  email: string;
  location: string;
  cvPath: string;
  avatar: {
    profile: string;
  };
  social: {
    github: string;
    linkedin: string;
  };
  availability: string;
  tagline: string;
  bio: string;
  terminalTitle: string;
  terminal: {
    whoami: string;
    stack: string;
    status: string;
  };
  jobTitle: string;
}

export const PERSONAL: Record<Lang, PersonalInfo> = {
  es: {
    name: "Maria",
    fullName: "Maria Serrano",
    email: "hola@mariaserrano.tech",
    location: "Venezuela",
    cvPath: "/Maria_Serrano_Desarrollo.pdf",
    avatar: {
      profile: "/avatar-img.svg",
    },
    social: {
      github: "https://github.com/mocabytes",
      linkedin: "https://linkedin.com/in/macastillejo",
    },
    availability: "Disponible para nuevas oportunidades",
    tagline: "Construyendo software. Conectando infraestructura.",
    bio: "Soy estudiante de Ingeniería Informática con un perfil híbrido que integra la lógica del desarrollo y la gestión de infraestructura de redes. Gracias a mi nivel de inglés C1 certificado, me enfoco en diseñar aplicaciones estructuradas, optimizar flujos operativos y resolver problemas complejos mediante soluciones basadas en datos.",
    terminalTitle: "/mocabyte — bash — 80×24",
    terminal: {
      whoami: "maria.serrano · desarrolladora",
      stack: "laravel react python typescript mysql",
      status: "✓ construyendo el futuro",
    },
    jobTitle: "Desarrolladora",
  },
  en: {
    name: "Maria",
    fullName: "Maria Serrano",
    email: "hola@mariaserrano.tech",
    location: "Venezuela",
    cvPath: "/Maria_FullStack_Developer.pdf",
    avatar: {
      profile: "/avatar-img.svg",
    },
    social: {
      github: "https://github.com/mocabytes",
      linkedin: "https://linkedin.com/in/macastillejo",
    },
    availability: "Available for new opportunities",
    tagline: "Building software. Connecting infrastructure.",
    bio: "I am a Computer Engineering student with a hybrid profile that combines development logic and network infrastructure management. Thanks to my certified C1 English level, I focus on designing structured applications, optimizing operational flows, and solving complex problems with data-driven solutions.",
    terminalTitle: "/mocabyte — bash — 80×24",
    terminal: {
      whoami: "maria.serrano · developer",
      stack: "laravel react python typescript mysql",
      status: "✓ building the future",
    },
    jobTitle: "Developer",
  },
};

export const STATS: Record<Lang, StatConfig[]> = {
  es: [
    {
      target: 5,
      prefix: "+",
      label: "Años de Experiencia",
      variant: "default",
      duration: 2500,
    },
    {
      target: 3,
      prefix: "+",
      label: "Proyectos Construidos",
      variant: "alt",
      duration: 2500,
    },
    {
      target: 18,
      prefix: "+",
      label: "Tecnologías en mi Stack",
      variant: "cyan",
      duration: 2500,
    },
    {
      target: 4,
      prefix: "+",
      label: "Certificaciones",
      variant: "red",
      duration: 2500,
    },
  ],
  en: [
    {
      target: 5,
      prefix: "+",
      label: "Years of Experience",
      variant: "default",
      duration: 2500,
    },
    {
      target: 3,
      prefix: "+",
      label: "Projects Built",
      variant: "alt",
      duration: 2500,
    },
    {
      target: 18,
      prefix: "+",
      label: "Technologies in My Stack",
      variant: "cyan",
      duration: 2500,
    },
    {
      target: 4,
      prefix: "+",
      label: "Certifications",
      variant: "red",
      duration: 2500,
    },
  ],
};