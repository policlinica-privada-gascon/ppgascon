"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { Wordmark } from "@/components/wordmark";
import { PORTAL_URL } from "@/lib/contact";
import { navLinks } from "@/lib/pages";
import { routes } from "@/lib/routes";
import { navLinkTestId, portalTestId, testIds } from "@/lib/test-ids";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;

  useEffect(() => {
    if (!open) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuPath(null);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="border-b border-line-soft bg-white" data-testid={testIds.header}>
      <Container className="flex items-center justify-between gap-6 py-3.5 min-[1280px]:py-[18px]">
        <Link
          href={routes.home}
          aria-label="Policlínica Privada Gascón, inicio"
          className="logo-link shrink-0"
          data-testid={testIds.headerLogo}
        >
          {/* Hasta 1100px la barra comparte el ancho con cuatro enlaces y el portal. */}
          <span className="min-[1100px]:hidden">
            <Wordmark layout="stacked" />
          </span>
          <span className="hidden min-[1100px]:inline">
            <Wordmark layout="inline" />
          </span>
        </Link>

        <nav
          className="hidden items-center gap-2 nav:flex min-[1280px]:gap-4"
          aria-label="Principal"
          data-testid={testIds.headerNav}
        >
          {navLinks.map((link) => {
            const current = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current ? "page" : undefined}
                data-testid={navLinkTestId(link.href, "desktop")}
                className={`nav-link text-link px-0 py-3 text-sm leading-[1.4] font-semibold whitespace-nowrap ${
                  current ? "text-brand" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <span className="shrink-0 whitespace-nowrap">
            <ButtonLink href={PORTAL_URL} external testId={portalTestId("desktop")}>
              Portal empresas
            </ButtonLink>
          </span>
        </nav>

        <button
          type="button"
          className="menu-button inline-flex size-6 items-center justify-center nav:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          data-testid={testIds.headerMenuToggle}
          onClick={() => setMenuPath(open ? null : pathname)}
        >
          <Image
            src={open ? "/iconos/cerrar.svg" : "/iconos/menu.svg"}
            alt=""
            width={24}
            height={24}
            unoptimized
          />
          <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
        </button>
      </Container>

      {open ? (
        <nav
          id="menu-movil"
          aria-label="Principal"
          data-testid={testIds.headerMobileNav}
          className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-2 bg-background px-5 pt-3 pb-6 nav:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link text-link w-full py-3 text-sm leading-[1.4] font-semibold text-ink"
              aria-current={pathname === link.href ? "page" : undefined}
              data-testid={navLinkTestId(link.href, "mobile")}
              onClick={() => setMenuPath(null)}
            >
              {link.label}
            </Link>
          ))}
          <ButtonLink href={PORTAL_URL} external testId={portalTestId("mobile")}>
            Portal empresas
          </ButtonLink>
        </nav>
      ) : null}
    </header>
  );
}
