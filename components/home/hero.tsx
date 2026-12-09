import { ButtonLink } from "@/components/button-link";
import { ClinicPhoto } from "@/components/clinic-photo";
import { Container } from "@/components/container";
import { WHATSAPP_INFO_URL } from "@/lib/contact";
import { trustSignals } from "@/lib/content";
import { testIds } from "@/lib/test-ids";

export function Hero() {
  return (
    <section data-testid={testIds.homeHero}>
      <Container className="py-7 min-[1280px]:py-[72px]">
        <div className="grid items-center gap-5 nav:grid-cols-[minmax(0,1fr)_480px] nav:gap-12">
          <div className="flex flex-col gap-5">
            <p className="text-xs font-bold tracking-[0.18em] text-brand">
              DESDE 1978 · MAR DEL PLATA
            </p>
            <h1 className="font-display text-[40px] leading-[1.1] font-bold tracking-[-0.035em] text-ink nav:text-[56px]">
              Medicina laboral y asesoría médico-legal para empresas
            </h1>
            <figure className="flex flex-col gap-2.5 nav:hidden">
              <ClinicPhoto
                src="/fotos/hero-inicio.jpg"
                alt="Pasillo de consultorios de la Policlínica Privada Gascón"
                priority
                sizes="350px"
                className="h-[220px] w-full"
              />
              <figcaption className="text-xs leading-[1.5] text-ink-muted">
                +49 años acompañando a empresas
              </figcaption>
            </figure>
            <p className="text-lg leading-[1.7] text-ink-secondary">
              Acompañamos a Recursos Humanos y Dirección con una gestión organizada,
              cercana y respaldada por más de 49 años de experiencia.
            </p>
            <div className="flex flex-col items-start gap-4 nav:flex-row nav:items-center">
              <ButtonLink
                href={WHATSAPP_INFO_URL}
                external
                testId={testIds.homeSolicitarInformacion}
              >
                Solicitar información
              </ButtonLink>
              <a
                href="#servicios"
                data-testid={testIds.homeConocerServicios}
                className="text-link text-sm leading-[1.4] font-semibold text-ink"
              >
                Conocer los servicios
              </a>
            </div>
            <ul className="hidden flex-wrap gap-x-5 text-sm leading-[1.4] font-semibold text-ink nav:flex">
              {trustSignals.map((signal) => (
                <li key={signal} className="flex items-center gap-1.5">
                  <span className="text-brand" aria-hidden="true">
                    ✓
                  </span>
                  {signal}
                </li>
              ))}
            </ul>
          </div>
          <figure className="hidden flex-col gap-2.5 nav:flex">
            <ClinicPhoto
              src="/fotos/hero-inicio.jpg"
              alt="Pasillo de consultorios de la Policlínica Privada Gascón"
              priority
              sizes="480px"
              className="h-[520px] w-[480px]"
            />
            <figcaption className="text-xs leading-[1.5] text-ink-muted">
              +49 años acompañando a empresas
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
