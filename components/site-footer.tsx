import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { Wordmark } from "@/components/wordmark";
import {
  ADDRESS,
  EMAIL,
  EMAIL_URL,
  LINKEDIN_URL,
  OPENING_HOURS,
  PHONE_2_LABEL,
  PHONE_2_URL,
  PHONE_LABEL,
  PHONE_URL,
  WHATSAPP_LABEL,
  WHATSAPP_URL,
} from "@/lib/contact";
import { testIds } from "@/lib/test-ids";

/** Sitio de quien desarrolló la web, enlazado desde el crédito del pie. */
const CREDIT_URL = "https://arcgabriel.com";

export function SiteFooter() {
  return (
    <footer className="bg-footer text-on-dark" data-testid={testIds.footer}>
      {/* El espacio inferior deja el crédito por encima del botón flotante de WhatsApp. */}
      <Container className="pt-7 pb-24 nav:pt-10 nav:pb-24">
        <div className="flex items-start justify-between gap-4">
          <Link
            href="/"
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
            <a href={PHONE_URL} data-testid={testIds.footerPhone}>
              {PHONE_LABEL}
            </a>
            {" / "}
            <a href={PHONE_2_URL} data-testid={testIds.footerPhone2}>
              {PHONE_2_LABEL}
            </a>
            {" · "}
            WhatsApp:{" "}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={testIds.footerWhatsapp}
            >
              {WHATSAPP_LABEL}
            </a>
            {" · "}
            Correo:{" "}
            <a href={EMAIL_URL} data-testid={testIds.footerEmail}>
              {EMAIL}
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
