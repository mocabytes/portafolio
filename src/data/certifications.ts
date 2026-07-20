export interface Certification {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
  category: "language" | "technical" | "other";
  description?: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Inglés C1 - Advanced",
    issuer: "EF SET",
    date: "2024",
    category: "language",
    description: "Nivel avanzado de inglés certificado, capacidad para comunicarse efectivamente en entornos profesionales y técnicos.",
  },
  {
    name: "Desarrollo Web Full Stack",
    issuer: "Universidad de Helsinki",
    date: "2023 — Presente",
    category: "technical",
    description: "Formación continua en tecnologías web modernas incluyendo React, Laravel, Python y arquitecturas cloud.",
  }
];
