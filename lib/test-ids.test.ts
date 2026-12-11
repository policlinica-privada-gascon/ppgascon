import { navLinks } from "@/lib/pages";
import { serviceCards } from "@/lib/content";
import { navLinkTestId, serviceCardTestId, testIds } from "@/lib/test-ids";

describe("etiquetas de prueba", () => {
  it("publica los identificadores estables del sitio", () => {
    expect(testIds).toEqual({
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
    });
  });

  it("deriva la navegación y las fichas desde la ruta, sin repetir identificadores", () => {
    expect(navLinks.map((link) => navLinkTestId(link.href, "desktop"))).toEqual([
      "nav-medicina-laboral",
      "nav-urgencia-medica-ambulatoria",
      "nav-examenes",
      "nav-contacto",
    ]);
    expect(navLinks.map((link) => navLinkTestId(link.href, "mobile"))).toEqual([
      "nav-mobile-medicina-laboral",
      "nav-mobile-urgencia-medica-ambulatoria",
      "nav-mobile-examenes",
      "nav-mobile-contacto",
    ]);
    expect(serviceCards.map((card) => serviceCardTestId(card.href))).toEqual([
      "home-service-medicina-laboral",
      "home-service-examenes-preocupacionales",
      "home-service-accidentes-de-trabajo-art",
      "home-service-urgencia-medica-ambulatoria",
      "home-service-examenes",
      "home-service-pericias",
    ]);

    const published = [
      ...Object.values(testIds),
      ...navLinks.flatMap((link) => [
        navLinkTestId(link.href, "desktop"),
        navLinkTestId(link.href, "mobile"),
      ]),
      ...serviceCards
        .filter((card) => !card.external)
        .map((card) => serviceCardTestId(card.href)),
    ];

    expect(new Set(published).size).toBe(published.length);
  });
});
