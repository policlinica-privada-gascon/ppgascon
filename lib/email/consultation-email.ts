/**
 * Cuerpo del correo de una consulta.
 *
 * Arma dos versiones del mismo mensaje: HTML, con la identidad de la
 * Policlínica, y texto plano, para los clientes que no muestran HTML. Los
 * datos de quien consulta pasan por el saneado de `plain-text`.
 */
import { ADDRESS, MAIN_PHONE } from "@/lib/contact";
import {
  consultationTypeLabel,
  type Consultation,
  type PreemploymentQuote,
} from "@/lib/consultation";
import { SITE_HOST, SITE_NAME, SITE_URL } from "@/lib/site";
import { escapeHtml, textToHtml, toPlainText } from "./plain-text";

/** Familias con respaldo. El correo no puede depender de las fuentes del sitio. */
const sans = "'Segoe UI', Helvetica, Arial, sans-serif";

/** Colores del sitio, repetidos porque el correo no lee las variables CSS. */
const colors = {
  background: "#fbfcfa",
  ink: "#17323b",
  inkSoft: "#65777b",
  brand: "#087d6b",
  brandDeep: "#123b3c",
  line: "#dde7e3",
  onDark: "#d6e3df",
} as const;

/**
 * Arma el HTML del correo.
 *
 * Usa tablas y estilos en línea para que se vea igual en los clientes de
 * correo. `markSrc` es la dirección del isotipo; si no viene, el mensaje
 * sale sin imagen. Las filas opcionales se omiten cuando no hay dato.
 * No lleva texto oculto de vista previa: los filtros de correo lo penalizan.
 */
export function buildConsultationHtml(input: Consultation, markSrc?: string) {
  const mailto = `mailto:${encodeURIComponent(toPlainText(input.email).trim())}`;
  const typeLabel = consultationTypeLabel(input.consultationType);

  const mark = markSrc
    ? `<img src="${escapeHtml(markSrc)}" width="44" height="44" alt="PPG" style="display:block;width:44px;height:44px;border:0;border-radius:10px;outline:none;text-decoration:none;">`
    : "";

  const rows = [
    field("Nombre y apellido", textToHtml(input.name)),
    input.company ? field("Empresa", textToHtml(input.company)) : "",
    field(
      "Correo electrónico",
      `<a href="${escapeHtml(mailto)}" style="color:${colors.brand};text-decoration:underline;">${textToHtml(input.email)}</a>`,
    ),
    typeLabel ? field("Tipo de consulta", escapeHtml(typeLabel)) : "",
    ...quoteLines(input.quote).map(([label, value]) => field(label, textToHtml(value))),
    field("Mensaje", textToHtml(input.message)),
  ].join("");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(SITE_NAME)}</title>
</head>
<body style="margin:0;padding:0;background:${colors.background};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${colors.background};">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <!--[if mso]><table role="presentation" width="560" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%;">
          <tr>
            <td bgcolor="${colors.brandDeep}" style="background:${colors.brandDeep};padding:24px 32px;border-radius:15px 15px 0 0;font-family:${sans};">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  ${mark ? `<td style="padding-right:14px;vertical-align:middle;">${mark}</td>` : ""}
                  <td style="vertical-align:middle;">
                    <p style="margin:0;font-size:20px;line-height:1.2;font-weight:700;color:#ffffff;">${escapeHtml(SITE_NAME)}</p>
                    <p style="margin:4px 0 0;font-size:12px;line-height:1.5;color:${colors.onDark};">${escapeHtml(ADDRESS.street)} · ${escapeHtml(ADDRESS.city)} · ${escapeHtml(MAIN_PHONE.label)}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td bgcolor="#ffffff" style="background:#ffffff;padding:28px 32px 8px;border-left:1px solid ${colors.line};border-right:1px solid ${colors.line};font-family:${sans};">
              <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:${colors.brand};">Nueva consulta</p>
              <p style="margin:8px 0 0;font-size:14px;line-height:1.6;color:${colors.inkSoft};">Llegó desde el formulario de contacto del sitio.</p>
            </td>
          </tr>
          <tr>
            <td bgcolor="#ffffff" style="background:#ffffff;padding:4px 32px 32px;border:1px solid ${colors.line};border-top:0;border-radius:0 0 15px 15px;font-family:${sans};">
              ${rows}
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:18px 24px 0;font-family:${sans};font-size:12px;line-height:1.5;color:${colors.inkSoft};">
              Responder este mensaje escribe a quien dejó la consulta.<br>
              <a href="${escapeHtml(SITE_URL)}" style="color:${colors.brand};text-decoration:none;">${escapeHtml(SITE_HOST)}</a>
            </td>
          </tr>
        </table>
        <!--[if mso]></td></tr></table><![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Arma la versión de texto plano.
 *
 * Muestra la etiqueta del tipo, no su valor interno. Las líneas opcionales
 * no aparecen cuando falta el dato.
 */
export function buildConsultationText(input: Consultation) {
  const typeLabel = consultationTypeLabel(input.consultationType);
  const lines = [
    SITE_NAME,
    `${ADDRESS.street} · ${ADDRESS.city} · ${MAIN_PHONE.label}`,
    "",
    "Nueva consulta",
    "",
    `Nombre y apellido: ${toPlainText(input.name).trim()}`,
  ];

  if (input.company) lines.push(`Empresa: ${toPlainText(input.company).trim()}`);
  lines.push(`Correo electrónico: ${toPlainText(input.email).trim()}`);
  if (typeLabel) lines.push(`Tipo de consulta: ${typeLabel}`);
  for (const [label, value] of quoteLines(input.quote)) {
    lines.push(`${label}: ${toPlainText(value).trim()}`);
  }

  lines.push(
    "",
    "Mensaje:",
    toPlainText(input.message).trim(),
    "",
    `Origen: ${SITE_HOST}`,
  );

  return lines.join("\n");
}

/** Fecha AAAA-MM-DD como DD/MM/AAAA, la forma habitual en Argentina. */
function formatDate(date: string) {
  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
}

/** Filas de la cotización de preocupacionales, como pares de etiqueta y valor. */
function quoteLines(quote: PreemploymentQuote | undefined): [string, string][] {
  if (!quote) return [];

  return [
    ["Puesto", quote.position],
    ["Cantidad de postulantes", String(quote.applicants)],
    ...(quote.startDate
      ? ([["Fecha estimada de ingreso", formatDate(quote.startDate)]] as [string, string][])
      : []),
  ];
}

/** Una etiqueta en verde y, debajo, el valor ya preparado como HTML. */
function field(label: string, valueHtml: string) {
  return `<p style="margin:20px 0 0;font-family:${sans};font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:${colors.brand};">${escapeHtml(label)}</p>
<p style="margin:6px 0 0;font-family:${sans};font-size:15px;line-height:1.65;color:${colors.ink};">${valueHtml}</p>`;
}
