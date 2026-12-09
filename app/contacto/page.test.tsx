import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { sendConsultation } from "@/app/contacto/actions";
import ContactoPage, { metadata } from "@/app/contacto/page";
import { EMAIL_URL, PHONE_2_URL, PHONE_URL, WHATSAPP_URL } from "@/lib/contact";
import { botFields, consultationTypes } from "@/lib/consultation";
import { testIds } from "@/lib/test-ids";

jest.mock("@/app/contacto/actions", () => ({ sendConsultation: jest.fn() }));

const action = jest.mocked(sendConsultation);

describe("contacto", () => {
  beforeEach(() => {
    action.mockReset();
  });

  it("muestra el formulario, las otras vías y los metadatos de la página", () => {
    render(<ContactoPage />);

    expect(
      within(screen.getByTestId(testIds.contactHero)).getByRole("heading", {
        level: 1,
        name: "Envíenos su consulta",
      }),
    ).toBeInTheDocument();

    const form = screen.getByTestId(testIds.contactForm);
    expect(within(form).getByLabelText("Nombre y apellido")).toBeRequired();
    expect(within(form).getByLabelText("Correo electrónico")).toHaveAttribute("type", "email");
    expect(within(form).getByLabelText("Mensaje")).toBeRequired();
    expect(within(form).getByLabelText(/Empresa/)).not.toBeRequired();

    const type = within(form).getByLabelText(/Tipo de consulta/);
    expect(within(type).getAllByRole("option").map((option) => option.textContent)).toEqual([
      "Sin indicar",
      ...consultationTypes.map((item) => item.label),
    ]);

    // El campo trampa queda fuera del orden de tabulación y de los lectores de pantalla.
    const honeypot = form.querySelector(`input[name="${botFields.honeypot}"]`);
    expect(honeypot).toHaveAttribute("tabindex", "-1");
    expect(honeypot?.closest("[aria-hidden='true']")).not.toBeNull();
    expect(form.querySelector(`input[name="${botFields.startedAt}"]`)).toHaveAttribute(
      "type",
      "hidden",
    );

    expect(screen.getByTestId(testIds.contactPhone)).toHaveAttribute("href", PHONE_URL);
    expect(screen.getByTestId(testIds.contactPhone2)).toHaveAttribute("href", PHONE_2_URL);
    expect(screen.getByTestId(testIds.contactWhatsapp)).toHaveAttribute("href", WHATSAPP_URL);
    expect(screen.getByTestId(testIds.contactWhatsapp)).toHaveAttribute("target", "_blank");
    expect(screen.getByTestId(testIds.contactEmail)).toHaveAttribute("href", EMAIL_URL);
    expect(screen.getByTestId(testIds.contactDetails)).toHaveTextContent("Gascón 1622");

    expect(metadata).toMatchObject({
      title: "Contacto",
      alternates: { canonical: "/contacto" },
      openGraph: { url: "/contacto" },
    });

    const data = JSON.parse(
      document.querySelector('script[type="application/ld+json"]')?.textContent ?? "",
    );
    expect(data["@graph"]).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          "@type": "ContactPage",
          url: "https://ppgascon.com/contacto",
        }),
        expect.objectContaining({ "@type": "BreadcrumbList" }),
      ]),
    );
  });

  it("muestra los errores por campo que devuelve la acción", async () => {
    action.mockResolvedValue({
      status: "error",
      message: "Revise los datos marcados antes de enviar.",
      fieldErrors: { email: "Ingrese un correo electrónico válido." },
    });
    render(<ContactoPage />);

    fireEvent.submit(screen.getByTestId(testIds.contactForm));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Revise los datos marcados antes de enviar.",
    );
    const email = screen.getByLabelText("Correo electrónico");
    expect(email).toHaveAttribute("aria-invalid", "true");
    expect(email).toHaveAttribute("aria-describedby", "email-error");
    expect(screen.getByTestId("contact-email-error")).toHaveTextContent(
      "Ingrese un correo electrónico válido.",
    );
  });

  it("confirma el envío con un estado accesible", async () => {
    action.mockResolvedValue({
      status: "success",
      message: "Recibimos su consulta. Le responderemos a la brevedad.",
      fieldErrors: {},
    });
    render(<ContactoPage />);

    fireEvent.submit(screen.getByTestId(testIds.contactForm));

    await waitFor(() =>
      expect(screen.getByTestId(testIds.contactStatus)).toHaveAttribute("role", "status"),
    );
    expect(screen.getByTestId(testIds.contactSubmit)).toHaveTextContent("Enviar consulta");
  });
});
