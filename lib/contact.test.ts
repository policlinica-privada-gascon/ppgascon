import {
  ADDRESS,
  EMAIL,
  LINKEDIN_URL,
  MAIN_PHONE,
  PERICIAS_URL,
  PHONES,
  PORTAL_URL,
  WHATSAPP,
} from "@/lib/contact";
import { navLinks } from "@/lib/pages";

describe("contacto", () => {
  it("expone teléfonos, WhatsApp, portal y redes", () => {
    expect(PHONES).toEqual([
      { number: "+542234511812", label: "0223 451 1812", url: "tel:+542234511812" },
      { number: "+542234519951", label: "0223 451 9951", url: "tel:+542234519951" },
    ]);
    expect(MAIN_PHONE).toBe(PHONES[0]);
    expect(WHATSAPP.url).toBe("https://wa.me/5492236028090");
    expect(WHATSAPP.label).toBe("+54 9 223 602-8090");
    expect(PORTAL_URL).toBe("https://enterprise.ppgascon.com:8001/login");
    expect(LINKEDIN_URL).toBe("https://www.linkedin.com/company/10782538/");
    expect(PERICIAS_URL).toBe("https://dralejandromarino.com/");
  });

  it("arma el WhatsApp del inicio con un mensaje sobre medicina laboral", () => {
    const url = new URL(WHATSAPP.infoUrl);

    expect(url.origin + url.pathname).toBe(WHATSAPP.url);
    expect(url.searchParams.get("text")).toEqual(expect.stringContaining("medicina laboral"));
  });

  it("lista las tres secciones de servicio y el contacto", () => {
    expect(navLinks).toEqual([
      { href: "/medicina-laboral", label: "Medicina laboral" },
      { href: "/urgencia-medica-ambulatoria", label: "Urgencia médica ambulatoria" },
      { href: "/examenes", label: "Exámenes" },
      { href: "/contacto", label: "Contacto" },
    ]);
  });

  it("publica el correo y la dirección de la clínica", () => {
    expect(EMAIL).toEqual({ address: "info@ppgascon.com", url: "mailto:info@ppgascon.com" });
    expect(ADDRESS).toEqual({
      street: "Gascón 1622",
      city: "Mar del Plata",
      region: "Buenos Aires",
      postalCode: "B7600FMH",
      country: "AR",
    });
  });
});
