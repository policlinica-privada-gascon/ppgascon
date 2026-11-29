import { render, screen } from "@testing-library/react";
import { ButtonLink } from "@/components/button-link";

describe("ButtonLink", () => {
  it("renderiza una ruta interna en la misma pestaña", () => {
    render(
      <ButtonLink href="/examenes" testId="interno">
        Exámenes
      </ButtonLink>,
    );

    const link = screen.getByTestId("interno");
    expect(link).toHaveAttribute("href", "/examenes");
    expect(link).not.toHaveAttribute("target");
    expect(link).toHaveClass("btn-primary");
  });

  it("abre una URL externa en otra pestaña", () => {
    render(
      <ButtonLink href="https://example.com/portal" external testId="externo">
        Portal
      </ButtonLink>,
    );

    const link = screen.getByTestId("externo");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("deja el teléfono y las anclas en la misma pestaña", () => {
    const { rerender } = render(
      <ButtonLink href="tel:+542234511812" testId="contacto">
        Llamar
      </ButtonLink>,
    );

    expect(screen.getByTestId("contacto")).toHaveAttribute("href", "tel:+542234511812");
    expect(screen.getByTestId("contacto")).not.toHaveAttribute("target");

    rerender(
      <ButtonLink href="#alcance" testId="contacto">
        Alcance
      </ButtonLink>,
    );

    expect(screen.getByTestId("contacto")).toHaveAttribute("href", "#alcance");
    expect(screen.getByTestId("contacto")).not.toHaveAttribute("target");
  });

  it("aplica la variante mint", () => {
    render(
      <ButtonLink href="/examenes" variant="mint" testId="mint">
        Evaluar
      </ButtonLink>,
    );

    expect(screen.getByTestId("mint")).toHaveClass("btn-mint");
  });
});
