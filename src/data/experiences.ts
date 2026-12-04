import LinqiaLogo from '../assets/companies/linqia.png';
import ApsideLogo from '../assets/companies/apside.png';
import UnergyLogo from '../assets/companies/unergy.png';

type Localized = { en: string; es: string };

/** A single role held at a company. */
export interface Position {
  role: Localized;
  time: Localized;
  startDate: string;
  endDate?: string;
  bulletPoints: Localized[];
  technologies: string[];
}

/**
 * A company entry. `positions` is ordered newest first; more than one
 * position means internal promotions, shown grouped under the same company.
 */
export interface Experience {
  link: string;
  logo: ImageMetadata;
  company: string;
  description: Localized;
  positions: Position[];
}

/** Earliest start and latest end (undefined when ongoing) across a company's positions. */
export function companyRange({ positions }: Experience) {
  const startDate = positions[positions.length - 1].startDate;
  const endDate = positions.some((position) => !position.endDate) ? undefined : positions[0].endDate;
  return { startDate, endDate };
}

export const experiences: Experience[] = [
  {
    link: "https://www.linqia.com",
    logo: LinqiaLogo,
    company: "Linqia",
    description: {
      en: "Influencer marketing platform for Instagram, TikTok and other social networks, where I design, build and maintain backend systems, frontend applications and data pipelines.",
      es: "Plataforma de marketing de influencers en Instagram, TikTok y otras redes sociales, donde diseño, construyo y mantengo sistemas backend, aplicaciones frontend y pipelines de datos.",
    },
    positions: [
      {
        role: {
          en: "Software Engineer II",
          es: "Ingeniero de Software II",
        },
        time: {
          en: "December 2026 - Present",
          es: "Diciembre 2026 - Presente",
        },
        startDate: "2026-12",
        bulletPoints: [
          {
            en: "Led the 0-to-1 design and build of a Kubernetes-hosted Instagram scraper that collects 25K creator profiles a day, raising the scrape success rate from 60% to 99% and cutting costs by 50% through rotating proxies, retries, caching and provider fallbacks.",
            es: "Lideré de cero a uno el diseño y la construcción de un scraper de Instagram sobre Kubernetes que recopila 25 mil perfiles de creadores al día, elevando la tasa de éxito del 60% al 99% y reduciendo los costos en un 50% mediante proxies rotativos, reintentos, caché y proveedores de respaldo.",
          },
          {
            en: "Joined the engineering hiring process as a technical interviewer.",
            es: "Me sumé al proceso de contratación de ingeniería como entrevistador técnico.",
          },
        ],
        technologies: ["Systems Design", "Mentoring", "Interviewing"],
      },
      {
        role: {
          en: "Software Engineer",
          es: "Ingeniero de Software",
        },
        time: {
          en: "June 2025 - December 2026",
          es: "Junio 2025 - Diciembre 2026",
        },
        startDate: "2025-06",
        endDate: "2026-12",
        bulletPoints: [
          {
            en: "Built the end-to-end integration between Marco, Linqia's AI copilot, and Discovery, turning a natural-language question into a filtered creator list and saving users 30% of the time they spent on manual searches.",
            es: "Construí de punta a punta la integración entre Marco, el copiloto de IA de Linqia, y Discovery, que convierte una pregunta en lenguaje natural en una lista filtrada de creadores y ahorra a los usuarios un 30% del tiempo que dedicaban a búsquedas manuales.",
          },
          {
            en: "Rebuilt a rate-limited TikTok ingestion pipeline around per-endpoint quota budgets, capped concurrency and randomized-backoff requeues, keeping 230K creators up to date and eliminating the 50% of API quota previously lost to retries.",
            es: "Rediseñé un pipeline de ingesta de TikTok afectado por límites de tasa con presupuestos de cuota por endpoint, concurrencia limitada y reencolado con backoff aleatorio, manteniendo actualizados a 230 mil creadores y eliminando el 50% de la cuota de la API que antes se perdía en reintentos.",
          },
        ],
        technologies: ["Vue.js", "FastAPI", "JavaScript", "TypeScript", "Python", "AWS", "Kubernetes", "Playwright", "Java", "Cost Estimation", "Effort Estimation", "Project Planning"],
      },
    ],
  },
  {
    link: "https://apside.cl/",
    logo: ApsideLogo,
    company: "Apside",
    description: {
      en: "Insurance quoting tools used by sales executives, where I developed and maintained features across multiple frontend and backend microservices.",
      es: "Herramientas de cotización de seguros usadas por ejecutivos de ventas, donde desarrollé y mantuve funcionalidades en múltiples microservicios frontend y backend.",
    },
    positions: [
      {
        role: {
          en: "Software Developer",
          es: "Desarrollador de Software",
        },
        time: {
          en: "June 2024 - June 2025",
          es: "Junio 2024 - Junio 2025",
        },
        startDate: "2024-06",
        endDate: "2025-06",
        bulletPoints: [
          {
            en: "Reworked the identity validation flow to block quotes for restricted IDs and stop executives from quoting for themselves, saving sales teams 20% of their time by discarding invalid quotes early.",
            es: "Rediseñé el flujo de validación de identidad para bloquear cotizaciones de documentos restringidos e impedir que los ejecutivos se cotizaran a sí mismos, ahorrando a los equipos de ventas un 20% de su tiempo al descartar cotizaciones inválidas desde el inicio.",
          },
          {
            en: "Implemented campaign-based discounts in the quoting flow, supporting more than 30 campaigns without slowing it down thanks to caching and efficient data structures.",
            es: "Implementé descuentos por campaña en el flujo de cotización, con soporte para más de 30 campañas sin afectar su velocidad gracias al uso de caché y estructuras de datos eficientes.",
          },
        ],
        technologies: ["Vue.js", "FastAPI", "AWS", "AWS CodeBuild", "AWS CodeDeploy", "Docker", "Python", "TypeScript", "Sass", "TailwindCSS", "Vitest", "Cypress"],
      },
    ],
  },
  {
    link: "https://unergy.io/",
    logo: UnergyLogo,
    company: "Unergy",
    description: {
      en: "Web3 crowdfunding platform for solar energy projects, where I turned designs and requirements into interactive, easy-to-use interfaces.",
      es: "Plataforma de crowdfunding web3 para proyectos de energía solar, donde convertí diseños y requisitos en interfaces interactivas y fáciles de usar."
    },
    positions: [
      {
        role: {
          en: "Frontend Developer",
          es: "Desarrollador Frontend",
        },
        time: {
          en: "October 2022 - June 2024",
          es: "Octubre 2022 - Junio 2024",
        },
        startDate: "2022-10",
        endDate: "2024-06",
        bulletPoints: [
          {
            en: "Cut first-page load time by 30% through asynchronous loading and asset optimization.",
            es: "Reduje en un 30% el tiempo de carga inicial mediante carga asíncrona y optimización de recursos."
          },
          {
            en: "Led the frontend implementation of 3 features, integrating them with the backend and blockchain teams.",
            es: "Lideré la implementación frontend de 3 funcionalidades, integrándolas junto a los equipos de backend y blockchain."
          },
          {
            en: "Coordinated the agile delivery of a responsive dashboard with real-time measurement and profitability charts, launched on schedule and used by more than 20 institutional investors.",
            es: "Coordiné con metodología ágil la entrega de un dashboard responsivo con gráficos en tiempo real de mediciones y rentabilidad, lanzado a tiempo y usado por más de 20 inversionistas institucionales."
          }
        ],
        technologies: ["Vue.js", "Nuxt.js", "Javascript", "TypeScript", "HTML", "CSS", "Amazon EC2", "Sass", "Vuex", "Pinia", "JWT", "OAuth2", "npm", "Websockets", "TanStack Query", "Docker"],
      },
    ],
  },
];
