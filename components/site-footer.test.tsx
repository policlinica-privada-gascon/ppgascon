import { render, screen, within } from "@testing-library/react";
import { SiteFooter } from "@/components/site-footer";
import { LINKEDIN_URL, PHONES, WHATSAPP } from "@/lib/contact";
import { testIds } from "@/lib/test-ids";

describe("SiteFooter", () => {
  it("expone inicio, teléfono, WhatsApp y LinkedIn", () => {
    render(<SiteFooter />);

    expect(screen.getByTestId(testIds.footerLogo)).toHaveAttribute("href", "/");

    const phone = screen.getByTestId(testIds.footerPhone);
    expect(phone).toHaveAttribute("href", PHONES[0].url);
    expect(phone).toHaveTextContent(PHONES[0].label);
    expect(phone).not.toHaveAttribute("target");

    const phone2 = screen.getByTestId(testIds.footerPhone2);
    expect(phone2).toHaveAttribute("href", PHONES[1].url);
    expect(phone2).toHaveTextContent(PHONES[1].label);

    const whatsapp = screen.getByTestId(testIds.footerWhatsapp);
    expect(whatsapp).toHaveAttribute("href", WHATSAPP.url);
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveTextContent(WHATSAPP.label);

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
