import { PERICIAS_URL } from "@/lib/contact";
import { routes } from "@/lib/routes";
import { topicPages, type TopicPageContent } from "@/lib/topic-pages";

export const ART_NOTE =
  "El programa complementa la cobertura de la ART y no la reemplaza. Las prestaciones extraordinarias y los servicios no incluidos se presupuestan por separado.";

export const trustSignals = [
  "Atención profesional",
  "Gestión trazable",
  "Cobertura regional",
] as const;

/** Qué es el programa, en una frase. Lo usan la sección del inicio y `llms.txt`. */
export const programSummary =
  "Un abono mensual para resolver de forma continua y organizada las necesidades médico-laborales de la empresa.";

export const programItems = {
  left: [
    "Control médico del ausentismo y evaluación de certificados.",
    "Exámenes preocupacionales y consultas médico-laborales.",
    "Aptitud, restricciones y reincorporaciones.",
  ],
  right: [
    "Seguimiento de casos e informes vinculados.",
    "Asesoramiento a Recursos Humanos y trazabilidad.",
    "Asistencia médica inicial en siniestros.",
  ],
} as const;

export type DetailPhotoHeight = 341 | 335 | 242;

export type ServicePageContent = {
  path: string;
  /** Texto del enlace en la navegación principal. */
  navLabel: string;
  /** Resumen de la ficha del inicio. */
  summary: string;
  metadataTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  lede: string;
  hero: { src: string; alt: string };
  detail: { src: string; alt: string; height: DetailPhotoHeight };
  groups: { number: string; title: string; text: string }[];
  items: { left: string[]; right: string[] };
  note?: string;
  /** Páginas temáticas que amplían este servicio. */
  related?: RelatedLink[];
  closing: string;
};

export type RelatedLink = { href: string; title: string; text: string };

function relatedTo(page: TopicPageContent): RelatedLink {
  return { href: page.path, title: page.shortTitle, text: page.summary };
}

export type ServiceKey = "laboral" | "urgencia" | "examenes";

