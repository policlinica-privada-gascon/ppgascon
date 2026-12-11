"use client";

/**
 * Formulario de contacto.
 *
 * Corre en el navegador para mostrar el envío en curso y los errores de cada
 * campo. La validación y el correo los resuelve `sendConsultation`.
 */
import { useActionState, useEffect, useRef, useState } from "react";
import { sendConsultation } from "@/app/contacto/actions";
import {
  botFields,
  consultationLimits,
  consultationTypes,
  initialConsultationState,
  QUOTE_TYPE,
  type ConsultationFieldErrors,
  type ConsultationType,
} from "@/lib/consultation";
import { testIds } from "@/lib/test-ids";

const fieldClass =
  "mt-2 w-full rounded-button border border-line bg-white px-4 py-3 text-sm leading-[1.5] text-ink transition-colors duration-300 placeholder:text-ink-muted hover:border-brand/40 aria-invalid:border-danger";

const labelClass = "block text-sm leading-[1.4] font-semibold text-ink";

function FieldError({
  field,
  errors,
}: {
  field: keyof ConsultationFieldErrors;
  errors: ConsultationFieldErrors;
}) {
  const message = errors[field];
  if (!message) return null;

  return (
    <p
      id={`${field}-error`}
      data-testid={`contact-${field}-error`}
      className="mt-2 text-xs leading-[1.5] text-danger"
    >
      {message}
    </p>
  );
}

function invalidProps(field: keyof ConsultationFieldErrors, errors: ConsultationFieldErrors) {
  return errors[field]
    ? { "aria-invalid": true as const, "aria-describedby": `${field}-error` }
    : {};
}

/**
 * Campos de la consulta y el resultado del envío.
 *
 * `noValidate` deja la revisión a la acción de servidor, que devuelve un
 * mensaje por campo. Empresa y tipo de consulta pueden quedar vacíos, salvo
 * en la cotización de preocupacionales, que además pide puesto, cantidad de
 * postulantes y fecha estimada. `defaultType` deja elegido un tipo.
 */
