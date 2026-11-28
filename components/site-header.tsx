"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { Wordmark } from "@/components/wordmark";
import { PORTAL_URL, navLinks } from "@/lib/contact";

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
    <header className="border-b border-line-soft bg-white">
      <Container className="flex items-center justify-between py-3.5 min-[1280px]:py-[18px]">
        <Link href="/" aria-label="Policlínica Privada Gascón, inicio" className="logo-link">
          <span className="nav:hidden">
            <Wordmark layout="stacked" />
          </span>
          <span className="hidden nav:inline">
            <Wordmark layout="inline" />
          </span>
        </Link>

        <nav className="hidden items-center gap-2 nav:flex min-[1280px]:gap-4" aria-label="Principal">
          {navLinks.map((link) => {
            const current = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={`nav-link text-link px-0 py-3 text-sm leading-[1.4] font-semibold ${
                  current ? "text-brand" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <ButtonLink href={PORTAL_URL} external>
            Portal empresas
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="menu-button inline-flex size-6 items-center justify-center nav:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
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
          className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-2 bg-background px-5 pt-3 pb-6 nav:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link text-link w-full py-3 text-sm leading-[1.4] font-semibold text-ink"
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={() => setMenuPath(null)}
            >
              {link.label}
            </Link>
          ))}
          <ButtonLink href={PORTAL_URL} external>
            Portal empresas
          </ButtonLink>
        </nav>
      ) : null}
    </header>
  );
}
