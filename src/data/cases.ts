export interface Case {
  id: string;
  company: string;
  title: string;
  highlight?: { from: string; to: string; caption: string };
  problem: string;
  decision: string;
  result: string;
  stack: string[];
  featured?: boolean;
}

export const cases: Case[] = [
  {
    id: "conciliacion",
    company: "CLT · Grupo Banco Continental",
    title: "Conciliación bancaria automática",
    highlight: { from: "4 días", to: "automático", caption: "de proceso manual a ejecución automática" },
    problem:
      "Conciliar movimientos era un proceso manual que se llevaba cuatro días de trabajo del área.",
    decision:
      "Construí el frontend completo (tabla de matcheo, ejecución, egresos, pendientes y reportes) y diseñé el motor para que sea genérico. También implementé en Java los servicios de reportes y pendientes.",
    result:
      "La conciliación corre sola, y el mismo motor ya sirve para conciliar inventario.",
    stack: ["Angular", "Java"],
    featured: true,
  },
  {
    id: "bandeja",
    company: "CLT · Grupo Banco Continental",
    title: "Modernización de la bandeja de entrada",
    problem:
      "Un sistema crítico del banco con la lógica de negocio enredada dentro del frontend.",
    decision:
      "Como desarrollador principal simplifiqué la arquitectura del front y moví la lógica a servicios backend, integrados con las APIs REST del banco y los flujos JBPM.",
    result:
      "Un frontend más simple de mantener y reglas de negocio que escalan del lado del servidor.",
    stack: ["React", "Next.js", "NestJS", "Java", ".NET"],
    featured: true,
  },
  {
    id: "core-angular",
    company: "CLT · Grupo Banco Continental",
    title: "Un core para los proyectos Angular",
    problem: "Una carpeta /base sin estructura clara que cada proyecto copiaba y adaptaba.",
    decision:
      "La reemplacé por un core desacoplado de la UI (Page, PageList, Paginator, cliente HTTP intercambiable) y una librería de componentes con los estilos de la app.",
    result: "Una base común que los proyectos nuevos adoptan en vez de reinventar.",
    stack: ["Angular", "TypeScript"],
  },
  {
    id: "permisos",
    company: "CLT · Grupo Banco Continental",
    title: "Seguridad y permisos de RRHH",
    problem: "Distintos perfiles necesitaban accesos separados sin duplicar sistemas.",
    decision:
      "Separé tres portales (principal, admin y sysadmin) sobre una gestión de usuarios, roles y permisos pensada para crecer.",
    result: "Un módulo de seguridad listo para reutilizarse en los próximos proyectos.",
    stack: ["Angular", "Java"],
  },
  {
    id: "documental",
    company: "ONNIX · Financiera Paraguayo Japonesa",
    title: "Gestión documental y turnos",
    problem: "Documentos que pasaban de mano en mano sin estados ni responsables claros.",
    decision:
      "Desarrollé los módulos de punta a punta, desde la base de datos hasta la interfaz, con flujos de aprobación por etapa y comunicación en tiempo real entre aplicaciones.",
    result: "Cada documento tiene un estado y un responsable, y los cambios llegan al instante.",
    stack: ["React", "Next.js", "Laravel", "NestJS"],
  },
  {
    id: "fideicomisos",
    company: "ONNIX · Financiera Paraguayo Japonesa",
    title: "Fideicomisos y contabilidad multimoneda",
    problem: "La administración de fideicomisos necesitaba su propia contabilidad en varias monedas.",
    decision: "Construí el módulo de administración y su contabilidad con soporte multimoneda.",
    result: "Operaciones en distintas monedas gestionadas desde un mismo sistema.",
    stack: ["React", "Laravel"],
  },
  {
    id: "cms",
    company: "ONNIX · Financiera Paraguayo Japonesa",
    title: "Un CMS propio para el sitio institucional",
    problem: "Cada cambio en el sitio de la financiera dependía del equipo de desarrollo.",
    decision: "Diseñé y desarrollé un gestor de contenidos a medida para el área de negocio.",
    result: "El negocio publica y actualiza el sitio por su cuenta.",
    stack: ["Next.js", "NestJS"],
  },
];
