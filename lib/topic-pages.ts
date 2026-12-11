/**
 * Páginas temáticas de medicina laboral.
 *
 * Explican un circuito completo (cómo se pide, qué se necesita, qué pasa
 * después) y responden las preguntas habituales con texto visible. Son
 * subpáginas de medicina laboral: no van en la navegación principal, pero sí
 * en el inicio, el sitemap, los datos estructurados y `llms.txt`.
 *
 * El texto de exámenes preocupacionales recupera el del sitio anterior. El de
 * accidentes de trabajo es una orientación general según el sistema de riesgos
 * del trabajo de Argentina (Ley 24.557) y se revisa con la Policlínica.
 */
import { MAIN_PHONE, OPENING_HOURS } from "@/lib/contact";
import { routes } from "@/lib/routes";

export type TopicCard = { title: string; text: string };

export type TopicFaq = { question: string; answer: string };

export type TopicPageContent = {
  path: string;
  /** Página de la que depende, para la miga de pan y el enlace de regreso. */
  parent: { path: string; title: string };
  /** Título corto: ficha del inicio, enlaces relacionados y `llms.txt`. */
  shortTitle: string;
  /** Resumen de la ficha del inicio y de los enlaces relacionados. */
  summary: string;
  metadataTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  lede: string;
  hero: { src: string; alt: string };
  /** Acción principal del encabezado. Un ancla, un teléfono o una ruta. */
  cta: { label: string; href: string };
  highlights: { eyebrow: string; title: string; intro: string; items: TopicCard[] };
  steps: { eyebrow: string; title: string; intro?: string; items: TopicCard[]; note?: string };
  requirements: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { left: string[]; right: string[] };
  };
  faq: TopicFaq[];
  /** Cierre: formulario de cotización o canales de contacto. */
  closing: { kind: "quote" | "contact"; eyebrow: string; title: string; text: string };
  /** Datos del servicio para el JSON-LD. */
  service: { name: string; serviceType: string; audience: string };
  /** Última revisión del contenido (AAAA-MM-DD). Solo para el sitemap y el JSON-LD. */
  updatedAt: string;
};

export type TopicKey = "preocupacionales" | "art";

const laboralParent = { path: routes.medicinaLaboral, title: "Medicina laboral" };

