import { ButtonLink } from "@/components/button-link";
import { CheckList } from "@/components/check-list";
import { ClinicPhoto } from "@/components/clinic-photo";
import { Container } from "@/components/container";
import { WHATSAPP_URL } from "@/lib/contact";
import { ART_NOTE, programItems } from "@/lib/content";
import { testIds } from "@/lib/test-ids";

export function Program() {
  return (
    <section className="bg-brand-deep text-on-dark" data-testid={testIds.homeProgram}>
      <Container className="py-7 min-[1280px]:py-[72px]">
        <div className="grid items-center gap-6 nav:grid-cols-[480px_minmax(0,1fr)] nav:gap-12">
          <h2 className="font-display text-[40px] leading-[1.1] font-bold tracking-[-0.035em] text-mint nav:hidden">
            Programa de Medicina Laboral para Empresas
          </h2>
          <ClinicPhoto
            src="/fotos/programa.png"
            alt="Consultorio de la Policlínica Privada Gascón"
            sizes="(max-width: 900px) 350px, 480px"
            className="h-[220px] w-full nav:h-[520px] nav:w-[480px]"
          />
          <div className="flex flex-col gap-5">
            <h2 className="hidden font-display text-[56px] leading-[1.1] font-bold tracking-[-0.035em] text-mint nav:block">
              Programa de Medicina Laboral para Empresas
            </h2>
            <p className="text-lg leading-[1.7]">
              Un abono mensual para resolver de forma continua y organizada las
              necesidades médico-laborales de la empresa.
            </p>
            <CheckList left={programItems.left} right={programItems.right} tone="dark" />
            <div className="h-px bg-on-dark" />
            <p className="text-xs leading-[1.5]">{ART_NOTE}</p>
            <div>
              <ButtonLink
                href={WHATSAPP_URL}
                external
                variant="mint"
                testId={testIds.homeEvaluarPrograma}
              >
                Evaluar el programa para mi empresa
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
