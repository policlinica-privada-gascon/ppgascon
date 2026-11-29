import Link from "next/link";
import { Container } from "@/components/container";
import { serviceCards } from "@/lib/content";
import { serviceCardTestId, testIds } from "@/lib/test-ids";

export function Services() {
  return (
    <section id="servicios" data-testid={testIds.homeServices} className="scroll-mt-6">
      <Container className="pt-0 pb-10 nav:pt-6 nav:pb-16">
        <p className="hidden text-xs font-bold tracking-[0.18em] text-brand nav:block">
          SERVICIOS
        </p>
        <h2 className="font-display text-[40px] leading-[1.15] font-bold tracking-[-0.035em] text-ink nav:mt-6">
          Un servicio claro para cada necesidad.
        </h2>
        <p className="mt-4 max-w-[1280px] text-lg leading-[1.7] text-ink-secondary">
          Prestaciones permanentes y puntuales para empresas, estudios jurídicos y
          particulares.
        </p>
        <ul className="mt-6 grid gap-3 nav:mt-6 nav:grid-cols-4 nav:gap-4">
          {serviceCards.map((card) => (
            <li key={card.number} className="service-card">
              <article className="flex h-full min-h-[221px] flex-col gap-2.5 rounded-card border border-line bg-white px-6 py-7 shadow-[0_18px_50px_rgba(24,61,50,0.13)] nav:min-h-[286px]">
                <p className="text-xs leading-[1.5] text-brand">{card.number}</p>
                <h3 className="font-display text-[21px] leading-[1.25] font-semibold tracking-[-0.02em] text-ink">
                  {card.title}
                </h3>
                <p className="text-sm leading-[1.65] text-ink-soft">{card.detail}</p>
                <div className="mt-auto pt-2">
                  {card.external ? (
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={serviceCardTestId(card.href)}
                      className="text-link text-sm leading-[1.4] font-bold text-brand"
                    >
                      Más información →
                      <span className="sr-only"> (se abre en otra pestaña)</span>
                    </a>
                  ) : (
                    <Link
                      href={card.href}
                      data-testid={serviceCardTestId(card.href)}
                      className="text-link text-sm leading-[1.4] font-bold text-brand"
                    >
                      Más información →
                    </Link>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
