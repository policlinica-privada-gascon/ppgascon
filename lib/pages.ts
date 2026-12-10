/**
 * Mapa del sitio.
 *
 * La navegación y el sitemap salen de las páginas de servicio y de `routes`,
 * así una página nueva aparece en ambos sin tocar estas listas.
 */
import { servicePages } from "@/lib/content";
import { routes } from "@/lib/routes";

export type NavLink = { href: string; label: string };

/** Enlaces de la navegación principal: los servicios y, al final, el contacto. */
export const navLinks: readonly NavLink[] = [
  ...Object.values(servicePages).map((page) => ({ href: page.path, label: page.navLabel })),
  { href: routes.contacto, label: "Contacto" },
];

/** Rutas públicas que entran al sitemap, con su prioridad para los buscadores. */
export const publicPages = [
  { path: routes.home, priority: 1 },
  ...Object.values(servicePages).map((page) => ({ path: page.path, priority: 0.8 })),
  { path: routes.contacto, priority: 0.9 },
] as const satisfies readonly { path: string; priority: number }[];
