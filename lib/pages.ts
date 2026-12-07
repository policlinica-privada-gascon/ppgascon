import { servicePages } from "@/lib/content";

/** Rutas públicas que entran al sitemap, con su prioridad para los buscadores. */
export const publicPages = [
  { path: "/", priority: 1 },
  ...Object.values(servicePages).map((page) => ({ path: page.path, priority: 0.8 })),
  { path: "/contacto", priority: 0.9 },
] as const satisfies readonly { path: string; priority: number }[];
