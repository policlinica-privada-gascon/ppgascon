import { render, screen } from "@testing-library/react";
import RootLayout from "@/app/layout";
import { testIds } from "@/lib/test-ids";

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(() => "/"),
}));

jest.mock("@/components/particle-field", () => ({
  ParticleField: () => null,
}));

describe("marco del sitio", () => {
  let errorSpy: jest.SpiedFunction<typeof console.error>;

  beforeEach(() => {
    errorSpy = jest.spyOn(console, "error").mockImplementation((...args: unknown[]) => {
      const text = args.map(String).join(" ");
      if (text.includes("<html>") || text.includes("validateDOMNesting")) {
        return;
      }
      throw new Error(text);
    });
  });

  afterEach(() => {
    errorSpy.mockRestore();
  });

  it("incluye cabecera, contenido, pie y WhatsApp", () => {
    render(
      <RootLayout params={Promise.resolve({})}>
        <p>contenido de prueba</p>
      </RootLayout>,
    );

    expect(screen.getByTestId(testIds.header)).toBeInTheDocument();
    expect(screen.getByTestId(testIds.main)).toHaveTextContent("contenido de prueba");
    expect(screen.getByTestId(testIds.footer)).toBeInTheDocument();
    expect(screen.getByTestId(testIds.whatsappFloat)).toBeInTheDocument();
  });

  it("describe la clínica y el sitio en JSON-LD", () => {
    const { container } = render(
      <RootLayout params={Promise.resolve({})}>
        <p>contenido de prueba</p>
      </RootLayout>,
    );

    const data = JSON.parse(
      container.querySelector('script[type="application/ld+json"]')?.textContent ?? "",
    );
    expect(data["@graph"]).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          "@type": "MedicalClinic",
          name: "Policlínica Privada Gascón",
          telephone: "+542234511812",
          address: expect.objectContaining({
            streetAddress: "Gascón 1622",
            addressLocality: "Mar del Plata",
          }),
        }),
        expect.objectContaining({
          "@type": "WebSite",
          url: "https://ppgascon.com",
        }),
      ]),
    );
  });
});
