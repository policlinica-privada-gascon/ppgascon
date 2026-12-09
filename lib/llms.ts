/**
 * Texto de `/llms.txt`.
 *
 * Sigue la propuesta de https://llmstxt.org: un resumen en Markdown para que
 * los asistentes de IA entiendan qué es la Policlínica, qué servicios ofrece,
 * dónde atiende y cómo contactarla. Se arma con los mismos datos que muestra
 * el sitio, así no se desactualiza.
 */
import {
  ADDRESS,
  EMAIL,
  LINKEDIN_URL,
  OPENING_HOURS,
  PERICIAS_URL,
  PHONE_2_LABEL,
  PHONE_LABEL,
  PORTAL_URL,
  WHATSAPP_LABEL,
  WHATSAPP_URL,
} from "@/lib/contact";
import { ART_NOTE, programItems, servicePages } from "@/lib/content";
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";

/** Arma el documento completo, con un salto de línea final. */
export function buildLlmsTxt() {
  const services = Object.values(servicePages);

  const serviceSections = services.map((page) =>
    [
      `### ${page.title}`,
      "",
      `${page.description} Más información: ${absoluteUrl(page.path)}`,
      "",
      ...[...page.items.left, ...page.items.right].map((item) => `- ${item}`),
    ].join("\n"),
  );

  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION} Clínica privada en ${ADDRESS.street}, ${ADDRESS.city}, provincia de ${ADDRESS.region}, Argentina.`,
    "",
    "La Policlínica Privada Gascón (PPG) acompaña a Recursos Humanos y Dirección de empresas con medicina laboral, control de ausentismo y asesoría médico-legal. También atiende urgencias médicas ambulatorias, sin internación, y realiza chequeos médicos personales.",
    "",
    "## Servicios",
    "",
    ...serviceSections.flatMap((section) => [section, ""]),
    "### Pericias médicas",
    "",
    `Evaluaciones médico-legales, determinación de incapacidades e informes para empresas, estudios jurídicos y particulares, a cargo del Dr. Alejandro Marino: ${PERICIAS_URL}`,
    "",
    "## Programa de Medicina Laboral para Empresas",
    "",
    "Un abono mensual para resolver de forma continua y organizada las necesidades médico-laborales de la empresa.",
    "",
    ...[...programItems.left, ...programItems.right].map((item) => `- ${item}`),
    "",
    ART_NOTE,
    "",
    "## Contacto",
    "",
    `- Dirección: ${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city}, ${ADDRESS.region}, Argentina`,
    `- Horario: ${OPENING_HOURS.label}`,
    `- Teléfonos: ${PHONE_LABEL} / ${PHONE_2_LABEL}`,
    `- WhatsApp: ${WHATSAPP_LABEL} (${WHATSAPP_URL})`,
    `- Correo: ${EMAIL}`,
    `- Formulario de contacto: ${absoluteUrl("/contacto")}`,
    `- Portal empresas (clientes): ${PORTAL_URL}`,
    `- LinkedIn: ${LINKEDIN_URL}`,
    "- Zona de atención: Mar del Plata y zona de influencia",
    "",
    "## Páginas",
    "",
    `- [Inicio](${SITE_URL}): presentación, servicios, programa para empresas y cobertura`,
    ...services.map(
      (page) => `- [${page.title}](${absoluteUrl(page.path)}): ${page.lede}`,
    ),
    `- [Contacto](${absoluteUrl("/contacto")}): formulario de consulta, teléfono, WhatsApp y correo`,
  ];

  return `${lines.join("\n").trimEnd()}\n`;
}
