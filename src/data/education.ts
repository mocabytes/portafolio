import type { Lang } from "@/i18n/lang";

export interface EducationInfo {
  degree: string;
  institution: string;
  address: string;
  yearRange: string;
  status: string;
  progress: {
    value: string;
    label: string;
    percentage: number;
  };
}

export const EDUCATION: Record<Lang, EducationInfo> = {
  es: {
    degree: "Ingeniería en Informática",
    institution:
      "Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI)",
    address: "Caracas, Venezuela",
    yearRange: "2024 — Presente",
    status: "En curso",
    progress: {
      value: "50%",
      label: "Completado",
      percentage: 50,
    },
  },
  en: {
    degree: "Computer Engineering",
    institution:
      "Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI)",
    address: "Caracas, Venezuela",
    yearRange: "2024 — Present",
    status: "In progress",
    progress: {
      value: "50%",
      label: "Completed",
      percentage: 50,
    },
  },
};

const RING_RADIUS = 44;
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function getProgressRingDash(
  education: EducationInfo
): {
  circumference: number;
  offset: number;
} {
  const fill = CIRCUMFERENCE * (education.progress.percentage / 100);
  const offset = CIRCUMFERENCE - fill;
  return {
    circumference: CIRCUMFERENCE,
    offset: Math.round(offset * 100) / 100,
  };
}