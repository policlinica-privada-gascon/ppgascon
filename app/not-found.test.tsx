import { render, screen } from "@testing-library/react";
import NotFound, { metadata as notFoundMetadata } from "@/app/not-found";
import { notFoundDescription } from "@/components/not-found-screen";
import { SITE_NAME } from "@/lib/site";
import { testIds } from "@/lib/test-ids";

describe("página no encontrada", () => {
  it("centra el logo y el mensaje, sin otras salidas", () => {
    render(<NotFound />);

    const logo = screen.getByTestId(testIds.headerLogo);
    expect(logo).toHaveAttribute("href", "/");
    expect(logo).toHaveAttribute("aria-label", "Policlínica Privada Gascón, inicio");
    expect(logo).toHaveClass("logo-link");
    expect(logo).not.toHaveAttribute("target");

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "404 PÁGINA NO ENCONTRADA",
      }),
    ).toBeInTheDocument();
    expect(screen.getByTestId(testIds.notFound)).toHaveTextContent(
      "Esta página no forma parte del sitio",
    );
    expect(screen.getByTestId(testIds.notFound)).toHaveTextContent(notFoundDescription);

    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Volver al inicio" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Medicina laboral" })).not.toBeInTheDocument();

    expect(notFoundMetadata.title).toEqual({
      absolute: `Página no encontrada · ${SITE_NAME}`,
    });
    expect(notFoundMetadata.description).toBe(notFoundDescription);
    expect(notFoundMetadata.robots).toEqual({ index: false, follow: true });
    expect(notFoundMetadata.metadataBase?.toString()).toBe("https://ppgascon.com/");
  });
});
