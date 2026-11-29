import { render } from "@testing-library/react";
import { JsonLd } from "@/components/json-ld";
import { PHONE_URL } from "@/lib/contact";
import { servicePages } from "@/lib/content";
import { absoluteUrl, clinicJsonLd, rootMetadata, SITE_URL } from "@/lib/seo";

describe("seo", () => {
  it("arma URLs absolutas sin barra final en el inicio", () => {
    expect(absoluteUrl("/")).toBe(SITE_URL);
    expect(absoluteUrl("/medicina-laboral")).toBe(`${SITE_URL}/medicina-laboral`);
  });

  it("fija el dominio canónico del sitio", () => {
    expect(rootMetadata.metadataBase?.toString()).toBe(`${SITE_URL}/`);
    expect(rootMetadata.title).toEqual({
      default: "Policlínica Privada Gascón",
      template: "%s · Policlínica Privada Gascón",
    });
  });

  it("describe la clínica con los servicios del sitio", () => {
    const clinic = clinicJsonLd["@graph"].find((node) => node["@type"] === "MedicalClinic");
    expect(clinic).toMatchObject({
      name: "Policlínica Privada Gascón",
      url: SITE_URL,
      telephone: PHONE_URL.replace(/^tel:/, ""),
      address: {
        streetAddress: "Gascón 1622",
        addressLocality: "Mar del Plata",
        postalCode: "7600",
        addressCountry: "AR",
      },
    });
    const offers =
      clinic && "makesOffer" in clinic ? clinic.makesOffer : undefined;
    expect(offers).toEqual(
      Object.values(servicePages).map((page) =>
        expect.objectContaining({
          itemOffered: expect.objectContaining({
            name: page.title,
            url: absoluteUrl(page.path),
          }),
        }),
      ),
    );
  });

  it("escapa los menores en el JSON-LD", () => {
    render(<JsonLd data={{ name: "<clinica>" }} />);
    const raw = document.querySelector('script[type="application/ld+json"]')?.textContent ?? "";
    expect(raw).not.toContain("<");
    expect(JSON.parse(raw)).toEqual({ name: "<clinica>" });
  });
});
