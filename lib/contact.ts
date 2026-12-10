/**
 * Datos de contacto y enlaces externos de la Policlínica.
 *
 * Cada canal guarda el número una sola vez y de ahí salen el enlace y el
 * valor para los datos estructurados, así no hay pares que mantener a mano.
 */

/** Teléfono con su número en formato E.164, la forma visible y el enlace `tel:`. */
export type Phone = {
  number: string;
  label: string;
  url: string;
};

function phone(number: string, label: string): Phone {
  return { number, label, url: `tel:${number}` };
}

/** Líneas fijas. La primera es la principal: la usan el correo y el JSON-LD de la clínica. */
export const PHONES = [
  phone("+542234511812", "0223 451 1812"),
  phone("+542234519951", "0223 451 9951"),
] as const;

export const MAIN_PHONE = PHONES[0];

const whatsappUrl = "https://wa.me/5492236028090";

/** WhatsApp. `infoUrl` abre el chat con un mensaje inicial sobre medicina laboral. */
export const WHATSAPP = {
  label: "+54 9 223 602-8090",
  url: whatsappUrl,
  infoUrl: `${whatsappUrl}?text=${encodeURIComponent(
    "Hola, quisiera recibir información sobre los servicios de medicina laboral para empresas de PPG.",
  )}`,
} as const;

const emailAddress = "info@ppgascon.com";

export const EMAIL = {
  address: emailAddress,
  url: `mailto:${emailAddress}`,
} as const;

/** Horario de atención. `label` se muestra; el resto arma los datos estructurados. */
export const OPENING_HOURS = {
  label: "Lunes a viernes de 8:30 a 14 h",
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  opens: "08:30",
  closes: "14:00",
} as const;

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
