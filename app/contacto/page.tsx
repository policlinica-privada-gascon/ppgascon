import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import {
  ADDRESS,
  EMAIL,
  EMAIL_URL,
  OPENING_HOURS,
  PHONE_2_LABEL,
  PHONE_2_URL,
  PHONE_LABEL,
  PHONE_URL,
  WHATSAPP_LABEL,
  WHATSAPP_URL,
} from "@/lib/contact";
import { contactSeo, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { testIds } from "@/lib/test-ids";

export const metadata: Metadata = pageMetadata(contactSeo);

export default function ContactoPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ ...contactSeo, type: "ContactPage" })} />
      <section data-testid={testIds.contactHero}>
        <Container className="py-7 min-[1280px]:py-[72px]">
          <div className="flex max-w-[760px] flex-col gap-5">
            <p className="text-xs font-bold tracking-[0.18em] text-brand">CONTACTO</p>
            <h1 className="font-display text-[40px] leading-[1.1] font-bold tracking-[-0.035em] text-ink nav:text-[56px]">
              Envíenos su consulta
            </h1>
            <p className="text-lg leading-[1.7] text-ink-secondary">
              Complete el formulario y le responderemos por correo electrónico. Si lo
              prefiere, también puede comunicarse por teléfono o WhatsApp.
            </p>
          </div>

          <div className="mt-8 grid items-start gap-5 nav:mt-12 nav:grid-cols-[minmax(0,1fr)_360px] nav:gap-12">
            <div
              data-reveal
              className="rounded-card border border-line bg-white p-5 nav:p-7"
            >
              <ContactForm />
            </div>

            <aside
              data-reveal
              data-testid={testIds.contactDetails}
              aria-label="Otras formas de contacto"
              className="rounded-card bg-hero p-5 nav:p-7"
            >
              <p className="text-xs font-bold tracking-[0.18em] text-brand">
                OTRAS VÍAS
              </p>
              <dl className="mt-4 flex flex-col gap-4 text-sm leading-[1.5]">
                <div>
                  <dt className="text-xs text-ink-muted">Teléfonos</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    <a href={PHONE_URL} data-testid={testIds.contactPhone}>
                      {PHONE_LABEL}
                    </a>
                  </dd>
                  <dd className="mt-1 font-semibold text-ink">
                    <a href={PHONE_2_URL} data-testid={testIds.contactPhone2}>
                      {PHONE_2_LABEL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">WhatsApp</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={testIds.contactWhatsapp}
                    >
                      {WHATSAPP_LABEL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Correo</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    <a href={EMAIL_URL} data-testid={testIds.contactEmail}>
                      {EMAIL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Horario</dt>
                  <dd className="mt-1 font-semibold text-ink" data-testid={testIds.contactHours}>
                    {OPENING_HOURS.label}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Dirección</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    <address className="not-italic">
                      {ADDRESS.street}, {ADDRESS.city}
                      <br />
                      Provincia de {ADDRESS.region}
                    </address>
                  </dd>
                </div>
              </dl>
              <div className="mt-5 h-px bg-line" />
              <p className="mt-5 text-xs leading-[1.5] text-ink-soft">
                Ante una urgencia médica, comuníquese por teléfono. El formulario no es
                un canal para emergencias.
              </p>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
