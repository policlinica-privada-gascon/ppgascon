/**
 * Contrato compartido del formulario de contacto.
 *
 * Lo usan la acción de servidor, el formulario y el correo: los largos
 * máximos, los campos ocultos contra bots, los tipos de consulta y el estado.
 */

/** Tope de cada campo. El del correo sigue el largo práctico de una dirección. */
export const consultationLimits = {
  name: 120,
  company: 120,
  email: 254,
  message: 4000,
  position: 120,
  /** Tope de postulantes de una cotización. */
  applicants: 1000,
} as const;

/**
 * Campos ocultos que filtran envíos automáticos.
 *
 * `honeypot` es un campo que una persona no ve ni completa. `startedAt`
 * guarda, en milisegundos, cuándo el navegador mostró el formulario.
 */
export const botFields = {
  honeypot: "website",
  startedAt: "startedAt",
} as const;

/**
 * Opciones del tipo de consulta.
 *
 * `value` viaja en el envío y `label` es lo que ve quien consulta. El
 * formulario también permite dejarlo sin indicar.
 */
export const consultationTypes = [
  { value: "medicina-laboral", label: "Medicina laboral" },
  { value: "preocupacionales", label: "Cotizar exámenes preocupacionales" },
  { value: "programa-empresas", label: "Programa para empresas" },
  { value: "urgencia-ambulatoria", label: "Urgencia médica ambulatoria" },
  { value: "chequeos", label: "Chequeos médicos" },
  { value: "otra", label: "Otra consulta" },
] as const;

/** Valores aceptados por la acción de servidor. */
export type ConsultationType = (typeof consultationTypes)[number]["value"];

/** Etiqueta visible de un tipo, o `undefined` si no hay tipo. */
export function consultationTypeLabel(value: ConsultationType | undefined) {
  return consultationTypes.find((item) => item.value === value)?.label;
}

/** Tipo de consulta que pide los datos de la cotización de preocupacionales. */
export const QUOTE_TYPE = "preocupacionales" satisfies ConsultationType;

/** Datos de una cotización de exámenes preocupacionales. La fecha es AAAA-MM-DD. */
export type PreemploymentQuote = {
  position: string;
  applicants: number;
  startDate?: string;
};

/**
 * Datos ya validados de una consulta. Empresa y tipo pueden faltar. `quote`
 * solo viene con el tipo de cotización de preocupacionales.
 */
export type Consultation = {
  name: string;
  company?: string;
  email: string;
  message: string;
  consultationType?: ConsultationType;
  quote?: PreemploymentQuote;
};

/** Mensaje de un campo que no pasó la validación. Los ausentes están bien. */
export type ConsultationFieldErrors = {
  name?: string;
  company?: string;
  email?: string;
  message?: string;
  consultationType?: string;
  position?: string;
  applicants?: string;
  startDate?: string;
};

/**
 * Resultado que la acción devuelve al formulario.
 *
 * `idle` es el estado inicial, `success` confirma el envío y `error` cubre
 * tanto un campo inválido como un fallo del correo o del cupo.
 */
export type ConsultationState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: ConsultationFieldErrors;
};

/** Estado que recibe `useActionState` antes del primer envío. */
export const initialConsultationState: ConsultationState = {
  status: "idle",
  message: "",
  fieldErrors: {},
};
