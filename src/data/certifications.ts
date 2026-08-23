import type { Lang } from "@/i18n/lang";

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
  category: "language" | "technical" | "other";
  description?: string;
}

export const CERTIFICATIONS: Record<Lang, Certification[]> = {
  es: [
    {
      name: "The Origins I: HTML",
      issuer: "Codédex",
      date: "2025",
      category: "technical",
      description:
        "Fundamentos de maquetación web, con enfoque en sintaxis estructural, formularios interactivos y el uso de HTML semántico para interfaces accesibles.",
    },
    {
      name: "Inglés C1 - Advanced",
      issuer: "EF SET",
      date: "2024",
      category: "language",
      description:
        "Nivel avanzado de inglés certificado, capacidad para comunicarse efectivamente en entornos profesionales y técnicos.",
    },
    {
      name: "The Legend of Python: From Beginner to Advanced",
      issuer: "Codédex",
      date: "2024",
      category: "technical",
      description:
        "Dominio de los fundamentos de Python, abarcando estructuras de datos, diseño modular y Programación Orientada a Objetos (POO) mediante proyectos prácticos.",
    },
    {
      name: "Desarrollo Web Full Stack",
      issuer: "Universidad de Helsinki",
      date: "2023 — Presente",
      category: "technical",
      description:
        "Formación continua en tecnologías web modernas incluyendo React, Laravel, Python y arquitecturas cloud.",
    },
  ],
  en: [
    {
      name: "The Origins I: HTML",
      issuer: "Codédex",
      date: "2025",
      category: "technical",
      description:
        "Web markup fundamentals, focusing on structural syntax, interactive forms, and semantic HTML for accessible interfaces.",
    },
    {
      name: "English C1 - Advanced",
      issuer: "EF SET",
      date: "2024",
      category: "language",
      description:
        "Certified advanced English level, able to communicate effectively in professional and technical environments.",
    },
    {
      name: "The Legend of Python: From Beginner to Advanced",
      issuer: "Codédex",
      date: "2024",
      category: "technical",
      description:
        "Mastery of Python fundamentals, covering data structures, modular design, and Object-Oriented Programming (OOP) through hands-on projects.",
    },
    {
      name: "Full Stack Web Development",
      issuer: "University of Helsinki",
      date: "2023 — Present",
      category: "technical",
      description:
        "Ongoing training in modern web technologies including React, Laravel, Python, and cloud architectures.",
    },
  ],
};