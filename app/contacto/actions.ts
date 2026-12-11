"use server";

/**
 * Acción de servidor del formulario de contacto.
 *
 * Descarta los envíos automáticos, valida los campos, limita los intentos
 * por dirección IP y, si todo es válido, envía el correo. El estado que
 * devuelve lo consume `ContactForm`.
 */
import {
  consultationLimits,
  consultationTypes,
  QUOTE_TYPE,
  type ConsultationState,
  type PreemploymentQuote,
  type ConsultationType,
} from "@/lib/consultation";
import { looksAutomated } from "@/lib/email/bot-check";
import { clientIp } from "@/lib/email/client-ip";
import { toPlainText } from "@/lib/email/plain-text";
import { takeConsultationSlot } from "@/lib/email/rate-limit";
import { sendConsultationEmail } from "@/lib/email/send";

/** Correo con dominio. Rechaza direcciones sin punto después de la arroba. */
const emailPattern =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

/**
 * Deja el valor listo para validar: descarta lo que no es texto, quita
 * caracteres de control y recorta espacios. Un archivo adjunto llega vacío.
 */
function clean(value: FormDataEntryValue | null) {
  return typeof value === "string" ? toPlainText(value).trim() : "";
}

/** Comprueba que el tipo elegido exista entre las opciones publicadas. */
function isConsultationType(value: string): value is ConsultationType {
  return consultationTypes.some((item) => item.value === value);
}

/** Entero positivo escrito solo con dígitos. Devuelve `NaN` si no lo es. */
function parseCount(value: string) {
  return /^\d+$/.test(value) ? Number(value) : Number.NaN;
}

/** Fecha AAAA-MM-DD que existe en el calendario. */
function isCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

/** Confirmación de envío. La reciben tanto una consulta real como un bot. */
function sentState(): ConsultationState {
  return {
    status: "success",
    message: "Recibimos su consulta. Le responderemos a la brevedad.",
    fieldErrors: {},
  };
}

/**
 * Recibe el envío del formulario.
 *
 * El estado anterior no se reutiliza: cada llamada arma una respuesta nueva.
 * Nombre, correo y mensaje son obligatorios; empresa y tipo, opcionales.
 * La cotización de preocupacionales además pide empresa, puesto y cantidad
 * de postulantes.
 */
export async function sendConsultation(
  _previous: ConsultationState,
  formData: FormData,
): Promise<ConsultationState> {
  // Un envío automático recibe la misma confirmación que uno real, así el bot
  // no aprende a esquivar el filtro. No se envía nada ni se consume cupo.
  if (looksAutomated(formData)) return sentState();

  const name = clean(formData.get("name"));
  const company = clean(formData.get("company"));
  const email = clean(formData.get("email"));
  const message = clean(formData.get("message"));
  const consultationTypeValue = clean(formData.get("consultationType"));

  const fieldErrors: ConsultationState["fieldErrors"] = {};

  if (!name || name.length > consultationLimits.name) {
    fieldErrors.name = name
      ? "El nombre es demasiado largo."
      : "Ingrese su nombre y apellido.";
  }

  if (company.length > consultationLimits.company) {
    fieldErrors.company = "El nombre de la empresa es demasiado largo.";
  }

  if (
    !email ||
    email.length > consultationLimits.email ||
    !emailPattern.test(email)
  ) {
    fieldErrors.email = "Ingrese un correo electrónico válido.";
  }

  if (!message || message.length > consultationLimits.message) {
    fieldErrors.message = message
      ? "El mensaje es demasiado largo."
      : "Escriba su consulta.";
  }

  let consultationType: ConsultationType | undefined;

  // Si no hay tipo, la consulta sigue. Si hay uno y no está en la lista, se rechaza.
  if (consultationTypeValue) {
    if (isConsultationType(consultationTypeValue)) {
      consultationType = consultationTypeValue;
    } else {
      fieldErrors.consultationType = "El tipo de consulta no es válido.";
    }
  }

  // La cotización de preocupacionales pide empresa, puesto y postulantes; la
  // fecha es opcional. Con otro tipo, estos campos no se leen.
  let quote: PreemploymentQuote | undefined;

  if (consultationType === QUOTE_TYPE) {
    const position = clean(formData.get("position"));
    const applicants = parseCount(clean(formData.get("applicants")));
    const startDate = clean(formData.get("startDate"));

    if (!company && !fieldErrors.company) {
      fieldErrors.company = "Indique la empresa que solicita la cotización.";
    }

    if (!position || position.length > consultationLimits.position) {
      fieldErrors.position = position
        ? "El puesto es demasiado largo."
        : "Indique el puesto a cubrir.";
    }

    if (!Number.isInteger(applicants) || applicants < 1 || applicants > consultationLimits.applicants) {
      fieldErrors.applicants = `Indique la cantidad de postulantes, de 1 a ${consultationLimits.applicants}.`;
    }

    if (startDate && !isCalendarDate(startDate)) {
      fieldErrors.startDate = "Ingrese una fecha válida.";
    }

    quote = { position, applicants, startDate: startDate || undefined };
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Revise los datos marcados antes de enviar.",
      fieldErrors,
    };
  }

  // El cupo se consume recién cuando los datos son válidos, para no penalizar un error de carga.
  if (!takeConsultationSlot(await clientIp())) {
    return {
      status: "error",
      message:
        "Excedió el límite de intentos de envío. Vuelva a intentar en unos minutos o comuníquese por teléfono o WhatsApp.",
      fieldErrors: {},
    };
  }

  try {
    await sendConsultationEmail({
      name,
      company: company || undefined,
      email,
      message,
      consultationType,
      ...(quote ? { quote } : {}),
    });
  } catch {
    // El mensaje al visitante no incluye el detalle del fallo del correo.
    return {
      status: "error",
      message:
        "No se pudo enviar la consulta. Intente de nuevo o comuníquese por teléfono o WhatsApp.",
      fieldErrors: {},
    };
  }

  return sentState();
}
