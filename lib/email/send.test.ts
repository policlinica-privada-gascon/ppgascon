/** @jest-environment node */
import { readFileSync } from "node:fs";
import nodemailer from "nodemailer";
import { SITE_NAME } from "@/lib/site";
import { sendConsultationEmail } from "./send";

jest.mock("nodemailer", () => ({
  __esModule: true,
  default: { createTransport: jest.fn() },
}));

jest.mock("node:fs", () => ({
  readFileSync: jest.fn(),
}));

const createTransport = jest.mocked(nodemailer.createTransport) as unknown as jest.Mock;
const readFile = jest.mocked(readFileSync) as unknown as jest.Mock;
const sendMail = jest.fn();

/** Las tres variables que el envío exige. Si falta una, no se abre el SMTP. */
const requiredEnv = ["SMTP_USER", "SMTP_PASS", "CONTACT_TO_EMAIL"] as const;
const envNames = [...requiredEnv, "SMTP_HOST", "SMTP_PORT"] as const;
const originalEnv = Object.fromEntries(envNames.map((name) => [name, process.env[name]]));

const consultation = {
  name: "  Ana​\nLópez  ",
  email: "ana@empresa.com",
  message: "Exámenes preocupacionales para 20 personas.",
  consultationType: "medicina-laboral" as const,
};

/** Deja las obligatorias listas, borra las opcionales y aplica los cambios del caso. */
function setEnv(overrides: Partial<Record<(typeof envNames)[number], string | undefined>> = {}) {
  process.env.SMTP_USER = " formulario@ppgascon.com ";
  process.env.SMTP_PASS = "clave-de-prueba";
  process.env.CONTACT_TO_EMAIL = "  buzon@example.com  ";
  delete process.env.SMTP_HOST;
  delete process.env.SMTP_PORT;

  for (const [name, value] of Object.entries(overrides)) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
}

describe("sendConsultationEmail", () => {
  beforeEach(() => {
    sendMail.mockReset();
    createTransport.mockReset();
    readFile.mockReset();
    sendMail.mockResolvedValue({ messageId: "<1@ppgascon.com>" });
    createTransport.mockReturnValue({ sendMail });
    readFile.mockReturnValue(Buffer.from("png"));
  });

  afterAll(() => {
    for (const name of envNames) {
      const value = originalEnv[name];
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });

  it("usa el SMTP de Hostinger con SSL cuando no se indica servidor ni puerto", async () => {
    setEnv();

    await sendConsultationEmail(consultation);

    expect(createTransport).toHaveBeenCalledWith({
      host: "smtp.hostinger.com",
      name: "ppgascon.com",
      port: 465,
      secure: true,
      auth: { user: "formulario@ppgascon.com", pass: "clave-de-prueba" },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 10_000,
    });
  });

  it("respeta el servidor y el puerto configurados, con STARTTLS fuera del 465", async () => {
    setEnv({ SMTP_HOST: " smtp.example.com ", SMTP_PORT: "587" });

    await sendConsultationEmail(consultation);

    expect(createTransport).toHaveBeenCalledWith(
      expect.objectContaining({ host: "smtp.example.com", port: 587, secure: false }),
    );
  });

  it("vuelve al puerto 465 si el configurado no es un número válido", async () => {
    setEnv({ SMTP_PORT: "abc" });

    await sendConsultationEmail(consultation);

    expect(createTransport).toHaveBeenCalledWith(
      expect.objectContaining({ port: 465, secure: true }),
    );
  });

  it("envía desde la casilla autenticada, con respuesta al consultante, asunto normalizado e isotipo", async () => {
    setEnv();

    await sendConsultationEmail(consultation);

    expect(readFile).toHaveBeenCalledWith(expect.stringMatching(/app[\\/]icon\.png$/));
    expect(sendMail).toHaveBeenCalledWith({
      from: { name: SITE_NAME, address: "formulario@ppgascon.com" },
      to: "buzon@example.com",
      replyTo: "ana@empresa.com",
      subject: "Consulta de Ana López — ppgascon.com",
      html: expect.stringContaining("cid:mark-ppg"),
      text: expect.stringContaining("Exámenes preocupacionales para 20 personas."),
      attachments: [
        {
          filename: "mark-ppg.png",
          content: Buffer.from("png"),
          contentType: "image/png",
          cid: "mark-ppg",
        },
      ],
    });
  });

  it("identifica en el asunto una cotización de preocupacionales", async () => {
    setEnv();

    await sendConsultationEmail({
      ...consultation,
      consultationType: "preocupacionales",
      quote: { position: "Operario", applicants: 5 },
    });

    expect(sendMail.mock.calls[0][0].subject).toBe(
      "Cotización de preocupacionales de Ana López — ppgascon.com",
    );
  });

  it("arma el correo sin adjunto cuando el isotipo no se puede leer", async () => {
    setEnv();
    readFile.mockImplementation(() => {
      throw new Error("ENOENT");
    });

    await sendConsultationEmail(consultation);

    const payload = sendMail.mock.calls[0][0];
    expect(payload.attachments).toBeUndefined();
    expect(payload.html).not.toContain("cid:mark-ppg");
    expect(payload.text).toContain("Tipo de consulta: Medicina laboral");
  });

  it.each(requiredEnv)("falla si falta %s y no abre el SMTP", async (name) => {
    setEnv({ [name]: undefined });

    await expect(sendConsultationEmail(consultation)).rejects.toThrow(
      "Falta la configuración de correo.",
    );
    expect(createTransport).not.toHaveBeenCalled();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it.each(["SMTP_USER", "CONTACT_TO_EMAIL"] as const)(
    "trata %s en blanco como configuración ausente",
    async (name) => {
      setEnv({ [name]: "   " });

      await expect(sendConsultationEmail(consultation)).rejects.toThrow(
        "Falta la configuración de correo.",
      );
      expect(sendMail).not.toHaveBeenCalled();
    },
  );

  it("propaga el error del servidor SMTP", async () => {
    setEnv();
    sendMail.mockRejectedValue(new Error("535 Authentication failed"));

    await expect(sendConsultationEmail(consultation)).rejects.toThrow(
      "535 Authentication failed",
    );
  });
});
