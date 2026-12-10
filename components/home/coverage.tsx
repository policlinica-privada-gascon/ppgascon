import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { routes } from "@/lib/routes";
import { testIds } from "@/lib/test-ids";

export function Coverage() {
  return (
    <section data-testid={testIds.homeCoverage}>
      <Container className="py-8 min-[1280px]:py-16">
        <div className="rounded-card bg-hero p-5 nav:p-7">
          <p className="text-xs font-bold tracking-[0.18em] text-brand">
            Cobertura regional
          </p>
          <h2 className="mt-3 font-display text-[21px] leading-[1.25] font-semibold tracking-[-0.02em] text-ink">
            Mar del Plata y zona de influencia
          </h2>
          <p className="mt-3 max-w-[1224px] text-sm leading-[1.65] text-ink-soft">
            La cobertura y modalidad de atención se definen según la ubicación y las
            necesidades de cada empresa.
          </p>
          <div className="mt-4">
            <ButtonLink href={routes.contacto} testId={testIds.homeContactarnos}>
              Contactarnos
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
