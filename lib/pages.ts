/**
 * Mapa del sitio.
 *
 * La navegación y el sitemap salen de las páginas de servicio, de las páginas
 * temáticas y de `routes`, así una página nueva aparece sin tocar estas listas.
 * Las temáticas dependen de medicina laboral y no van en la navegación.
 */
import { servicePages } from "@/lib/content";
import { routes } from "@/lib/routes";
import { topicPages } from "@/lib/topic-pages";

export type NavLink = { href: string; label: string };

/** Enlaces de la navegación principal: los servicios y, al final, el contacto. */
export const navLinks: readonly NavLink[] = [
  ...Object.values(servicePages).map((page) => ({ href: page.path, label: page.navLabel })),
  { href: routes.contacto, label: "Contacto" },
];

export type PublicPage = {
  path: string;
  priority: number;
  /** Última revisión del contenido (AAAA-MM-DD), si se conoce. */
  lastModified?: string;
};

/** Rutas públicas que entran al sitemap, con su prioridad para los buscadores. */
export const publicPages: readonly PublicPage[] = [
  { path: routes.home, priority: 1 },
  ...Object.values(servicePages).map((page) => ({ path: page.path, priority: 0.8 })),
  ...Object.values(topicPages).map((page) => ({
    path: page.path,
    priority: 0.8,
    lastModified: page.updatedAt,
  })),
  { path: routes.contacto, priority: 0.9 },
];
