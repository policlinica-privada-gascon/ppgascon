import { render } from "@testing-library/react";
import { JsonLd } from "@/components/json-ld";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import {
  EMAIL,
  GOOGLE_MAPS_URL,
  LINKEDIN_URL,
  PERICIAS_URL,
  PHONE_2_LABEL,
  PHONE_LABEL,
  PHONE_URL,
} from "@/lib/contact";
import { buildLlmsTxt } from "@/lib/llms";
import { servicePages } from "@/lib/content";
import { absoluteUrl, clinicJsonLd, rootMetadata, SITE_URL } from "@/lib/seo";

describe("seo", () => {
  it("arma URLs absolutas sin barra final en el inicio", () => {
    expect(absoluteUrl("/")).toBe(SITE_URL);
    expect(absoluteUrl("/medicina-laboral")).toBe(`${SITE_URL}/medicina-laboral`);
  });

  it("fija el dominio canónico del sitio", () => {
    expect(rootMetadata.metadataBase?.toString()).toBe(`${SITE_URL}/`);
    expect(rootMetadata.robots).toMatchObject({ index: true, follow: true });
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
        postalCode: "B7600FMH",
        addressCountry: "AR",
      },
    });
    const offers =
      clinic && "makesOffer" in clinic ? clinic.makesOffer : undefined;
    expect(offers).toEqual([
      ...Object.values(servicePages).map((page) =>
        expect.objectContaining({
          itemOffered: expect.objectContaining({
            name: page.title,
            url: absoluteUrl(page.path),
          }),
        }),
      ),
      expect.objectContaining({
        itemOffered: expect.objectContaining({
          name: "Pericias médicas",
          url: PERICIAS_URL,
        }),
      }),
    ]);
    expect(clinic).toMatchObject({
      email: EMAIL,
      logo: `${SITE_URL}/icon.png`,
      hasMap: GOOGLE_MAPS_URL,
      sameAs: [LINKEDIN_URL, GOOGLE_MAPS_URL],
      openingHoursSpecification: {
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "14:00",
      },
    });
  });

  it("publica sitemap y robots con el dominio canónico", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      SITE_URL,
      ...Object.values(servicePages).map((page) => absoluteUrl(page.path)),
      `${SITE_URL}/contacto`,
    ]);
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: `${SITE_URL}/sitemap.xml`,
      host: SITE_URL,
    });
  });

  it("resume el sitio en llms.txt con servicios y contacto", () => {
    const text = buildLlmsTxt();

    expect(text.split("\n")[0]).toBe("# Policlínica Privada Gascón");
    for (const page of Object.values(servicePages)) {
      expect(text).toContain(`### ${page.title}`);
      expect(text).toContain(absoluteUrl(page.path));
    }
    expect(text).toContain(EMAIL);
    expect(text).toContain(PHONE_LABEL);
    expect(text).toContain(PHONE_2_LABEL);
    expect(text).toContain("Lunes a viernes de 8:30 a 14 h");
    expect(text).toContain(`${SITE_URL}/contacto`);
    expect(text.endsWith("\n")).toBe(true);
  });

  it("escapa los menores en el JSON-LD", () => {
    render(<JsonLd data={{ name: "<clinica>" }} />);
    const raw = document.querySelector('script[type="application/ld+json"]')?.textContent ?? "";
    expect(raw).not.toContain("<");
    expect(JSON.parse(raw)).toEqual({ name: "<clinica>" });
  });
});
