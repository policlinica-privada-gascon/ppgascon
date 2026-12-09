export const WHATSAPP_URL = "https://wa.me/5492236028090";

export const WHATSAPP_INFO_URL = `${WHATSAPP_URL}?text=${encodeURIComponent(
  "Hola, quisiera recibir información sobre los servicios de medicina laboral para empresas de PPG.",
)}`;

export const PHONE_URL = "tel:+542234511812";
export const PHONE_LABEL = "0223 451 1812";
export const PHONE_2_URL = "tel:+542234519951";
export const PHONE_2_LABEL = "0223 451 9951";
export const WHATSAPP_LABEL = "+54 9 223 602-8090";
export const EMAIL = "info@ppgascon.com";
/** Horario de atención. `label` se muestra; el resto arma los datos estructurados. */
export const OPENING_HOURS = {
  label: "Lunes a viernes de 8:30 a 14 h",
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  opens: "08:30",
  closes: "14:00",
} as const;
export const EMAIL_URL = `mailto:${EMAIL}`;
export const ADDRESS = {
  street: "Gascón 1622",
  city: "Mar del Plata",
  region: "Buenos Aires",
  postalCode: "B7600FMH",
  country: "AR",
} as const;
export const PORTAL_URL = "https://enterprise.ppgascon.com:8001/login";
export const LINKEDIN_URL = "https://www.linkedin.com/company/10782538/";
/** Ficha de Google Maps (Perfil de Empresa), por su CID: no depende del zoom ni del idioma. */
export const GOOGLE_MAPS_URL = "https://maps.google.com/?cid=1448282233753037519";
export const PERICIAS_URL = "https://dralejandromarino.com/";

export const navLinks = [
  { href: "/medicina-laboral", label: "Medicina laboral" },
  { href: "/urgencia-medica-ambulatoria", label: "Urgencia médica ambulatoria" },
  { href: "/examenes", label: "Exámenes" },
  { href: "/contacto", label: "Contacto" },
] as const;
