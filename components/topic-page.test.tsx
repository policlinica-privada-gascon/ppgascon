import { render, screen, within } from "@testing-library/react";
import AccidentesDeTrabajoArtPage, {
  metadata as artMetadata,
} from "@/app/accidentes-de-trabajo-art/page";
import ExamenesPreocupacionalesPage, {
  metadata as preocupacionalesMetadata,
} from "@/app/examenes-preocupacionales/page";
import { MAIN_PHONE, WHATSAPP } from "@/lib/contact";
import { SITE_NAME } from "@/lib/site";
import { testIds } from "@/lib/test-ids";
import { topicPages } from "@/lib/topic-pages";

jest.mock("@/app/contacto/actions", () => ({ sendConsultation: jest.fn() }));

const pages = [
  {
    path: "/examenes-preocupacionales",
    Page: ExamenesPreocupacionalesPage,
    metadata: preocupacionalesMetadata,
    content: topicPages.preocupacionales,
  },
  {
    path: "/accidentes-de-trabajo-art",
    Page: AccidentesDeTrabajoArtPage,
    metadata: artMetadata,
    content: topicPages.art,
  },
];

function jsonLdGraph() {
  const raw = document.querySelector('script[type="application/ld+json"]')?.textContent ?? "";
  return JSON.parse(raw)["@graph"] as Record<string, unknown>[];
}

describe("páginas temáticas", () => {
  it.each(pages)("$path publica metadatos indexables con su canónica", ({ path, metadata, content }) => {
    expect(metadata).toMatchObject({
      title: content.metadataTitle,
      description: content.description,
      alternates: { canonical: path },
      openGraph: { url: path, title: { absolute: `${content.metadataTitle} · ${SITE_NAME}` } },
    });
  });

  it.each(pages)("$path muestra el circuito, los requisitos y las preguntas", ({ Page, content }) => {
    render(<Page />);

    expect(
      within(screen.getByTestId(testIds.topicHero)).getByRole("heading", {
        level: 1,
        name: content.title,
      }),
    ).toBeInTheDocument();

    const breadcrumb = screen.getByTestId(testIds.topicBreadcrumb);
    expect(within(breadcrumb).getByRole("link", { name: "Inicio" })).toHaveAttribute("href", "/");
    expect(within(breadcrumb).getByRole("link", { name: "Medicina laboral" })).toHaveAttribute(
      "href",
      "/medicina-laboral",
    );

    expect(screen.getByTestId(testIds.topicCta)).toHaveAttribute("href", content.cta.href);
    expect(screen.getByTestId(testIds.topicVerProceso)).toHaveAttribute("href", "#proceso");
    expect(screen.getByTestId(testIds.topicProceso)).toHaveAttribute("id", "proceso");

    const steps = within(screen.getByTestId(testIds.topicProceso)).getAllByRole("listitem");
    expect(steps).toHaveLength(content.steps.items.length);
    for (const item of content.requirements.items.left) {
      expect(within(screen.getByTestId(testIds.topicRequisitos)).getByText(item)).toBeInTheDocument();
    }
    for (const item of content.faq) {
      expect(
        within(screen.getByTestId(testIds.topicPreguntas)).getByRole("heading", {
          name: item.question,
        }),
      ).toBeInTheDocument();
      expect(screen.getByText(item.answer)).toBeInTheDocument();
    }

    expect(document.body).not.toHaveTextContent("Última actualización");
    expect(document.body).not.toHaveTextContent("Contenido revisado por");

    const graph = jsonLdGraph();
    const url = `https://ppgascon.com${content.path}`;
    expect(graph).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          "@type": "MedicalWebPage",
          url,
          dateModified: content.updatedAt,
          mainEntity: { "@id": `${url}#service` },
        }),
        expect.objectContaining({
          "@type": "Service",
          "@id": `${url}#service`,
          name: content.service.name,
          provider: { "@id": "https://ppgascon.com/#clinic" },
        }),
      ]),
    );

    const breadcrumbList = graph.find((node) => node["@type"] === "BreadcrumbList");
    expect(breadcrumbList?.itemListElement).toEqual([
      expect.objectContaining({ position: 1, name: "Inicio", item: "https://ppgascon.com" }),
      expect.objectContaining({
        position: 2,
        name: "Medicina laboral",
        item: "https://ppgascon.com/medicina-laboral",
      }),
      expect.objectContaining({ position: 3, name: content.metadataTitle, item: url }),
    ]);

    const faq = graph.find((node) => node["@type"] === "FAQPage");
    expect(faq?.mainEntity).toEqual(
      content.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    );
  });

  it("preocupacionales cierra con el formulario de cotización ya elegido", () => {
    render(<ExamenesPreocupacionalesPage />);

    expect(screen.getByTestId(testIds.topicCta)).toHaveTextContent(
      "Cotizar exámenes preocupacionales",
    );
    const closing = screen.getByTestId(testIds.topicCierre);
    expect(closing).toHaveAttribute("id", "cotizar");

    const form = within(closing).getByTestId(testIds.contactForm);
    expect(within(form).getByLabelText(/Tipo de consulta/)).toHaveValue("preocupacionales");
    expect(within(form).getByLabelText(/Empresa/)).toBeRequired();
    expect(within(form).getByLabelText("Puesto a cubrir")).toBeRequired();
    expect(within(form).getByLabelText("Cantidad de postulantes")).toHaveAttribute("type", "number");
    expect(within(form).getByLabelText(/Fecha estimada de ingreso/)).toHaveAttribute("type", "date");
    expect(within(form).getByTestId(testIds.contactSubmit)).toHaveTextContent(
      "Solicitar cotización",
    );
    expect(screen.getByTestId(testIds.topicWhatsapp)).toHaveAttribute("href", WHATSAPP.url);
  });

  it("ART llama a la recepción y cierra con los canales de contacto", () => {
    render(<AccidentesDeTrabajoArtPage />);

    expect(screen.getByTestId(testIds.topicCta)).toHaveAttribute("href", MAIN_PHONE.url);
    const closing = screen.getByTestId(testIds.topicCierre);
    expect(closing).toHaveAttribute("id", "contacto");
    expect(within(closing).queryByTestId(testIds.contactForm)).not.toBeInTheDocument();
    expect(closing).toHaveTextContent("Lunes a viernes de 8:30 a 14 h");
    expect(closing).toHaveTextContent("Gascón 1622");
    expect(closing).toHaveTextContent("107");
  });
});
