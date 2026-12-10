/**
 * Dirección de quien envía el formulario.
 *
 * Sirve para el cupo de envíos. Solo corre en el servidor: las cabeceras
 * de la petición no están disponibles en el navegador.
 */
import "server-only";
import { headers } from "next/headers";

/** Cuatro grupos numéricos. El rango de cada octeto se revisa aparte. */
const ipv4 = /^(?:\d{1,3}\.){3}\d{1,3}$/;

/** Forma laxa de una IPv6. `isIp` exige además que contenga dos puntos. */
const ipv6 = /^[0-9a-f:.]{2,45}$/i;

/**
 * Elige una IP usable para identificar el intento.
 *
 * Toma el último tramo de `x-forwarded-for`. Si no trae una IP válida,
 * devuelve `local`: en desarrollo todos los envíos comparten ese mismo cupo.
 *
 * No lee `x-real-ip`: si el proxy no la reemplaza, el cliente la puede
 * inventar en cada envío y esquivar el cupo.
 */
export async function clientIp() {
  const headerList = await headers();

  // Vale el último tramo: lo agrega el proxy de Hostinger, mientras que los
  // anteriores los puede inventar el cliente.
  const forwardedIp =
    headerList.get("x-forwarded-for")?.split(",").at(-1)?.trim() ?? "";

  if (isIp(forwardedIp)) return forwardedIp;

  return "local";
}

/** Acepta una IPv4 con octetos de 0 a 255, o una IPv6 que realmente lleve `:`. */
function isIp(value: string) {
  if (ipv4.test(value)) {
    return value.split(".").every((part) => Number(part) <= 255);
  }

  return value.includes(":") && ipv6.test(value);
}