export function ContactForm({ defaultType }: { defaultType?: ConsultationType } = {}) {
  const [state, formAction, pending] = useActionState(
    sendConsultation,
    initialConsultationState,
  );
  const [type, setType] = useState<string>(defaultType ?? "");
  const startedAtRef = useRef<HTMLInputElement>(null);
  const errors = state.fieldErrors;
  const isQuote = type === QUOTE_TYPE;
  const optional = <span className="font-normal text-ink-muted">(opcional)</span>;

  // Marca cuándo el formulario quedó listo en el navegador. Se guarda como
  // valor por defecto para que sobreviva al reinicio del form tras un envío.
  useEffect(() => {
    if (startedAtRef.current) {
      startedAtRef.current.defaultValue = String(Date.now());
    }
  }, []);

  return (
    <form
      action={formAction}
      data-testid={testIds.contactForm}
      className="relative flex flex-col gap-5"
      noValidate
    >
      {/* Filtro de bots: una persona no ve este campo ni lo alcanza con el teclado. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={botFields.honeypot}>Sitio web</label>
        <input
          id={botFields.honeypot}
          name={botFields.honeypot}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>
      {/* Sin `defaultValue`: si React lo controlara, el reinicio tras un envío borraría la marca. */}
      <input ref={startedAtRef} type="hidden" name={botFields.startedAt} />

      <div className="grid gap-5 nav:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Nombre y apellido
          </label>
          <input
            id="name"
            name="name"
            data-testid="contact-name"
            type="text"
            autoComplete="name"
            required
            maxLength={consultationLimits.name}
            className={fieldClass}
            {...invalidProps("name", errors)}
          />
          <FieldError field="name" errors={errors} />
        </div>

        <div>
          <label htmlFor="company" className={labelClass}>
            Empresa {isQuote ? null : optional}
          </label>
          <input
            id="company"
            name="company"
            data-testid="contact-company"
            type="text"
            autoComplete="organization"
            required={isQuote}
            maxLength={consultationLimits.company}
            className={fieldClass}
            {...invalidProps("company", errors)}
          />
          <FieldError field="company" errors={errors} />
        </div>
      </div>

      <div className="grid gap-5 nav:grid-cols-2">
        <div>
          <label htmlFor="email" className={labelClass}>
            Correo electrónico
          </label>
          <input
            id="email"
            name="email"
            data-testid="contact-email"
            type="email"
            autoComplete="email"
            required
            maxLength={consultationLimits.email}
            className={fieldClass}
            {...invalidProps("email", errors)}
          />
          <FieldError field="email" errors={errors} />
        </div>

        {/* Opcional. "Sin indicar" envía un valor vacío y la acción lo acepta. */}
        <div>
          <label htmlFor="consultationType" className={labelClass}>
            Tipo de consulta {optional}
          </label>
          <select
            id="consultationType"
            name="consultationType"
            data-testid="contact-type"
            value={type}
            onChange={(event) => setType(event.target.value)}
            className={fieldClass}
            {...invalidProps("consultationType", errors)}
          >
            <option value="">Sin indicar</option>
            {consultationTypes.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <FieldError field="consultationType" errors={errors} />
        </div>
      </div>

      {isQuote ? (
        <div className="grid items-end gap-5 nav:grid-cols-3" data-testid="contact-quote-fields">
          <div>
            <label htmlFor="position" className={labelClass}>
              Puesto a cubrir
            </label>
            <input
              id="position"
              name="position"
              data-testid="contact-position"
              type="text"
              required
              maxLength={consultationLimits.position}
              className={fieldClass}
              {...invalidProps("position", errors)}
            />
            <FieldError field="position" errors={errors} />
          </div>

          <div>
            <label htmlFor="applicants" className={labelClass}>
              Cantidad de postulantes
            </label>
            <input
              id="applicants"
              name="applicants"
              data-testid="contact-applicants"
              type="number"
              inputMode="numeric"
              required
              min={1}
              max={consultationLimits.applicants}
              step={1}
              className={fieldClass}
              {...invalidProps("applicants", errors)}
            />
            <FieldError field="applicants" errors={errors} />
          </div>

          <div>
            <label htmlFor="startDate" className={labelClass}>
              Fecha estimada de ingreso {optional}
            </label>
            <input
              id="startDate"
              name="startDate"
              data-testid="contact-start-date"
              type="date"
              className={fieldClass}
              {...invalidProps("startDate", errors)}
            />
            <FieldError field="startDate" errors={errors} />
          </div>
        </div>
      ) : null}

      <div>
        <label htmlFor="message" className={labelClass}>
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          data-testid="contact-message"
          required
          rows={6}
          maxLength={consultationLimits.message}
          placeholder={
            isQuote
              ? "Actividad de la empresa, tareas del puesto y cualquier dato útil para la cotización."
              : "Cuéntenos qué necesita: servicio, cantidad de personas o empresa, y el mejor horario para responderle."
          }
          className={`${fieldClass} min-h-36 resize-y`}
          {...invalidProps("message", errors)}
        />
        <FieldError field="message" errors={errors} />
      </div>

      <p className="text-xs leading-[1.5] text-ink-muted">
        Usamos estos datos solo para responder su consulta. No envíe información
        clínica sensible por este medio.
      </p>

      {/* Alerta si falló; estado si la consulta salió. No se anuncia mientras no hay mensaje. */}
      {state.message ? (
        <p
          role={state.status === "error" ? "alert" : "status"}
          data-testid={testIds.contactStatus}
          className={`rounded-button px-4 py-3 text-sm leading-[1.5] ${
            state.status === "error"
              ? "border border-danger/30 bg-danger/5 text-danger"
              : "bg-hero font-semibold text-brand-deep"
          }`}
        >
          {state.message}
        </p>
      ) : null}

      <div>
        <button
          type="submit"
          data-testid={testIds.contactSubmit}
          disabled={pending}
          className="btn-primary inline-flex cursor-pointer items-center rounded-button px-5 py-[14px] font-sans text-sm leading-none font-bold text-white disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Enviando…" : isQuote ? "Solicitar cotización" : "Enviar consulta"}
        </button>
      </div>
    </form>
  );
}
