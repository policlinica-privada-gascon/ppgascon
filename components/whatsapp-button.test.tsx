import { render, screen } from "@testing-library/react";
import { WhatsappButton } from "@/components/whatsapp-button";
import { WHATSAPP_URL } from "@/lib/contact";
import { testIds } from "@/lib/test-ids";

describe("WhatsappButton", () => {
  it("abre WhatsApp en otra pestaña", () => {
    render(<WhatsappButton />);

    const link = screen.getByTestId(testIds.whatsappFloat);
    expect(link).toHaveAttribute("href", WHATSAPP_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).toHaveAttribute("aria-label", "Escribir por WhatsApp");
  });
});
