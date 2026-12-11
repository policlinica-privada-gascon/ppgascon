import { render, screen, within } from "@testing-library/react";
import ExamenesPage from "@/app/examenes/page";
import MedicinaLaboralPage from "@/app/medicina-laboral/page";
import UrgenciaPage from "@/app/urgencia-medica-ambulatoria/page";
import { serviceMetadata } from "@/components/service-page";
import { WHATSAPP } from "@/lib/contact";
import { servicePages } from "@/lib/content";
import { SITE_NAME } from "@/lib/site";
import { testIds } from "@/lib/test-ids";

const detailClass = {
  341: "nav:h-[341px]",
  335: "nav:h-[335px]",
  242: "nav:h-[242px]",
} as const;

const routes = [
  {
    path: "/medicina-laboral",
    Page: MedicinaLaboralPage,
    content: servicePages.laboral,
  },
  {
    path: "/urgencia-medica-ambulatoria",
    Page: UrgenciaPage,
    content: servicePages.urgencia,
  },
  {
    path: "/examenes",
    Page: ExamenesPage,
    content: servicePages.examenes,
  },
];

describe("páginas de servicio", () => {
  it("arma el título y la descripción para metadata", () => {
    for (const content of Object.values(servicePages)) {
      expect(serviceMetadata(content)).toEqual({
        title: content.metadataTitle,
        description: content.description,
        alternates: { canonical: content.path },
        openGraph: {
          title: { absolute: `${content.metadataTitle} · ${SITE_NAME}` },
          description: content.description,
          url: content.path,
          siteName: SITE_NAME,
          locale: "es_AR",
          type: "website",
          images: [
            {
              url: "/opengraph-image",
              width: 1200,
              height: 630,
              alt: "Policlínica Privada Gascón, medicina laboral en Mar del Plata",
            },
          ],
        },
        twitter: {
          card: "summary_large_image",
          title: { absolute: `${content.metadataTitle} · ${SITE_NAME}` },
          description: content.description,
          images: [
            {
              url: "/opengraph-image",
              width: 1200,
              height: 630,
              alt: "Policlínica Privada Gascón, medicina laboral en Mar del Plata",
            },
          ],
        },
      });
    }
  });

  it.each(routes)("$path expone consulta y alcance", ({ Page, content }) => {
    render(<Page />);

    expect(
      within(screen.getByTestId(testIds.serviceHero)).getByRole("heading", {
        level: 1,
        name: content.title,
      }),
    ).toBeInTheDocument();

    const info = screen.getByTestId(testIds.serviceSolicitarInformacion);
    expect(info).toHaveAttribute("href", WHATSAPP.url);
    expect(info).toHaveAttribute("target", "_blank");

    const alcance = screen.getByTestId(testIds.serviceVerAlcance);
    expect(alcance).toHaveAttribute("href", "#alcance");
    expect(alcance).not.toHaveAttribute("target");
    expect(screen.getByTestId(testIds.serviceAlcance)).toHaveAttribute("id", "alcance");

    for (const group of content.groups) {
      expect(
        within(screen.getByTestId(testIds.serviceAlcance)).getByRole("heading", {
          name: group.title,
        }),
      ).toBeInTheDocument();
    }

    expect(screen.getByText(content.items.left[0])).toBeInTheDocument();
    expect(screen.getByText(content.items.right[0])).toBeInTheDocument();
    expect(
      screen.getByTestId(testIds.serviceDetalle).querySelector("[data-reveal]")?.className,
    ).toContain(detailClass[content.detail.height]);

    if (content.note) {
      expect(screen.getByText(content.note)).toBeInTheDocument();
    }

    expect(
      within(screen.getByTestId(testIds.serviceCierre)).getByRole("heading", {
        name: content.closing,
      }),
    ).toBeInTheDocument();
    expect(screen.getByTestId(testIds.serviceSolicitarCierre)).toHaveAttribute("href", WHATSAPP.url);

    const data = JSON.parse(
      document.querySelector('script[type="application/ld+json"]')?.textContent ?? "",
    );
    expect(data["@graph"]).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          "@type": "WebPage",
          url: `https://ppgascon.com${content.path}`,
          name: `${content.metadataTitle} · ${SITE_NAME}`,
        }),
        expect.objectContaining({ "@type": "BreadcrumbList" }),
      ]),
    );
  });

  it("enlaza desde medicina laboral las páginas de preocupacionales y ART", () => {
    render(<MedicinaLaboralPage />);

    const related = screen.getByTestId(testIds.serviceRelacionados);
    expect(
      within(related)
        .getAllByRole("link")
        .map((link) => link.getAttribute("href")),
    ).toEqual(["/examenes-preocupacionales", "/accidentes-de-trabajo-art"]);
  });
});
