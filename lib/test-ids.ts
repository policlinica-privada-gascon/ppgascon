import { PERICIAS_URL } from "@/lib/contact";

/**
 * `data-testid` values for the separate Playwright project.
 * Desktop nav links use `nav-{slug}` and the mobile menu uses `nav-mobile-{slug}`
 * (the desktop bar is hidden below 901px). Service cards use `home-service-{slug}`.
 */
export const testIds = {
  main: "main",
  header: "site-header",
  headerLogo: "header-logo",
  headerNav: "header-nav",
  headerMenuToggle: "header-menu-toggle",
  headerMobileNav: "header-mobile-nav",
  portalDesktop: "nav-portal-empresas",
  portalMobile: "nav-mobile-portal-empresas",
  footer: "site-footer",
  footerLogo: "footer-logo",
  footerPhone: "footer-phone",
  footerPhone2: "footer-phone-2",
  footerWhatsapp: "footer-whatsapp",
  footerLinkedin: "footer-linkedin",
  footerCredit: "footer-credit",
  whatsappFloat: "whatsapp-float",
  homeHero: "home-hero",
  homeSolicitarInformacion: "home-solicitar-informacion",
  homeConocerServicios: "home-conocer-servicios",
  homeServices: "home-services",
  homeProgram: "home-program",
  homeEvaluarPrograma: "home-evaluar-programa",
  homeCoverage: "home-coverage",
  homeContactarnos: "home-contactarnos",
  homeServicePericias: "home-service-pericias",
  serviceHero: "service-hero",
  serviceSolicitarInformacion: "service-solicitar-informacion",
  serviceVerAlcance: "service-ver-alcance",
  serviceAlcance: "service-alcance",
  serviceDetalle: "service-detalle",
  serviceCierre: "service-cierre",
  serviceSolicitarCierre: "service-solicitar-cierre",
  serviceRelacionados: "service-relacionados",
  topicBreadcrumb: "topic-breadcrumb",
  topicHero: "topic-hero",
  topicCta: "topic-cta",
  topicVerProceso: "topic-ver-proceso",
  topicAlcance: "topic-alcance",
  topicProceso: "topic-proceso",
  topicRequisitos: "topic-requisitos",
  topicPreguntas: "topic-preguntas",
  topicCierre: "topic-cierre",
  topicWhatsapp: "topic-whatsapp",
  notFound: "not-found",
  contactHero: "contact-hero",
  contactForm: "contact-form",
  contactSubmit: "contact-submit",
  contactStatus: "contact-status",
  contactDetails: "contact-details",
  contactPhone: "contact-phone",
  contactPhone2: "contact-phone-2",
  contactWhatsapp: "contact-whatsapp",
  contactEmail: "contact-email-link",
  footerEmail: "footer-email",
  footerHours: "footer-hours",
  contactHours: "contact-hours",
} as const;

export function navLinkTestId(href: string, viewport: "desktop" | "mobile") {
  const slug = href.replace(/^\//, "");
  return viewport === "desktop" ? `nav-${slug}` : `nav-mobile-${slug}`;
}

export function portalTestId(viewport: "desktop" | "mobile") {
  return viewport === "desktop" ? testIds.portalDesktop : testIds.portalMobile;
}

/** Teléfonos de un bloque: el primero lleva el identificador base y los siguientes, `-2`, `-3`… */
export function phoneTestId(scope: "footer" | "contact", index: number) {
  const base = scope === "footer" ? testIds.footerPhone : testIds.contactPhone;
  return index === 0 ? base : `${base}-${index + 1}`;
}

export function serviceCardTestId(href: string) {
  if (href === PERICIAS_URL) {
    return testIds.homeServicePericias;
  }

  return `home-service-${href.replace(/^\//, "")}`;
}
