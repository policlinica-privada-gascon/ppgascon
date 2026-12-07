import { render, screen } from "@testing-library/react";
import HomePage, { metadata as homeMetadata } from "@/app/page";
import { WHATSAPP_INFO_URL, WHATSAPP_URL } from "@/lib/contact";
import { serviceCards } from "@/lib/content";
import { serviceCardTestId, testIds } from "@/lib/test-ids";

describe("inicio", () => {
  it("expone consulta, servicios, programa y cobertura", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Medicina laboral y asesoría médico-legal para empresas",
      }),
    ).toBeInTheDocument();

    const info = screen.getByTestId(testIds.homeSolicitarInformacion);
    expect(info).toHaveAttribute("href", WHATSAPP_INFO_URL);
    expect(info).toHaveAttribute("target", "_blank");

    const servicesLink = screen.getByTestId(testIds.homeConocerServicios);
    expect(servicesLink).toHaveAttribute("href", "#servicios");
    expect(servicesLink).not.toHaveAttribute("target");
    expect(screen.getByTestId(testIds.homeServices)).toHaveAttribute("id", "servicios");

    for (const card of serviceCards) {
      const link = screen.getByTestId(serviceCardTestId(card.href));
      expect(link).toHaveAttribute("href", card.href);
      expect(link).toHaveTextContent("Más información");
      if (card.external) {
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
      } else {
        expect(link).not.toHaveAttribute("target");
      }
    }

    const program = screen.getByTestId(testIds.homeEvaluarPrograma);
    expect(program).toHaveAttribute("href", WHATSAPP_URL);
    expect(program).toHaveAttribute("target", "_blank");
    expect(program).toHaveClass("btn-mint");
    expect(screen.getByTestId(testIds.homeProgram)).toHaveTextContent(
      "Programa de Medicina Laboral para Empresas",
    );

    const contact = screen.getByTestId(testIds.homeContactarnos);
    expect(contact).toHaveAttribute("href", "/contacto");
    expect(contact).not.toHaveAttribute("target");
    expect(screen.getByTestId(testIds.homeCoverage)).toHaveTextContent(
      "Mar del Plata y zona de influencia",
    );

    expect(homeMetadata).toMatchObject({
      title: { absolute: "Policlínica Privada Gascón | Medicina laboral en Mar del Plata" },
      alternates: { canonical: "/" },
      openGraph: {
        title: { absolute: "Policlínica Privada Gascón | Medicina laboral en Mar del Plata" },
        url: "/",
        siteName: "Policlínica Privada Gascón",
        locale: "es_AR",
        type: "website",
      },
    });

    const data = JSON.parse(
      document.querySelector('script[type="application/ld+json"]')?.textContent ?? "",
    );
    expect(data["@graph"]).toEqual([
      expect.objectContaining({
        "@type": "WebPage",
        url: "https://ppgascon.com",
        name: "Policlínica Privada Gascón | Medicina laboral en Mar del Plata",
      }),
    ]);
  });
});
