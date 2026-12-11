import type { Metadata } from "next";
import {
  ADDRESS,
  EMAIL,
  GOOGLE_MAPS_URL,
  LINKEDIN_URL,
  MAIN_PHONE,
  OPENING_HOURS,
  PHONES,
  WHATSAPP,
} from "@/lib/contact";
import { pericias, servicePages } from "@/lib/content";
import { routes } from "@/lib/routes";
import { topicPages, type TopicPageContent } from "@/lib/topic-pages";
import {
  absoluteUrl,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_URL,
} from "@/lib/site";

export const HOME_TITLE = `${SITE_NAME} | Medicina laboral en Mar del Plata`;
export const HOME_DESCRIPTION =
  "Medicina laboral, exámenes preocupacionales, control de ausentismo, urgencia médica ambulatoria y chequeos en Mar del Plata. Asesoría médico-legal para empresas desde 1978.";

const CLINIC_ID = `${SITE_URL}/#clinic`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const SOCIAL_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Policlínica Privada Gascón, medicina laboral en Mar del Plata",
} as const;

export function pageMetadata({
  title,
  description,
  path,
  absolute = false,
}: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
}): Metadata {
  const socialTitle = absolute ? title : `${title} · ${SITE_NAME}`;
  const documentTitle = absolute ? { absolute: title } : title;

  return {
    title: documentTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: { absolute: socialTitle },
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "es_AR",
      type: "website",
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: { absolute: socialTitle },
      description,
      images: [SOCIAL_IMAGE],
    },
  };
}

