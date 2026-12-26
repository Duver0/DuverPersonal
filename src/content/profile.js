/** Todos los textos y datos personales de la web. Edita aquí el contenido. */
import profilePhoto from '../assets/img/ProfilePhoto.webp';
import projectsData from '../data/projects.json';

export const EXPERIENCE_START_YEAR = 2019;

export const CV_PDF = `${import.meta.env.BASE_URL}DuverBetancurCV.pdf`;

export const HERO_PROFILE = {
  name: 'Duver Betancur',
  headline: 'Desarrollador Full Stack & Automation Engineer',
  summary:
    'Construyo productos digitales que combinan desarrollo web, ciberseguridad y automatización. Me enfoco en crear software seguro, eficiente y fácil de mantener, utilizando tecnologías modernas y herramientas de inteligencia artificial para optimizar procesos y desarrollar soluciones listas para crecer.',
  intro:
    'Trabajo en tecnología desde 2019, empezando en seguridad y soporte, y desarrollo software desde 2022: hoy voy de la interfaz a la base de datos y automatizo lo que se repite.',
  location: 'Medellín, CO',
  availability: 'Disponible para freelance',
  photo: profilePhoto,
};

export const CONTACTO = {
  email: 'duverbetancurbedoya@outlook.com',
  mailto: 'mailto:duverbetancurbedoya@outlook.com?subject=Agendemos%20una%20llamada',
  linkedin: 'https://www.linkedin.com/in/duver-betancur-bedoya-385748201/',
  github: 'https://github.com/Duver0',
  cv: CV_PDF,
  lugar: 'Medellín, Colombia',
};

export const CTA_PRINCIPAL = { label: 'Agenda una llamada', href: CONTACTO.mailto };

export const DISCIPLINAS = {
  estructura:
    'Frontend, backend y automatización: interfaces que aguantan uso real, APIs que otros equipos consumen y procesos que dejan de hacerse a mano. React, Redux, Vite y TailwindCSS en la interfaz; Laravel, PHP y MySQL en el servidor; Python, Selenium y ETL para lo repetitivo; OWASP y Docker antes de producción.',
};

export const SOBRE_MI = {
  titulo: 'Diseño soluciones con foco en negocio',
  parrafo:
    'Colaboro de cerca con producto y áreas operativas para automatizar procesos manuales, crear dashboards accionables y desplegar aplicaciones robustas. Me mantengo cerca del usuario final y documento cada entrega para acelerar la adopción.',
};

export const CIERRE = {
  titulo: 'Hablemos de tu backlog',
  texto:
    'Puedo sumarme como freelancer o refuerzo temporal para reducir tu backlog y dejar procesos automatizados.',
};

export const ABOUT_TAGS = ['Discovery técnico', 'Arquitectura ligera', 'DevSecOps', 'Mentoría de equipos'];

export const EXPERIENCE = [
  {
    role: 'Consultor de Desarrollo · AI Native Full Cycle',
    company: 'Sofka Technologies',
    period: 'Feb 2026 — Actualidad',
    description:
      'Desarrollo con NestJS, Next.js y Java en distintas cuentas, hoy en una fintech del sector financiero. Automatización de pruebas con Serenity BDD y Screenplay.',
    stack: ['NestJS', 'Next.js', 'Java', 'Serenity BDD'],
  },
  {
    role: 'Programador Full Stack',
    company: '621 Corporación',
    period: 'Jul 2024 — Feb 2026',
    description:
      'Aplicaciones web con React + Redux y APIs RESTful en Laravel/PHP sobre MySQL. Tomé una épica parada 6 meses y entregué en 4 semanas la primera versión funcional del módulo de inventario. Una negociación detenida un mes se resolvió en una reunión presencial que propuse.',
    stack: ['React', 'Redux', 'Laravel', 'MySQL'],
  },
  {
    role: 'PPC Indexation · Indexer',
    company: 'Talent.com',
    period: 'Feb 2023 — Jun 2024',
    description:
      'Web scraping multi-portal con JavaScript (fetch, selectores, promesas) e indexación XML con PHP para clientes premium. Optimización continua de scripts.',
    stack: ['JavaScript', 'PHP', 'Web Scraping'],
  },
  {
    role: 'Content Intern',
    company: 'Talent.com',
    period: 'Ago 2022 — Ene 2023',
    description: 'Prácticas en gestión de contenido para plataforma global de empleos.',
    stack: ['Content Ops'],
  },
  {
    role: 'Servicio Técnico · N2 Support',
    company: 'Emtelco',
    period: 'Ago 2020 — Jul 2022',
    description:
      'Soporte técnico remoto y escalamiento a segundo nivel. Colaboración con dev/ops para optimizar servicios y capacitación de nuevos miembros.',
    stack: ['Soporte N2', 'Troubleshooting'],
  },
  {
    role: 'Security Analyst',
    company: 'Fluid Attacks',
    period: 'May 2019 — Nov 2019',
    description:
      'Revisión de código estático, resolución de issues web y soporte a infraestructura. Onboarding técnico de nuevos integrantes.',
    stack: ['Security', 'Code Review'],
  },
];

/* Para repos sin descripción en GitHub. Si el repo tiene una, esa gana. */
const DESCRIPCIONES = {
  'Remote Mouse':
    'Usa el celular como mouse y teclado de un PC con Windows, desde el navegador y por la misma red Wi-Fi. Se vincula escaneando un QR.',
};

export const PROJECTS = projectsData
  .filter((p) => !/^test[\s-]*\d*$/i.test(p.title))
  .map((p) => ({ ...p, description: p.description || DESCRIPCIONES[p.title] || '' }));

const YEARS = Math.max(1, Math.floor((Date.now() - Date.UTC(EXPERIENCE_START_YEAR, 4, 1)) / 31557600000));
const CASAS = new Set(EXPERIENCE.map((p) => p.company)).size;
const DESPLEGADAS = PROJECTS.filter((p) => p.kind === 'pages').length;
const TECNOLOGIAS = new Set(PROJECTS.flatMap((p) => p.stack ?? [])).size;

export const STATS = [
  { value: `+${YEARS}`, label: 'Años en la industria tech' },
  { value: String(PROJECTS.length), label: 'Proyectos con repositorio público' },
  { value: String(DESPLEGADAS), label: 'Aplicaciones desplegadas y enlazadas' },
  { value: String(CASAS), label: 'Empresas y equipos desde 2019' },
  { value: String(TECNOLOGIAS), label: 'Tecnologías en uso entre esos proyectos' },
  { value: '4', label: 'Áreas: web, backend, automatización y seguridad' },
];
