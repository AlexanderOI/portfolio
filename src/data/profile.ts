export const profile = {
  name: "Alexander Ortiz",
  handle: "Alexander OI",
  role: "Desarrollador full stack",
  location: "Paraguay",
  email: "alexanderoi037@gmail.com",
  github: "https://github.com/AlexanderOI",
  linkedin: "https://www.linkedin.com/in/alexander-oi",
};

export const principles = [
  {
    id: "separar",
    title: "Separo la lógica de la interfaz",
    text: "Las reglas de negocio viven en servicios y en un core propio. La UI solo muestra y orquesta, así cambiarla no rompe nada.",
  },
  {
    id: "core",
    title: "Primero el core, después las pantallas",
    text: "Antes de multiplicar vistas armo las piezas base: páginas, listados, paginadores, clientes HTTP intercambiables.",
  },
  {
    id: "reusar",
    title: "Pienso en el próximo proyecto",
    text: "Armo componentes y lógica que sirven más allá del caso que los originó, como un módulo de permisos que se reutiliza. Diseño para la segunda vez.",
  },
  {
    id: "punta",
    title: "De punta a punta",
    text: "Del diseño funcional y la base de datos a la integración de APIs y la entrega. Me gusta entender el sistema completo.",
  },
];

export const stack = [
  {
    group: "interfaces",
    label: "Frontend",
    items: ["React", "Next.js", "Angular", "TypeScript", "Tailwind CSS"],
  },
  {
    group: "servicios",
    label: "Backend",
    items: ["NestJS", "Node.js", "Java", "Spring Boot", "Laravel"],
  },
  {
    group: "datos",
    label: "Bases de datos",
    items: ["PostgreSQL", "Oracle", "MongoDB"],
  },
  {
    group: "entrega",
    label: "Herramientas",
    items: ["Git", "GitHub", "Docker", "Azure DevOps"],
  },
  {
    group: "patrones",
    label: "Arquitectura",
    items: [
      "APIs REST",
      "Autenticación",
      "Roles y permisos",
      "Tiempo real",
      "Arquitectura modular",
    ],
  },
];

export const facts = [
  { label: "experiencia", value: "~3 años" },
  { label: "enfoque", value: "Full stack y arquitectura" },
  { label: "estudios", value: "Ing. Informática, último semestre" },
];
