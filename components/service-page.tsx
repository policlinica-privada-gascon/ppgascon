import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { CheckList } from "@/components/check-list";
import { ClinicPhoto } from "@/components/clinic-photo";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { WHATSAPP } from "@/lib/contact";
import type { ServicePageContent } from "@/lib/content";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { testIds } from "@/lib/test-ids";

const detailHeights = {
  341: "nav:h-[341px]",
  335: "nav:h-[335px]",
  242: "nav:h-[242px]",
} as const;

export function serviceMetadata(page: ServicePageContent): Metadata {
  return pageMetadata({
    title: page.metadataTitle,
    description: page.description,
    path: page.path,
  });
}

export function ServicePage({ page }: { page: ServicePageContent }) {
  const detailHeight = detailHeights[page.detail.height];

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          title: page.metadataTitle,
          description: page.description,
          path: page.path,
        })}
      />
      <section data-testid={testIds.serviceHero}>
        <Container className="py-7 min-[1280px]:py-[72px]">
        <div className="grid items-center gap-5 nav:grid-cols-[minmax(0,1fr)_480px] nav:gap-12">
          <div className="flex flex-col gap-5">
            <p className="text-xs font-bold tracking-[0.18em] text-brand">
              {page.eyebrow}
            </p>
            <h1 className="font-display text-[40px] leading-[1.1] font-bold tracking-[-0.035em] text-ink nav:text-[56px]">
              {page.title}
            </h1>
            <ClinicPhoto
              src={page.hero.src}
              alt={page.hero.alt}
              priority
              sizes="350px"
              className="h-[220px] w-full nav:hidden"
            />
            <p className="text-lg leading-[1.7] text-ink-secondary">{page.lede}</p>
            <div className="flex flex-col items-start gap-4 nav:flex-row nav:items-center">
              <ButtonLink
                href={WHATSAPP.url}
                external
                testId={testIds.serviceSolicitarInformacion}
              >
                Solicitar información
              </ButtonLink>
              <a
                href="#alcance"
                data-testid={testIds.serviceVerAlcance}
                className="text-link text-sm leading-[1.4] font-semibold text-ink"
              >
                Ver el alcance
              </a>
            </div>
          </div>
          <ClinicPhoto
            src={page.hero.src}
            alt={page.hero.alt}
            priority
            sizes="480px"
            className="hidden h-[520px] nav:block"
          />
        </div>
        </Container>
      </section>

      <section
        id="alcance"
        data-testid={testIds.serviceAlcance}
        className="scroll-mt-6"
      >
        <Container className="pt-7 pb-4 min-[1280px]:pt-[72px] min-[1280px]:pb-2">
        <p className="text-xs font-bold tracking-[0.18em] text-brand">ALCANCE</p>
        <ul className="mt-6 grid gap-4 nav:grid-cols-3">
          {page.groups.map((group) => (
            <li
              key={group.number}
              className="rounded-card border border-line bg-white px-[25px] py-[25px]"
            >
              <p className="text-xs leading-[1.5] text-brand">{group.number}</p>
              <h2 className="mt-2 font-display text-[21px] leading-[1.25] font-semibold tracking-[-0.02em] text-ink">
                {group.title}
              </h2>
              <p className="mt-2 text-sm leading-[1.65] text-ink-soft">{group.text}</p>
            </li>
          ))}
        </ul>
        </Container>
      </section>

      <section data-testid={testIds.serviceDetalle}>
        <Container className="py-6">
        <div className="grid items-start gap-5 nav:grid-cols-[520px_minmax(0,1fr)] nav:gap-12">
          <ClinicPhoto
            src={page.detail.src}
            alt={page.detail.alt}
            sizes="(max-width: 900px) 350px, 520px"
            className={`h-[220px] w-full ${detailHeight}`}
          />
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-brand">
              EN DETALLE
            </p>
            <div className="mt-4">
              <CheckList left={page.items.left} right={page.items.right} />
            </div>
            {page.note ? (
              <p className="mt-4 text-xs leading-[1.5] text-ink-muted">{page.note}</p>
            ) : null}
          </div>
        </div>
        </Container>
      </section>

      {page.related?.length ? (
        <section data-testid={testIds.serviceRelacionados}>
          <Container className="py-6">
            <p className="text-xs font-bold tracking-[0.18em] text-brand">MÁS INFORMACIÓN</p>
            <ul className="mt-6 grid gap-4 nav:grid-cols-2">
              {page.related.map((link) => (
                <li
                  key={link.href}
                  className="flex flex-col gap-2 rounded-card border border-line bg-white px-[25px] py-[25px]"
                >
                  <h2 className="font-display text-[21px] leading-[1.25] font-semibold tracking-[-0.02em] text-ink">
                    {link.title}
                  </h2>
                  <p className="text-sm leading-[1.65] text-ink-soft">{link.text}</p>
                  <Link
                    href={link.href}
                    className="text-link mt-1 text-sm leading-[1.4] font-bold text-brand"
                  >
                    Más información
                    <span className="sr-only">: {link.title}</span> →
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section data-testid={testIds.serviceCierre}>
        <Container className="flex flex-col gap-5 py-7 min-[1280px]:flex-row min-[1280px]:items-center min-[1280px]:justify-between min-[1280px]:gap-8 min-[1280px]:py-12">
        <h2 className="max-w-[1097px] font-display text-[32px] leading-[1.15] font-bold tracking-[-0.035em] text-ink nav:text-[40px]">
          {page.closing}
        </h2>
        <div className="shrink-0">
          <ButtonLink href={WHATSAPP.url} external testId={testIds.serviceSolicitarCierre}>
            Solicitar información
          </ButtonLink>
        </div>
        </Container>
      </section>
    </>
  );
}
