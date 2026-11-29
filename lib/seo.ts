import type { Metadata } from "next";
import { LINKEDIN_URL, PHONE_URL } from "@/lib/contact";
import { servicePages } from "@/lib/content";

export const SITE_URL = "https://ppgascon.com";
export const SITE_NAME = "Policlínica Privada Gascón";
export const SITE_DESCRIPTION =
  "Medicina laboral y asesoría médico-legal para empresas en Mar del Plata. Desde 1978.";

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
}: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
}) {
  const url = absoluteUrl(path);
  const name = absolute ? title : `${title} · ${SITE_NAME}`;
  const page: Record<string, unknown> = {
    "@type": "WebPage",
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

export const clinicJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalClinic",
      "@id": CLINIC_ID,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      image: `${SITE_URL}/fotos/detalle-laboral.jpg`,
      telephone: PHONE_URL.replace(/^tel:/, ""),
      foundingDate: "1978",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Gascón 1622",
        addressLocality: "Mar del Plata",
        addressRegion: "Buenos Aires",
        postalCode: "7600",
        addressCountry: "AR",
      },
      areaServed: "Mar del Plata y zona de influencia",
      knowsAbout: [
        "Medicina laboral",
        "Medicina legal",
        "Urgencia médica ambulatoria",
        "Chequeos médicos",
      ],
      sameAs: [LINKEDIN_URL],
      makesOffer: Object.values(servicePages).map((page) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: page.title,
          description: page.description,
          url: absoluteUrl(page.path),
        },
      })),
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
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
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  path: "/",
  absolute: true,
} as const;
