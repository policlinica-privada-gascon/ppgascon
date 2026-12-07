/**
 * Filtro de envíos automáticos del formulario.
 *
 * Un bot suele completar todos los campos, incluido el oculto, y enviar en
 * cuanto carga la página. Una persona deja el campo oculto vacío y tarda al
 * menos unos segundos en escribir la consulta.
 */
import { botFields } from "@/lib/consultation";

/** Tiempo mínimo entre que se muestra el formulario y se envía. */
export const minFillMs = 3000;

/**
 * Indica si el envío parece automático.
 *
 * Lo es si el campo oculto trae texto, si falta la marca de inicio o no es
 * un número, o si pasó menos de `minFillMs` desde esa marca. Una marca en el
 * futuro también cuenta como automática. `now` se puede pasar en las pruebas.
 */
export function looksAutomated(formData: FormData, now = Date.now()) {
  const honeypot = formData.get(botFields.honeypot);
  if (typeof honeypot === "string" && honeypot.trim() !== "") return true;

  const startedAtValue = formData.get(botFields.startedAt);
  const startedAt =
    typeof startedAtValue === "string" && startedAtValue.trim() !== ""
      ? Number(startedAtValue)
      : Number.NaN;

  if (!Number.isFinite(startedAt)) return true;

  return now - startedAt < minFillMs;
}
