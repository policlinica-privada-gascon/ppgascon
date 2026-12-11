import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { CheckList } from "@/components/check-list";
import { ClinicPhoto } from "@/components/clinic-photo";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { ADDRESS, OPENING_HOURS, PHONES, WHATSAPP } from "@/lib/contact";
import { routes } from "@/lib/routes";
import { pageMetadata, topicPageJsonLd } from "@/lib/seo";
import { testIds } from "@/lib/test-ids";
import type { TopicPageContent } from "@/lib/topic-pages";

const eyebrowClass = "text-xs font-bold tracking-[0.18em] text-brand";
const sectionTitleClass =
  "mt-3 font-display text-[32px] leading-[1.15] font-bold tracking-[-0.035em] text-ink nav:text-[40px]";
const cardTitleClass =
  "font-display text-[21px] leading-[1.25] font-semibold tracking-[-0.02em] text-ink";

export function topicMetadata(page: TopicPageContent): Metadata {
  return pageMetadata({
    title: page.metadataTitle,
    description: page.description,
    path: page.path,
  });
}

function Breadcrumb({ page }: { page: TopicPageContent }) {
  const crumbs = [
    { href: routes.home, label: "Inicio" },
    { href: page.parent.path, label: page.parent.title },
  ];

  return (
    <nav aria-label="Miga de pan" data-testid={testIds.topicBreadcrumb}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-[1.5] text-ink-muted">
        {crumbs.map((crumb) => (
          <li key={crumb.href} className="flex items-center gap-2">
            <Link href={crumb.href} className="text-link hover:text-brand">
              {crumb.label}
            </Link>
            <span aria-hidden="true">/</span>
          </li>
        ))}
        <li aria-current="page" className="font-semibold text-ink-soft">
          {page.shortTitle}
        </li>
      </ol>
    </nav>
  );
}

