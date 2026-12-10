import type { Metadata } from "next";
import { Wordmark } from "@/components/wordmark";
import { SOCIAL_IMAGE } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { routes } from "@/lib/routes";
import { testIds } from "@/lib/test-ids";

export const notFoundTitle = "Página no encontrada";
export const notFoundDescription =
  "Esta dirección no corresponde a una página de la Policlínica Privada Gascón. Desde el inicio se llega a los servicios y a los datos de contacto.";

const socialTitle = `${notFoundTitle} · ${SITE_NAME}`;

export const notFoundMetadata: Metadata = {
  // global-not-found no hereda el layout: repite la base para las URLs absolutas.
  metadataBase: new URL(SITE_URL),
  robots: { index: false, follow: true },
  title: { absolute: socialTitle },
  description: notFoundDescription,
  openGraph: {
    title: { absolute: socialTitle },
    description: notFoundDescription,
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: { absolute: socialTitle },
    description: notFoundDescription,
    images: [SOCIAL_IMAGE],
  },
};

export function NotFoundScreen() {
  return (
    <main
      data-testid={testIds.notFound}
      className="flex min-h-full w-full flex-1 flex-col items-center justify-center px-5 py-16 text-center"
    >
      {/* `<a>` y no `Link`: carga completa, porque este documento reemplaza al layout raíz. */}
      <a
        href={routes.home}
        aria-label="Policlínica Privada Gascón, inicio"
        className="logo-link"
        data-testid={testIds.headerLogo}
      >
        <span className="nav:hidden">
          <Wordmark layout="stacked" />
        </span>
        <span className="hidden nav:inline">
          <Wordmark layout="inline" />
        </span>
      </a>
      <section className="mt-12 flex max-w-xl flex-col items-center">
        <h1 className="font-display font-bold text-ink">
          <span className="block text-[5.5rem] leading-none tracking-[-0.04em] nav:text-[8rem]">
            404
          </span>
          <span className="mt-3 block text-lg leading-none font-bold tracking-[0.14em] text-brand nav:mt-4 nav:text-[1.75rem] nav:tracking-[0.18em]">
            PÁGINA NO ENCONTRADA
          </span>
        </h1>
        <p className="mt-8 text-[15px] leading-snug font-semibold text-ink nav:text-lg">
          Esta página no forma parte del sitio
        </p>
        <p className="mt-3 text-sm leading-[1.7] text-ink-secondary nav:text-base">
          {notFoundDescription}
        </p>
      </section>
    </main>
  );
}
