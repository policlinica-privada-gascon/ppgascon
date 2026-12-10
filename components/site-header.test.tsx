import { fireEvent, render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { PORTAL_URL } from "@/lib/contact";
import { navLinks } from "@/lib/pages";
import { navLinkTestId, testIds } from "@/lib/test-ids";

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(() => "/"),
}));

const pathname = jest.mocked(usePathname);

describe("SiteHeader", () => {
  beforeEach(() => {
    pathname.mockReturnValue("/");
  });

  it("muestra el logo, la navegación de escritorio y el portal", () => {
    render(<SiteHeader />);

    expect(screen.getByTestId(testIds.headerLogo)).toHaveAttribute("href", "/");
    expect(screen.getByTestId(testIds.headerMenuToggle)).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByTestId(testIds.headerMobileNav)).not.toBeInTheDocument();

    for (const link of navLinks) {
      const item = screen.getByTestId(navLinkTestId(link.href, "desktop"));
      expect(item).toHaveAttribute("href", link.href);
      expect(item).toHaveTextContent(link.label);
    }

    const portal = screen.getByTestId(testIds.portalDesktop);
    expect(portal).toHaveAttribute("href", PORTAL_URL);
    expect(portal).toHaveAttribute("target", "_blank");
    expect(portal).toHaveTextContent("Portal empresas");
  });

  it("marca el enlace de la página actual", () => {
    pathname.mockReturnValue("/medicina-laboral");
    render(<SiteHeader />);

    expect(screen.getByTestId(navLinkTestId("/medicina-laboral", "desktop"))).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      screen.getByTestId(navLinkTestId("/urgencia-medica-ambulatoria", "desktop")),
    ).not.toHaveAttribute("aria-current");
  });

  it("abre el menú móvil y lo cierra con el botón, con Escape y al seguir un enlace", () => {
    render(<SiteHeader />);
    const toggle = screen.getByTestId(testIds.headerMenuToggle);

    expect(toggle).toHaveTextContent("Abrir menú");
    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveTextContent("Cerrar menú");
    expect(screen.getByTestId(testIds.headerMobileNav)).toHaveAttribute("id", "menu-movil");

    for (const link of navLinks) {
      expect(screen.getByTestId(navLinkTestId(link.href, "mobile"))).toHaveAttribute(
        "href",
        link.href,
      );
    }
    expect(screen.getByTestId(testIds.portalMobile)).toHaveAttribute("href", PORTAL_URL);

    fireEvent.keyDown(window, { key: "Enter" });
    expect(screen.getByTestId(testIds.headerMobileNav)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByTestId(testIds.headerMobileNav)).not.toBeInTheDocument();
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    fireEvent.click(screen.getByTestId(navLinkTestId("/examenes", "mobile")));
    expect(screen.queryByTestId(testIds.headerMobileNav)).not.toBeInTheDocument();
  });
});
