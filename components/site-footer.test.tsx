import { render, screen } from "@testing-library/react";
import { SiteFooter } from "@/components/site-footer";
import {
  LINKEDIN_URL,
  PHONE_LABEL,
  PHONE_URL,
  WHATSAPP_LABEL,
  WHATSAPP_URL,
} from "@/lib/contact";
import { testIds } from "@/lib/test-ids";

describe("SiteFooter", () => {
  it("expone inicio, teléfono, WhatsApp y LinkedIn", () => {
    render(<SiteFooter />);

    expect(screen.getByTestId(testIds.footerLogo)).toHaveAttribute("href", "/");

    const phone = screen.getByTestId(testIds.footerPhone);
    expect(phone).toHaveAttribute("href", PHONE_URL);
    expect(phone).toHaveTextContent(PHONE_LABEL);
    expect(phone).not.toHaveAttribute("target");

    const whatsapp = screen.getByTestId(testIds.footerWhatsapp);
    expect(whatsapp).toHaveAttribute("href", WHATSAPP_URL);
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveTextContent(WHATSAPP_LABEL);

    const linkedin = screen.getByTestId(testIds.footerLinkedin);
    expect(linkedin).toHaveAttribute("href", LINKEDIN_URL);
    expect(linkedin).toHaveAttribute("target", "_blank");
    expect(linkedin).toHaveAttribute("aria-label", "LinkedIn de Policlínica Privada Gascón");
  });
});