/** Páginas de servicio, en el orden en que aparecen en la navegación y en el inicio. */
export const servicePages: Record<ServiceKey, ServicePageContent> = {
  laboral: {
    path: routes.medicinaLaboral,
    navLabel: "Medicina laboral",
    summary:
      "Accidentes de trabajo, siniestros de ART y exámenes médicos. Ausentismo, juntas y medicina legal para la empresa.",
    metadataTitle: "Medicina laboral, industrial y comercial",
    description:
      "Exámenes preocupacionales y periódicos, control de ausentismo, ART y medicina legal para empresas en Mar del Plata. El programa complementa la cobertura de la ART y no la reemplaza.",
    eyebrow: "MEDICINA LABORAL",
    title: "Medicina laboral, industrial y comercial",
    lede: "Accidentes de trabajo, exámenes, control de ausentismo y medicina legal para la empresa.",
    hero: {
      src: "/fotos/hero-laboral.jpg",
      alt: "Pasillo de consultorios de la Policlínica Privada Gascón",
    },
    detail: {
      src: "/fotos/detalle-laboral.jpg",
      alt: "Fachada de la Policlínica Privada Gascón en Gascón 1622, Mar del Plata",
      height: 341,
    },
    groups: [
      {
        number: "01",
        title: "Exámenes",
        text: "Prelaborales, post-laborales, periódicos generales y de ART, de post-convalecencia y por cambio de actividad.",
      },
      {
        number: "02",
        title: "Ausentismo y ART",
        text: "Accidentes de trabajo, siniestros y enfermedades profesionales, control de ausentismo y planillas estadísticas.",
      },
      {
        number: "03",
        title: "Medicina legal",
        text: "Juntas médicas, determinación de incapacidades, representación en juicios y medicina legal para la empresa.",
      },
    ],
    items: {
      left: [
        "Exámenes preocupacionales físicos, psíquicos y personales.",
        "Exámenes post-laborales.",
        "Exámenes periódicos generales y de ART.",
        "Exámenes de post-convalecencia.",
        "Exámenes por cambio de actividad.",
        "Control de ausentismo.",
        "Accidentes de trabajo.",
      ],
      right: [
        "ART: siniestros y enfermedades profesionales.",
        "Enfermedades profesionales.",
        "Planillas de estadística anual y mensual.",
        "Juntas médicas.",
        "Determinación de incapacidades.",
        "Representación médico laboral en juicios.",
        "Medicina legal para la empresa.",
      ],
    },
    note: ART_NOTE,
    related: [relatedTo(topicPages.preocupacionales), relatedTo(topicPages.art)],
    closing: "Solicitar información sobre medicina laboral",
  },
  urgencia: {
    path: routes.urgencia,
    navLabel: "Urgencia médica ambulatoria",
    summary:
      "Consultas, clínica, traumatología y radiología ambulatoria. Kinesiología, enfermería y psicología.",
    metadataTitle: "Urgencia médica ambulatoria",
    description:
      "Consultas y prácticas de urgencia médica ambulatoria, sin internación, en Mar del Plata: clínica, traumatología y radiología.",
    eyebrow: "URGENCIA",
    title: "Urgencia médica ambulatoria",
    lede: "Consultas y prácticas de urgencia ambulatoria, sin internación.",
    hero: {
      src: "/fotos/hero-urgencia.jpg",
      alt: "Sala de esterilización de la Policlínica Privada Gascón",
    },
    detail: {
      src: "/fotos/detalle-urgencia.png",
      alt: "Consultorio de la Policlínica Privada Gascón",
      height: 335,
    },
    groups: [
      {
        number: "01",
        title: "Consulta",
        text: "Consultas médicas de urgencia y clínica médica.",
      },
      {
        number: "02",
        title: "Diagnóstico",
        text: "Traumatología y radiología de urgencia.",
      },
      {
        number: "03",
        title: "Tratamiento y enfermería",
        text: "Kinesiología y terapia ocupacional. Enfermería.",
      },
    ],
    items: {
      left: [
        "Consultas médicas de urgencia.",
        "Clínica médica.",
        "Traumatología de urgencia ambulatoria.",
        "Cirugía de urgencia ambulatoria.",
        "Radiología de urgencia.",
      ],
      right: [
        "Kinesiología.",
        "Terapia ocupacional.",
        "Psicología.",
        "Enfermería.",
      ],
    },
    note: "La atención de urgencia es ambulatoria.",
    related: [relatedTo(topicPages.art)],
    closing: "Solicitar información sobre urgencia",
  },
  examenes: {
    path: routes.examenes,
    navLabel: "Chequeos",
    summary:
      "Ejecutivos, personal de empresas, particulares, deportistas, adultos, jóvenes y adultos mayores.",
    metadataTitle: "Chequeos médicos personales",
    description:
      "Chequeos médicos en Mar del Plata para ejecutivos, personal de empresas, particulares, deportistas, adultos, jóvenes y adultos mayores.",
    eyebrow: "CHEQUEOS",
    title: "Chequeos médicos personales",
    lede: "Para ejecutivos, personal de empresas, particulares y deportistas.",
    hero: {
      src: "/fotos/hero-chequeos.jpg",
      alt: "Fachada de la Policlínica Privada Gascón en Gascón 1622, Mar del Plata",
    },
    detail: {
      src: "/fotos/detalle-chequeos.jpg",
      alt: "Pasillo de consultorios de la Policlínica Privada Gascón",
      height: 242,
    },
    groups: [
      {
        number: "01",
        title: "Empresas",
        text: "Ejecutivos y personal de empresas.",
      },
      {
        number: "02",
        title: "Particulares",
        text: "Particulares, deportistas, adultos, jóvenes y adultos mayores.",
      },
      {
        number: "03",
        title: "Estudios complementarios",
        text: "Estudios complementarios de diagnóstico y tratamiento.",
      },
    ],
    items: {
      left: [
        "Ejecutivos.",
        "Personal de empresas.",
        "Particulares.",
        "Deportistas.",
      ],
      right: [
        "Adultos.",
        "Jóvenes.",
        "Adultos mayores.",
        "Estudios complementarios.",
      ],
    },
    related: [relatedTo(topicPages.preocupacionales)],
    closing: "Solicitar un chequeo",
  },
};

/** Pericias médicas: servicio externo, a cargo del Dr. Alejandro Marino. */
export const pericias = {
  title: "Pericias médicas",
  description:
    "Evaluaciones médico-legales, determinación de incapacidades e informes para empresas, estudios jurídicos y particulares.",
  url: PERICIAS_URL,
} as const;

export type ServiceCard = {
  number: string;
  title: string;
  detail: string;
  href: string;
  external?: boolean;
};

function pageCard(page: ServicePageContent) {
  return { title: page.title, detail: page.summary, href: page.path };
}

function topicCard(page: TopicPageContent) {
  return { title: page.shortTitle, detail: page.summary, href: page.path };
}

/**
 * Fichas del inicio: medicina laboral seguida de sus páginas temáticas, los
 * demás servicios y, al final, las pericias.
 */
export const serviceCards: ServiceCard[] = [
  pageCard(servicePages.laboral),
  ...Object.values(topicPages).map(topicCard),
  pageCard(servicePages.urgencia),
  pageCard(servicePages.examenes),
  { title: pericias.title, detail: pericias.description, href: pericias.url, external: true },
].map((card, index) => ({ ...card, number: String(index + 1).padStart(2, "0") }));
