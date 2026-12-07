/** @jest-environment node */
/**
 * Pruebas del filtro de envíos automáticos.
 *
 * Cada caso arma el `FormData` con el campo oculto y la marca de inicio, y
 * fija el reloj para no depender del tiempo real.
 */
import { botFields } from "@/lib/consultation";
import { looksAutomated, minFillMs } from "./bot-check";

/** Instante fijo de las pruebas. */
const now = 1_800_000_000_000;

/** Arma el envío con el campo oculto y la marca indicados. */
function formData(fields: { honeypot?: string; startedAt?: string }) {
  const data = new FormData();
  if (fields.honeypot !== undefined) data.set(botFields.honeypot, fields.honeypot);
  if (fields.startedAt !== undefined) data.set(botFields.startedAt, fields.startedAt);
  return data;
}

describe("looksAutomated", () => {
  it("deja pasar un envío con el campo oculto vacío y tiempo suficiente", () => {
    const data = formData({ honeypot: "", startedAt: String(now - minFillMs) });
    expect(looksAutomated(data, now)).toBe(false);
  });

  it("marca como automático un campo oculto con texto", () => {
    const data = formData({
      honeypot: "https://spam.example",
      startedAt: String(now - 60_000),
    });
    expect(looksAutomated(data, now)).toBe(true);
  });

  it("ignora un campo oculto que solo trae espacios", () => {
    const data = formData({ honeypot: "   ", startedAt: String(now - 60_000) });
    expect(looksAutomated(data, now)).toBe(false);
  });

  it("marca como automático un envío más rápido que el mínimo", () => {
    const data = formData({ startedAt: String(now - minFillMs + 1) });
    expect(looksAutomated(data, now)).toBe(true);
  });

  it.each([
    ["sin marca", undefined],
    ["con marca vacía", ""],
    ["con marca que no es un número", "ayer"],
    ["con marca en el futuro", String(now + 10_000)],
  ])("marca como automático un envío %s", (_case, startedAt) => {
    expect(looksAutomated(formData({ startedAt }), now)).toBe(true);
  });
});
