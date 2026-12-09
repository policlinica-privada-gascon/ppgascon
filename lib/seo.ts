import type { Metadata } from "next";
import {
  ADDRESS,
  EMAIL,
  LINKEDIN_URL,
  OPENING_HOURS,
  PERICIAS_URL,
  PHONE_2_URL,
  PHONE_URL,
  WHATSAPP_URL,
} from "@/lib/contact";
import { servicePages } from "@/lib/content";

export const SITE_HOST = "ppgascon.com";
export const SITE_URL = `https://${SITE_HOST}`;
export const SITE_NAME = "Policlínica Privada Gascón";
export const SITE_SHORT_NAME = "PPG";
export const SITE_DESCRIPTION =
  "Medicina laboral y asesoría médico-legal para empresas en Mar del Plata. Desde 1978.";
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

export function absoluteUrl(path: string) {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path}`;
}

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
}: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
  type?: "WebPage" | "ContactPage";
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
  };
  const graph: Record<string, unknown>[] = [page];

  if (path !== "/") {
    const breadcrumbId = `${url}#breadcrumb`;
    page.breadcrumb = { "@id": breadcrumbId };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: title,
          item: url,
        },
      ],
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

const telephone = PHONE_URL.replace(/^tel:/, "");

const areaServed = [
  { "@type": "City", name: "Mar del Plata" },
  { "@type": "AdministrativeArea", name: "Partido de General Pueyrredon" },
  { "@type": "State", name: "Provincia de Buenos Aires" },
];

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
      telephone,
      email: EMAIL,
      foundingDate: "1978",
      address: {
        "@type": "PostalAddress",
        streetAddress: ADDRESS.street,
        addressLocality: ADDRESS.city,
        addressRegion: ADDRESS.region,
        postalCode: ADDRESS.postalCode,
        addressCountry: ADDRESS.country,
      },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${SITE_NAME}, ${ADDRESS.street}, ${ADDRESS.city}`,
      )}`,
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: OPENING_HOURS.days,
        opens: OPENING_HOURS.opens,
        closes: OPENING_HOURS.closes,
      },
      areaServed,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone,
          email: EMAIL,
          areaServed: "AR",
          availableLanguage: "es",
        },
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: PHONE_2_URL.replace(/^tel:/, ""),
          areaServed: "AR",
          availableLanguage: "es",
        },
        {
          "@type": "ContactPoint",
          contactType: "WhatsApp",
          url: WHATSAPP_URL,
          availableLanguage: "es",
        },
      ],
      knowsAbout: [
        "Medicina laboral",
        "Medicina legal",
        "Exámenes preocupacionales",
        "Control de ausentismo",
        "Accidentes de trabajo y ART",
        "Urgencia médica ambulatoria",
        "Chequeos médicos",
        "Pericias médicas",
      ],
      sameAs: [LINKEDIN_URL],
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
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Pericias médicas",
            description:
              "Evaluaciones médico-legales, determinación de incapacidades e informes para empresas, estudios jurídicos y particulares.",
            url: PERICIAS_URL,
            // Mismo identificador que declara dralejandromarino.com para el médico.
            provider: { "@id": `${PERICIAS_URL.replace(/\/$/, "")}/#medico` },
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
  path: "/",
  absolute: true,
} as const;

export const contactSeo = {
  title: "Contacto",
  description:
    "Escriba a la Policlínica Privada Gascón: formulario de consulta, teléfono, WhatsApp y correo. Gascón 1622, Mar del Plata.",
  path: "/contacto",
} as const;