export const topicPages: Record<TopicKey, TopicPageContent> = {
  preocupacionales: {
    path: routes.preocupacionales,
    parent: laboralParent,
    shortTitle: "Exámenes preocupacionales",
    summary:
      "Evaluaciones de ingreso adaptadas al puesto, con coordinación ágil y resultados organizados.",
    metadataTitle: "Exámenes preocupacionales en Mar del Plata",
    description:
      "Exámenes preocupacionales para empresas en Mar del Plata, adaptados al puesto de trabajo, con ingresos individuales o grupales e informe de aptitud. Solicite su cotización.",
    eyebrow: "SALUD LABORAL",
    title: "Exámenes preocupacionales para empresas en Mar del Plata",
    lede: "Evaluamos las condiciones de salud relevantes para el ingreso, con un circuito coordinado y documentación clara para la empresa.",
    hero: {
      src: "/fotos/hero-inicio.jpg",
      alt: "Pasillo de consultorios de la Policlínica Privada Gascón",
    },
    cta: { label: "Cotizar exámenes preocupacionales", href: "#cotizar" },
    highlights: {
      eyebrow: "EVALUACIÓN DE INGRESO",
      title: "Información útil para una incorporación segura y ordenada",
      intro:
        "La evaluación se define según el puesto, la actividad y los riesgos informados por la empresa.",
      items: [
        {
          title: "Orientación al puesto",
          text: "La batería de estudios se establece según las tareas y exigencias del ingreso.",
        },
        {
          title: "Coordinación centralizada",
          text: "Organizamos turnos, evaluaciones y entrega de documentación por el canal acordado.",
        },
        {
          title: "Conclusión clara",
          text: "La empresa recibe el resultado laboral correspondiente, resguardando la información clínica.",
        },
      ],
    },
    steps: {
      eyebrow: "COORDINACIÓN",
      title: "Un circuito pensado para simplificar el ingreso",
      items: [
        {
          title: "Datos del ingreso",
          text: "Recibimos los datos de la empresa, del postulante y del puesto.",
        },
        {
          title: "Batería de estudios",
          text: "Definimos la batería de estudios que corresponde a las tareas y riesgos del puesto.",
        },
        {
          title: "Evaluación en PPG",
          text: "Coordinamos la evaluación en la Policlínica, en Gascón 1622, Mar del Plata.",
        },
        {
          title: "Revisión médica",
          text: "Un médico revisa de forma integral los resultados de los estudios.",
        },
        {
          title: "Informe",
          text: "Emitimos el informe y lo entregamos por el canal acordado con la empresa.",
        },
        {
          title: "Individuales o grupales",
          text: "Coordinamos ingresos individuales o grupos de postulantes.",
        },
      ],
      note: "Los estudios y plazos se confirman al solicitar el turno. Si se requiere una prestación especial o de mayor complejidad, se informa antes de avanzar.",
    },
    requirements: {
      eyebrow: "PARA COTIZAR",
      title: "Qué necesitamos de la empresa",
      intro: "Con estos datos preparamos la propuesta y coordinamos los turnos.",
      items: {
        left: [
          "Empresa y actividad.",
          "Puesto a cubrir y sus tareas principales.",
          "Riesgos del puesto que conozca la empresa.",
        ],
        right: [
          "Cantidad de postulantes.",
          "Fecha estimada de ingreso.",
          "Persona de contacto y canal para recibir los informes.",
        ],
      },
    },
    faq: [
      {
        question: "¿Qué datos necesitan para cotizar exámenes preocupacionales?",
        answer:
          "La empresa y su actividad, el puesto y sus tareas, la cantidad de postulantes y la fecha estimada de ingreso. Puede enviarlos con el formulario de esta página, por WhatsApp o por teléfono.",
      },
      {
        question: "¿Cómo se define la batería de estudios?",
        answer:
          "Según las tareas, exigencias y riesgos del puesto que informa la empresa. La Superintendencia de Riesgos del Trabajo (Resolución SRT 37/2010) fija contenidos mínimos para todo examen preocupacional, como el examen físico completo, una radiografía de tórax y análisis de laboratorio. A eso se suman los estudios que correspondan a los riesgos del puesto.",
      },
      {
        question: "¿Coordinan ingresos de varios postulantes a la vez?",
        answer:
          "Sí. Coordinamos ingresos individuales o grupos de postulantes. Indíquenos la cantidad y la fecha estimada de ingreso para organizar los turnos.",
      },
      {
        question: "¿Cómo recibe la empresa el resultado?",
        answer:
          "Emitimos un informe con la conclusión laboral y lo entregamos por el canal acordado con la empresa. La información clínica del postulante queda resguardada.",
      },
      {
        question: "¿Cuánto tardan los resultados?",
        answer:
          "Depende de la batería de estudios que corresponda al puesto. Los estudios y plazos se confirman al solicitar el turno.",
      },
      {
        question: "¿Quién debe realizar y pagar el examen preocupacional?",
        answer:
          "Según la normativa vigente, el examen preocupacional es obligatorio, se hace antes del inicio de la relación laboral y está a cargo del empleador.",
      },
    ],
    closing: {
      kind: "quote",
      eyebrow: "COTIZACIÓN",
      title: "Solicite una evaluación preocupacional",
      text: "Indíquenos empresa, puesto, actividad, cantidad de postulantes y fecha estimada de ingreso. Le responderemos con la propuesta.",
    },
    service: {
      name: "Exámenes preocupacionales",
      serviceType: "Exámenes médicos preocupacionales",
      audience: "Empresas y áreas de Recursos Humanos",
    },
    updatedAt: "2026-12-10",
  },
  art: {
    path: routes.art,
    parent: laboralParent,
    shortTitle: "Accidentes de trabajo y ART",
    summary:
      "Atención ambulatoria de siniestros laborales: derivación de la ART, documentación y seguimiento.",
    metadataTitle: "Accidentes de trabajo y ART en Mar del Plata",
    description:
      "Atención ambulatoria por accidentes de trabajo en Mar del Plata: qué hacer ante un siniestro, cómo funciona la derivación de la ART, qué documentación llevar y horarios de atención.",
    eyebrow: "ACCIDENTES DE TRABAJO",
    title: "Atención ambulatoria por accidentes de trabajo y ART",
    lede: "Qué hacer ante un accidente laboral, cómo funciona la derivación de la ART y qué llevar a la consulta en la Policlínica, en Mar del Plata.",
    hero: {
      src: "/fotos/detalle-urgencia.png",
      alt: "Consultorio de la Policlínica Privada Gascón",
    },
    cta: { label: `Llamar al ${MAIN_PHONE.label}`, href: MAIN_PHONE.url },
    highlights: {
      eyebrow: "ATENCIÓN ART",
      title: "Atención ambulatoria, coordinada con la ART",
      intro:
        "Atendemos de forma ambulatoria, sin internación, a trabajadores derivados por su ART y a personal de las empresas que trabajan con la Policlínica.",
      items: [
        {
          title: "Consulta y diagnóstico",
          text: "Consulta médica de urgencia, traumatología y radiología ambulatoria.",
        },
        {
          title: "Tratamiento",
          text: "Cirugía de urgencia ambulatoria, enfermería, kinesiología y terapia ocupacional.",
        },
        {
          title: "Seguimiento",
          text: "Controles hasta el alta e informes para la empresa, según la cobertura de la ART.",
        },
      ],
    },
    steps: {
      eyebrow: "CÓMO FUNCIONA",
      title: "Qué hacer ante un accidente de trabajo",
      intro:
        "Orientación general según el sistema de riesgos del trabajo de Argentina (Ley 24.557). Cada ART puede tener su propio circuito: ante una duda, consulte a su ART o a nuestra recepción.",
      items: [
        {
          title: "Pedir atención",
          text: "Ante una emergencia, llame al 107. Si la lesión permite trasladarse, solicite atención médica lo antes posible.",
        },
        {
          title: "Avisar al empleador",
          text: "Informe el accidente a su empleador. La empresa debe hacer la denuncia ante la ART, que asigna un número de siniestro.",
        },
        {
          title: "Derivación de la ART",
          text: "La ART indica a qué prestador concurrir. Si lo deriva a la Policlínica, venga con su DNI y el número de siniestro.",
        },
        {
          title: "Atención en PPG",
          text: "Realizamos la atención ambulatoria que corresponda: consulta, estudios, curaciones o tratamiento, según la cobertura de la ART.",
        },
        {
          title: "Seguimiento y alta",
          text: "Se programan los controles necesarios hasta el alta médica y el regreso al trabajo.",
        },
        {
          title: "Si no se hizo la denuncia",
          text: "Si el empleador no denuncia el accidente, el propio trabajador puede hacerlo directamente ante la ART.",
        },
      ],
    },
    requirements: {
      eyebrow: "DOCUMENTACIÓN",
      title: "Qué llevar a la consulta",
      intro: "Con estos datos agilizamos la admisión y la comunicación con la ART.",
      items: {
        left: [
          "DNI del trabajador.",
          "Número de siniestro o constancia de la denuncia.",
          "Nombre de la ART.",
        ],
        right: [
          "Datos del empleador: razón social y CUIT.",
          "Orden o constancia de derivación, si la ART la emitió.",
          "Estudios o certificados previos vinculados con el accidente.",
        ],
      },
    },
    faq: [
      {
        question: "¿Puedo atenderme en la Policlínica por un accidente de trabajo?",
        answer: `Sí, cuando la ART lo deriva o la empresa trabaja con la Policlínica. Antes de venir, confirme la derivación con su ART o llámenos al ${MAIN_PHONE.label}. Horario de atención: ${OPENING_HOURS.label.toLowerCase()}.`,
      },
      {
        question: "¿Tengo que pagar la atención?",
        answer:
          "No. Las prestaciones médicas por un accidente de trabajo cubierto están a cargo de la ART, sin costo para el trabajador.",
      },
      {
        question: "¿Qué es un accidente in itinere?",
        answer:
          "Es el que ocurre en el trayecto entre el domicilio y el lugar de trabajo, siempre que el recorrido no se haya interrumpido o alterado por causas ajenas al trabajo. La Ley de Riesgos del Trabajo lo considera accidente de trabajo.",
      },
      {
        question: "¿Qué hago si mi empleador no hace la denuncia?",
        answer:
          "Puede hacer la denuncia usted mismo ante la ART. Si la ART rechaza el siniestro o no está de acuerdo con el alta, puede recurrir a las comisiones médicas de la Superintendencia de Riesgos del Trabajo.",
      },
      {
        question: "¿Atienden emergencias graves o internaciones?",
        answer:
          "No. La atención es ambulatoria y sin internación. Ante una emergencia grave, llame al 107.",
      },
      {
        question: "¿Qué ofrecen a las empresas ante un siniestro?",
        answer:
          "El Programa de Medicina Laboral para Empresas incluye asistencia médica inicial en siniestros, seguimiento de casos e informes para Recursos Humanos. El programa complementa la cobertura de la ART y no la reemplaza.",
      },
    ],
    closing: {
      kind: "contact",
      eyebrow: "CONTACTO",
      title: "Consulte antes de venir",
      text: "Llámenos o escríbanos por WhatsApp para confirmar la derivación y coordinar la atención.",
    },
    service: {
      name: "Atención ambulatoria por accidentes de trabajo y ART",
      serviceType: "Atención médica de accidentes de trabajo",
      audience: "Trabajadores derivados por su ART y empresas",
    },
    updatedAt: "2026-12-10",
  },
};
