import { PERICIAS_URL } from "@/lib/contact";

export const ART_NOTE =
  "El programa complementa la cobertura de la ART y no la reemplaza. Las prestaciones extraordinarias y los servicios no incluidos se presupuestan por separado.";

export const trustSignals = [
  "Atención profesional",
  "Gestión trazable",
  "Cobertura regional",
] as const;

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

export type ServiceCard = {
  number: string;
  title: string;
  detail: string;
  href: string;
  external?: boolean;
};

export const serviceCards: ServiceCard[] = [
  {
    number: "01",
    title: "Medicina laboral, industrial y comercial",
    detail:
      "Accidentes de trabajo, siniestros de ART y exámenes médicos. Ausentismo, juntas y medicina legal para la empresa.",
    href: "/medicina-laboral",
  },
  {
    number: "02",
    title: "Urgencia médica ambulatoria",
    detail:
      "Consultas, clínica, traumatología y radiología ambulatoria. Kinesiología, enfermería, psicología y laboratorio.",
    href: "/urgencia-medica-ambulatoria",
  },
  {
    number: "03",
    title: "Chequeos médicos personales",
    detail:
      "Ejecutivos, personal de empresas, particulares, deportistas, adultos, jóvenes y adultos mayores. Dietología.",
    href: "/examenes",
  },
  {
    number: "04",
    title: "Pericias médicas",
    detail:
      "Evaluaciones médico-legales, determinación de incapacidades e informes para empresas, estudios jurídicos y particulares.",
    href: PERICIAS_URL,
    external: true,
  },
];

export type DetailPhotoHeight = 341 | 335 | 242;

export type ServicePageContent = {
  path: string;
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
  closing: string;
};

export const servicePages: Record<string, ServicePageContent> = {
  laboral: {
    path: "/medicina-laboral",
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
    closing: "Solicitar información sobre medicina laboral",
  },
  urgencia: {
    path: "/urgencia-medica-ambulatoria",
    metadataTitle: "Urgencia médica ambulatoria",
    description:
      "Consultas y prácticas de urgencia médica ambulatoria, sin internación, en Mar del Plata: clínica, traumatología, radiología y laboratorio.",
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
        title: "Diagnóstico y cirugía",
        text: "Traumatología, radiología y laboratorio de urgencia. Cirugía de urgencia ambulatoria.",
      },
      {
        number: "03",
        title: "Tratamiento y enfermería",
        text: "Kinesiología, masoterapia, terapia ocupacional y psicología. Enfermería.",
      },
    ],
    items: {
      left: [
        "Consultas médicas de urgencia.",
        "Clínica médica.",
        "Traumatología de urgencia ambulatoria.",
        "Cirugía de urgencia ambulatoria.",
        "Radiología de urgencia.",
        "Laboratorio de urgencia.",
        "Kinesiología y masoterapia.",
        "Terapia ocupacional.",
      ],
      right: [
        "Psicología.",
        "Inyecciones.",
        "Nebulizaciones.",
        "Tensión arterial.",
        "Glucemia capilar.",
        "Curaciones.",
        "Sondajes.",
      ],
    },
    note: "La atención de urgencia es ambulatoria.",
    closing: "Solicitar información sobre urgencia",
  },
  examenes: {
    path: "/examenes",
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
        title: "Estudios y dietología",
        text: "Dietología, gerontología y estudio de enfermedades cerebrovasculares.",
      },
    ],
    items: {
      left: [
        "Ejecutivos.",
        "Personal de empresas.",
        "Particulares.",
        "Deportistas.",
        "Adultos.",
        "Jóvenes.",
      ],
      right: [
        "Adultos mayores.",
        "Dietología.",
        "Gerontología.",
        "Servicios complementarios de estudio, diagnóstico y tratamiento.",
        "Estudio, diagnóstico y tratamiento de enfermedades cerebrovasculares.",
      ],
    },
    closing: "Solicitar un chequeo",
  },
};
