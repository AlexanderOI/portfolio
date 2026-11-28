export interface TimelineItem {
  period: string;
  title: string;
  place: string;
  note: string;
  logo?: string;
}

export const timeline: TimelineItem[] = [
  {
    period: "08/2025 — 11/2026",
    title: "Desarrollador frontend",
    place: "CLT · Grupo Banco Continental",
    note: "Bandeja de entrada, flujos JBPM, conciliación bancaria, CRM y RRHH.",
    logo: "/images/experience/clt-logo.svg",
  },
  {
    period: "01/2024 — 08/2025",
    title: "Desarrollador full stack",
    place: "ONNIX · Financiera Paraguayo Japonesa",
    note: "Gestión documental, turnos, fideicomisos y el sitio institucional.",
    logo: "/images/experience/onnix-logo.png",
  },
  {
    period: "2022 — hoy",
    title: "Ingeniería en Informática",
    place: "Universidad del Cono Sur de las Américas",
    note: "Cursando el último semestre.",
    logo: "/images/experience/ucsa-logo.png",
  },
];
