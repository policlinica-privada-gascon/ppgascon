import {
  ADDRESS,
  EMAIL,
  EMAIL_URL,
  LINKEDIN_URL,
  PERICIAS_URL,
  PHONE_2_LABEL,
  PHONE_2_URL,
  PHONE_LABEL,
  PHONE_URL,
  PORTAL_URL,
  WHATSAPP_INFO_URL,
  WHATSAPP_LABEL,
  WHATSAPP_URL,
  navLinks,
} from "@/lib/contact";

describe("contacto", () => {
  it("expone teléfono, WhatsApp, portal y redes", () => {
    expect(PHONE_URL).toBe("tel:+542234511812");
    expect(PHONE_LABEL).toBe("0223 451 1812");
    expect(PHONE_2_URL).toBe("tel:+542234519951");
    expect(PHONE_2_LABEL).toBe("0223 451 9951");
    expect(WHATSAPP_URL).toBe("https://wa.me/5492236028090");
    expect(WHATSAPP_LABEL).toBe("+54 9 223 602-8090");
    expect(PORTAL_URL).toBe("https://enterprise.ppgascon.com:8001/login");
    expect(LINKEDIN_URL).toBe("https://www.linkedin.com/company/10782538/");
    expect(PERICIAS_URL).toBe("https://dralejandromarino.com/");
  });

  it("arma el WhatsApp del inicio con un mensaje sobre medicina laboral", () => {
    const url = new URL(WHATSAPP_INFO_URL);

    expect(url.origin + url.pathname).toBe(WHATSAPP_URL);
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
    expect(EMAIL).toBe("info@ppgascon.com");
    expect(EMAIL_URL).toBe("mailto:info@ppgascon.com");
    expect(ADDRESS).toEqual({
      street: "Gascón 1622",
      city: "Mar del Plata",
      region: "Buenos Aires",
      postalCode: "B7600FMH",
      country: "AR",
    });
  });
});
