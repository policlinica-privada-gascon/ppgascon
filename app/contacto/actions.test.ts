/** @jest-environment node */
import { botFields, consultationLimits, initialConsultationState } from "@/lib/consultation";
import { clientIp } from "@/lib/email/client-ip";
import { sendConsultationEmail } from "@/lib/email/send";
import { sendConsultation } from "./actions";

jest.mock("@/lib/email/send", () => ({ sendConsultationEmail: jest.fn() }));
jest.mock("@/lib/email/client-ip", () => ({ clientIp: jest.fn() }));

const send = jest.mocked(sendConsultationEmail);
const ipOf = jest.mocked(clientIp);

const sent = {
  status: "success",
  message: "Recibimos su consulta. Le responderemos a la brevedad.",
  fieldErrors: {},
};

/** Datos que pasan todas las validaciones. Cada caso parte de aquí y cambia un campo. */
const valid = {
  name: "Ada Gascón",
  company: "Pesquera del Sur",
  email: "ada@empresa.com",
  message: "Necesitamos exámenes preocupacionales para 20 personas.",
  consultationType: "medicina-laboral",
};

/** Arma el envío como lo deja una persona: campo trampa vacío y formulario abierto hace un minuto. */
function formData(fields: Record<string, string>) {
  const data = new FormData();
  data.set(botFields.honeypot, "");
  data.set(botFields.startedAt, String(Date.now() - 60_000));
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

function emailOfLength(length: number) {
  const domain = "@empresa.com";
  return `${"a".repeat(length - domain.length)}${domain}`;
}

describe("sendConsultation", () => {
  let ip = 0;

  beforeEach(() => {
    // Cada prueba usa otra IP para no arrastrar el cupo de la anterior.
    ip += 1;
    send.mockReset();
    send.mockResolvedValue(undefined);
    ipOf.mockReset();
    ipOf.mockResolvedValue(`198.51.100.${ip}`);
  });

  it.each([
    ["con el campo trampa completo", { [botFields.honeypot]: "https://spam.example" }],
    ["enviado al instante", { [botFields.startedAt]: String(Date.now()) }],
    ["sin marca de inicio", { [botFields.startedAt]: "" }],
  ])("confirma sin enviar ni consumir cupo un envío automático %s", async (_case, botValues) => {
    const result = await sendConsultation(
      initialConsultationState,
      formData({ ...valid, ...botValues }),
    );

    expect(result).toEqual(sent);
    expect(ipOf).not.toHaveBeenCalled();
    expect(send).not.toHaveBeenCalled();
  });

  it("pide los campos obligatorios y no llega a enviar", async () => {
    const result = await sendConsultation(
      initialConsultationState,
      formData({ name: "   ", company: "", email: "", message: "​", consultationType: "" }),
    );

    expect(result).toEqual({
      status: "error",
      message: "Revise los datos marcados antes de enviar.",
      fieldErrors: {
        name: "Ingrese su nombre y apellido.",
        email: "Ingrese un correo electrónico válido.",
        message: "Escriba su consulta.",
      },
    });
    expect(ipOf).not.toHaveBeenCalled();
    expect(send).not.toHaveBeenCalled();
  });

  it("rechaza un nombre que no llega como texto", async () => {
    const data = formData({ email: valid.email, message: valid.message });
    data.set("name", new File(["Ada"], "ada.txt"));

    const result = await sendConsultation(initialConsultationState, data);

    expect(result.fieldErrors.name).toBe("Ingrese su nombre y apellido.");
    expect(send).not.toHaveBeenCalled();
  });

  it("marca los campos que superan el límite y el correo sin dominio", async () => {
    const result = await sendConsultation(
      initialConsultationState,
      formData({
        ...valid,
        name: "A".repeat(consultationLimits.name + 1),
        company: "E".repeat(consultationLimits.company + 1),
        email: "ada@empresa",
        message: "M".repeat(consultationLimits.message + 1),
      }),
    );

    expect(result.status).toBe("error");
    expect(result.fieldErrors).toEqual({
      name: "El nombre es demasiado largo.",
      company: "El nombre de la empresa es demasiado largo.",
      email: "Ingrese un correo electrónico válido.",
      message: "El mensaje es demasiado largo.",
    });
    expect(send).not.toHaveBeenCalled();
  });

  it("rechaza un tipo de consulta desconocido", async () => {
    const result = await sendConsultation(
      initialConsultationState,
      formData({ ...valid, consultationType: "desconocido" }),
    );

    expect(result.fieldErrors.consultationType).toBe("El tipo de consulta no es válido.");
    expect(send).not.toHaveBeenCalled();
  });

  it("rechaza un correo que supera el largo permitido", async () => {
    const result = await sendConsultation(
      initialConsultationState,
      formData({ ...valid, email: emailOfLength(consultationLimits.email + 1) }),
    );

    expect(result.fieldErrors.email).toBe("Ingrese un correo electrónico válido.");
    expect(send).not.toHaveBeenCalled();
  });

  it("envía la consulta con el texto limpio", async () => {
    const result = await sendConsultation(
      initialConsultationState,
      formData({
        name: "  Ada​ Gascón  ",
        company: "  Pesquera\u0000 del Sur ",
        email: "  ada@empresa.com  ",
        message: "  una\r\nlínea\u0000  ",
        consultationType: "chequeos",
      }),
    );

    expect(result).toEqual(sent);
    expect(send).toHaveBeenCalledWith({
      name: "Ada Gascón",
      company: "Pesquera del Sur",
      email: "ada@empresa.com",
      message: "una\nlínea",
      consultationType: "chequeos",
    });
  });

  it("acepta el formulario en el límite de cada campo, sin empresa ni tipo", async () => {
    const result = await sendConsultation(
      initialConsultationState,
      formData({
        name: "A".repeat(consultationLimits.name),
        email: emailOfLength(consultationLimits.email),
        message: "M".repeat(consultationLimits.message),
      }),
    );

    expect(result.status).toBe("success");
    expect(send).toHaveBeenCalledWith({
      name: "A".repeat(consultationLimits.name),
      company: undefined,
      email: emailOfLength(consultationLimits.email),
      message: "M".repeat(consultationLimits.message),
      consultationType: undefined,
    });
  });

  it("corta el envío cuando la IP agotó los dos intentos de la ventana", async () => {
    ipOf.mockResolvedValue("203.0.113.77");
    const fields = formData(valid);

    await sendConsultation(initialConsultationState, fields);
    await sendConsultation(initialConsultationState, fields);
    const blocked = await sendConsultation(initialConsultationState, fields);

    expect(blocked).toEqual({
      status: "error",
      message:
        "Excedió el límite de intentos de envío. Vuelva a intentar en unos minutos o comuníquese por teléfono o WhatsApp.",
      fieldErrors: {},
    });
    expect(send).toHaveBeenCalledTimes(2);
  });

  it("responde con un mensaje genérico cuando el envío falla", async () => {
    send.mockRejectedValue(new Error("smtp secret"));

    const result = await sendConsultation(initialConsultationState, formData(valid));

    expect(result).toEqual({
      status: "error",
      message:
        "No se pudo enviar la consulta. Intente de nuevo o comuníquese por teléfono o WhatsApp.",
      fieldErrors: {},
    });
    expect(result.message).not.toContain("smtp secret");
  });
});
