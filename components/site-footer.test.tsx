import { render, screen, within } from "@testing-library/react";
import { SiteFooter } from "@/components/site-footer";
import {
  LINKEDIN_URL,
  PHONE_2_LABEL,
  PHONE_2_URL,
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

    const phone2 = screen.getByTestId(testIds.footerPhone2);
    expect(phone2).toHaveAttribute("href", PHONE_2_URL);
    expect(phone2).toHaveTextContent(PHONE_2_LABEL);

    const whatsapp = screen.getByTestId(testIds.footerWhatsapp);
    expect(whatsapp).toHaveAttribute("href", WHATSAPP_URL);
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveTextContent(WHATSAPP_LABEL);

    const linkedin = screen.getByTestId(testIds.footerLinkedin);
    expect(linkedin).toHaveAttribute("href", LINKEDIN_URL);
    expect(linkedin).toHaveAttribute("target", "_blank");
    expect(linkedin).toHaveAttribute("aria-label", "LinkedIn de Policlínica Privada Gascón");

    const credit = within(screen.getByTestId(testIds.footerCredit)).getByRole("link", {
      name: "ArcGabriel",
    });
    expect(credit).toHaveAttribute("href", "https://arcgabriel.com");
    expect(credit).toHaveAttribute("target", "_blank");
  });
});
