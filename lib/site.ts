/**
 * Identidad del sitio.
 *
 * Nombre, dominio y descripción de la Policlínica. Lo usan el SEO, el correo,
 * `llms.txt` y las imágenes sociales, así que no depende de ninguno de ellos.
 */

export const SITE_HOST = "ppgascon.com";
export const SITE_URL = `https://${SITE_HOST}`;
export const SITE_NAME = "Policlínica Privada Gascón";
export const SITE_SHORT_NAME = "PPG";
export const SITE_DESCRIPTION =
  "Medicina laboral y asesoría médico-legal para empresas en Mar del Plata. Desde 1978.";

/** URL absoluta de una ruta del sitio. El inicio queda sin barra final. */
export function absoluteUrl(path: string) {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path}`;
}
