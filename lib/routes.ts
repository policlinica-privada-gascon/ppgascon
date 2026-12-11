/**
 * Rutas internas del sitio.
 *
 * Única fuente de cada dirección: el contenido, la navegación, el sitemap y
 * los enlaces las toman de aquí. Este módulo no importa nada, así cualquier
 * otro puede usarlo sin crear ciclos.
 */
export const routes = {
  home: "/",
  medicinaLaboral: "/medicina-laboral",
  preocupacionales: "/examenes-preocupacionales",
  art: "/accidentes-de-trabajo-art",
  urgencia: "/urgencia-medica-ambulatoria",
  examenes: "/examenes",
  contacto: "/contacto",
} as const;
