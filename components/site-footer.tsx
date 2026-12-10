import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { Container } from "@/components/container";
import { Wordmark } from "@/components/wordmark";
import { ADDRESS, EMAIL, LINKEDIN_URL, OPENING_HOURS, PHONES, WHATSAPP } from "@/lib/contact";
import { routes } from "@/lib/routes";
import { phoneTestId, testIds } from "@/lib/test-ids";

/** Sitio de quien desarrolló la web, enlazado desde el crédito del pie. */
const CREDIT_URL = "https://arcgabriel.com";

export function SiteFooter() {
  return (
    <footer className="bg-footer text-on-dark" data-testid={testIds.footer}>
      {/* El espacio inferior deja el crédito por encima del botón flotante de WhatsApp. */}
      <Container className="pt-7 pb-24 nav:pt-10 nav:pb-24">
        <div className="flex items-start justify-between gap-4">
          <Link
            href={routes.home}
            aria-label="Policlínica Privada Gascón, inicio"
            className="logo-link"
            data-testid={testIds.footerLogo}
          >
            <span className="nav:hidden">
              <Wordmark layout="stacked" tone="light" />
            </span>
            <span className="hidden nav:inline">
              <Wordmark layout="inline" tone="light" />
            </span>
          </Link>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Policlínica Privada Gascón"
            className="icon-link inline-flex"
            data-testid={testIds.footerLinkedin}
          >
            <Image src="/iconos/linkedin.svg" alt="" width={18} height={18} unoptimized />
          </a>
        </div>
        <p className="mt-3 text-xs leading-[1.5] nav:mt-1">
          Medicina laboral y medicina legal desde 1978.
        </p>
        <p className="mt-1 text-xs leading-[1.5]" data-testid={testIds.footerHours}>
          {ADDRESS.street}, {ADDRESS.city}
          <span className="hidden nav:inline"> · </span>
          <span className="block nav:inline">{OPENING_HOURS.label}</span>
        </p>
        <div className="mt-5 hidden h-px bg-brand-deep nav:block" />
        <div className="mt-3 flex flex-col gap-3 nav:mt-5 nav:flex-row nav:items-center nav:justify-between">
          <p className="text-xs leading-[1.5]">
            Teléfonos:{" "}
            {PHONES.map((phone, index) => (
              <Fragment key={phone.number}>
                {index > 0 ? " / " : null}
                <a href={phone.url} data-testid={phoneTestId("footer", index)}>
                  {phone.label}
                </a>
              </Fragment>
            ))}
            {" · "}
            WhatsApp:{" "}
            <a
              href={WHATSAPP.url}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={testIds.footerWhatsapp}
            >
              {WHATSAPP.label}
            </a>
            {" · "}
            Correo:{" "}
            <a href={EMAIL.url} data-testid={testIds.footerEmail}>
              {EMAIL.address}
            </a>
          </p>
          <p className="shrink-0 text-xs leading-[1.5]" data-testid={testIds.footerCredit}>
            Powered by{" "}
            <a href={CREDIT_URL} target="_blank" rel="noopener noreferrer">
              ArcGabriel
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