/** Teléfonos, WhatsApp, horario y dirección, para el cierre de las páginas de atención. */
function ContactChannels() {
  return (
    <dl className="grid gap-5 text-sm leading-[1.5] nav:grid-cols-2">
      <div>
        <dt className="text-xs text-ink-muted">Teléfonos</dt>
        {PHONES.map((phone) => (
          <dd key={phone.number} className="mt-1 font-semibold text-ink">
            <a href={phone.url} className="text-link">
              {phone.label}
            </a>
          </dd>
        ))}
      </div>
      <div>
        <dt className="text-xs text-ink-muted">WhatsApp</dt>
        <dd className="mt-1 font-semibold text-ink">
          <a
            href={WHATSAPP.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
            data-testid={testIds.topicWhatsapp}
          >
            {WHATSAPP.label}
          </a>
        </dd>
      </div>
      <div>
        <dt className="text-xs text-ink-muted">Horario</dt>
        <dd className="mt-1 font-semibold text-ink">{OPENING_HOURS.label}</dd>
      </div>
      <div>
        <dt className="text-xs text-ink-muted">Dirección</dt>
        <dd className="mt-1 font-semibold text-ink">
          <address className="not-italic">
            {ADDRESS.street}, {ADDRESS.city}
          </address>
        </dd>
      </div>
    </dl>
  );
}

/**
 * Página temática: un circuito completo con sus pasos, requisitos y
 * preguntas frecuentes, y un cierre para cotizar o para comunicarse.
 */
export function TopicPage({ page }: { page: TopicPageContent }) {
  const closingId = page.closing.kind === "quote" ? "cotizar" : "contacto";

  return (
    <>
      <JsonLd data={topicPageJsonLd(page)} />

      <section data-testid={testIds.topicHero}>
        <Container className="py-7 min-[1280px]:py-[72px]">
          <div className="grid items-center gap-5 nav:grid-cols-[minmax(0,1fr)_480px] nav:gap-12">
            <div className="flex flex-col gap-5">
              <Breadcrumb page={page} />
              <p className={eyebrowClass}>{page.eyebrow}</p>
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
                <ButtonLink href={page.cta.href} testId={testIds.topicCta}>
                  {page.cta.label}
                </ButtonLink>
                <a
                  href="#proceso"
                  data-testid={testIds.topicVerProceso}
                  className="text-link text-sm leading-[1.4] font-semibold text-ink"
                >
                  Ver cómo funciona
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

      <section data-testid={testIds.topicAlcance}>
        <Container className="pt-7 pb-4 min-[1280px]:pt-[72px] min-[1280px]:pb-2">
          <p className={eyebrowClass}>{page.highlights.eyebrow}</p>
          <h2 className={sectionTitleClass}>{page.highlights.title}</h2>
          <p className="mt-4 max-w-[760px] text-base leading-[1.7] text-ink-secondary">
            {page.highlights.intro}
          </p>
          <ul className="mt-6 grid gap-4 nav:grid-cols-3">
            {page.highlights.items.map((item) => (
              <li
                key={item.title}
                className="rounded-card border border-line bg-white px-[25px] py-[25px]"
              >
                <h3 className={cardTitleClass}>{item.title}</h3>
                <p className="mt-2 text-sm leading-[1.65] text-ink-soft">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="proceso" data-testid={testIds.topicProceso} className="scroll-mt-6">
        <Container className="py-7 min-[1280px]:py-12">
          <p className={eyebrowClass}>{page.steps.eyebrow}</p>
          <h2 className={sectionTitleClass}>{page.steps.title}</h2>
          {page.steps.intro ? (
            <p className="mt-4 max-w-[760px] text-base leading-[1.7] text-ink-secondary">
              {page.steps.intro}
            </p>
          ) : null}
          <ol className="mt-6 grid gap-4 nav:grid-cols-3">
            {page.steps.items.map((step, index) => (
              <li
                key={step.title}
                className="rounded-card border border-line bg-white px-[25px] py-[25px]"
              >
                <p className="text-xs leading-[1.5] text-brand">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className={`mt-2 ${cardTitleClass}`}>{step.title}</h3>
                <p className="mt-2 text-sm leading-[1.65] text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
          {page.steps.note ? (
            <p className="mt-4 max-w-[760px] text-xs leading-[1.5] text-ink-muted">
              {page.steps.note}
            </p>
          ) : null}
        </Container>
      </section>

      <section data-testid={testIds.topicRequisitos}>
        <Container className="py-6">
          <div className="rounded-card bg-hero p-5 nav:p-10">
            <p className={eyebrowClass}>{page.requirements.eyebrow}</p>
            <h2 className={sectionTitleClass}>{page.requirements.title}</h2>
            <p className="mt-4 max-w-[760px] text-base leading-[1.7] text-ink-secondary">
              {page.requirements.intro}
            </p>
            <div className="mt-6">
              <CheckList
                left={page.requirements.items.left}
                right={page.requirements.items.right}
              />
            </div>
          </div>
        </Container>
      </section>

      <section data-testid={testIds.topicPreguntas}>
        <Container className="py-7 min-[1280px]:py-12">
          <p className={eyebrowClass}>PREGUNTAS FRECUENTES</p>
          <h2 className={sectionTitleClass}>Lo que suelen consultarnos</h2>
          <div className="mt-6 grid gap-4 nav:grid-cols-2">
            {page.faq.map((item) => (
              <article
                key={item.question}
                className="rounded-card border border-line bg-white px-[25px] py-[25px]"
              >
                <h3 className="font-display text-lg leading-[1.35] font-semibold tracking-[-0.01em] text-ink">
                  {item.question}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-ink-soft">{item.answer}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id={closingId} data-testid={testIds.topicCierre} className="scroll-mt-6">
        <Container className="py-7 min-[1280px]:py-12">
          <div className="grid items-start gap-5 nav:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] nav:gap-12">
            <div>
              <p className={eyebrowClass}>{page.closing.eyebrow}</p>
              <h2 className={sectionTitleClass}>{page.closing.title}</h2>
              <p className="mt-4 text-base leading-[1.7] text-ink-secondary">
                {page.closing.text}
              </p>
              {page.closing.kind === "quote" ? (
                <p className="mt-4 text-sm leading-[1.6] text-ink-soft">
                  También puede escribirnos por{" "}
                  <a
                    href={WHATSAPP.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link font-semibold text-brand"
                    data-testid={testIds.topicWhatsapp}
                  >
                    WhatsApp
                  </a>{" "}
                  o llamar al{" "}
                  <a href={PHONES[0].url} className="text-link font-semibold text-brand">
                    {PHONES[0].label}
                  </a>
                  .
                </p>
              ) : null}
            </div>
            <div data-reveal className="rounded-card border border-line bg-white p-5 nav:p-7">
              {page.closing.kind === "quote" ? (
                <ContactForm defaultType="preocupacionales" />
              ) : (
                <>
                  <ContactChannels />
                  <div className="mt-5 h-px bg-line" />
                  <p className="mt-5 text-xs leading-[1.5] text-ink-soft">
                    Ante una emergencia grave, llame al 107. La atención en la Policlínica
                    es ambulatoria, sin internación.
                  </p>
                </>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