export function webPageJsonLd({
  title,
  description,
  path,
  absolute = false,
  type = "WebPage",
  parents = [],
  dateModified,
}: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
  type?: "WebPage" | "ContactPage" | "MedicalWebPage";
  /** Páginas intermedias de la miga de pan, entre el inicio y esta. */
  parents?: { path: string; title: string }[];
  /** Última revisión del contenido (AAAA-MM-DD). */
  dateModified?: string;
}) {
  const url = absoluteUrl(path);
  const name = absolute ? title : `${title} · ${SITE_NAME}`;
  const page: Record<string, unknown> = {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "es-AR",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": CLINIC_ID },
    ...(dateModified ? { dateModified, lastReviewed: dateModified } : {}),
  };
  const graph: Record<string, unknown>[] = [page];

  if (path !== routes.home) {
    const breadcrumbId = `${url}#breadcrumb`;
    const trail = [
      { name: "Inicio", item: SITE_URL },
      ...parents.map((parent) => ({ name: parent.title, item: absoluteUrl(parent.path) })),
      { name: title, item: url },
    ];
    page.breadcrumb = { "@id": breadcrumbId };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: trail.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        ...crumb,
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

const areaServed = [
  { "@type": "City", name: "Mar del Plata" },
  { "@type": "AdministrativeArea", name: "Partido de General Pueyrredon" },
  { "@type": "State", name: "Provincia de Buenos Aires" },
];

/** Identificador del servicio que describe una página temática. */
function topicServiceId(page: TopicPageContent) {
  return `${absoluteUrl(page.path)}#service`;
}

/** El servicio de una página temática, tal como lo ofrece la clínica. */
function topicService(page: TopicPageContent) {
  return {
    "@type": "Service",
    "@id": topicServiceId(page),
    name: page.service.name,
    serviceType: page.service.serviceType,
    description: page.description,
    url: absoluteUrl(page.path),
    provider: { "@id": CLINIC_ID },
    areaServed,
  };
}

/**
 * Datos estructurados de una página temática.
 *
 * Suma a la página y su miga de pan el servicio, con su público y el canal
 * para pedirlo, y las preguntas frecuentes que la página muestra.
 */
export function topicPageJsonLd(page: TopicPageContent) {
  const url = absoluteUrl(page.path);
  const base = webPageJsonLd({
    title: page.metadataTitle,
    description: page.description,
    path: page.path,
    type: "MedicalWebPage",
    parents: [page.parent],
    dateModified: page.updatedAt,
  });
  const [webPage, ...rest] = base["@graph"];

  return {
    "@context": base["@context"],
    "@graph": [
      { ...webPage, mainEntity: { "@id": topicServiceId(page) } },
      ...rest,
      {
        ...topicService(page),
        audience: { "@type": "Audience", audienceType: page.service.audience },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: url,
          servicePhone: {
            "@type": "ContactPoint",
            telephone: MAIN_PHONE.number,
            contactType: "customer service",
            availableLanguage: "es",
          },
          serviceLocation: { "@id": CLINIC_ID },
        },
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: OPENING_HOURS.days,
          opens: OPENING_HOURS.opens,
          closes: OPENING_HOURS.closes,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        inLanguage: "es-AR",
        isPartOf: { "@id": `${url}#webpage` },
        mainEntity: page.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}

export const clinicJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalClinic",
      "@id": CLINIC_ID,
      name: SITE_NAME,
      alternateName: SITE_SHORT_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      image: `${SITE_URL}/fotos/detalle-laboral.jpg`,
      logo: `${SITE_URL}/icon.png`,
      telephone: MAIN_PHONE.number,
      email: EMAIL.address,
      foundingDate: "1978",
      address: {
        "@type": "PostalAddress",
        streetAddress: ADDRESS.street,
        addressLocality: ADDRESS.city,
        addressRegion: ADDRESS.region,
        postalCode: ADDRESS.postalCode,
        addressCountry: ADDRESS.country,
      },
      hasMap: GOOGLE_MAPS_URL,
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: OPENING_HOURS.days,
        opens: OPENING_HOURS.opens,
        closes: OPENING_HOURS.closes,
      },
      areaServed,
      contactPoint: [
        // El correo se publica junto a la línea principal.
        ...PHONES.map((phone) => ({
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: phone.number,
          ...(phone === MAIN_PHONE ? { email: EMAIL.address } : {}),
          areaServed: "AR",
          availableLanguage: "es",
        })),
        {
          "@type": "ContactPoint",
          contactType: "WhatsApp",
          url: WHATSAPP.url,
          availableLanguage: "es",
        },
      ],
      knowsAbout: [
        "Medicina laboral",
        "Medicina legal",
        "Exámenes preocupacionales",
        "Control de ausentismo",
        "Accidentes de trabajo y ART",
        "Accidentes in itinere",
        "Ley de Riesgos del Trabajo",
        "Urgencia médica ambulatoria",
        "Chequeos médicos",
        "Pericias médicas",
      ],
      sameAs: [LINKEDIN_URL, GOOGLE_MAPS_URL],
      makesOffer: [
        ...Object.values(servicePages).map((page) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: page.title,
            description: page.description,
            url: absoluteUrl(page.path),
            provider: { "@id": CLINIC_ID },
            areaServed,
          },
        })),
        ...Object.values(topicPages).map((page) => ({
          "@type": "Offer",
          itemOffered: topicService(page),
        })),
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: pericias.title,
            description: pericias.description,
            url: pericias.url,
            // Mismo identificador que declara dralejandromarino.com para el médico.
            provider: { "@id": `${pericias.url.replace(/\/$/, "")}/#medico` },
          },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: SITE_SHORT_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "es-AR",
      publisher: { "@id": CLINIC_ID },
    },
  ],
};

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "health",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: {
      default: SITE_NAME,
      template: `%s · ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: {
      default: SITE_NAME,
      template: `%s · ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
  },
};

export const homeSeo = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: routes.home,
  absolute: true,
} as const;

export const contactSeo = {
  title: "Contacto",
  description:
    "Escriba a la Policlínica Privada Gascón: formulario de consulta, teléfono, WhatsApp y correo. Gascón 1622, Mar del Plata.",
  path: routes.contacto,
} as const;
