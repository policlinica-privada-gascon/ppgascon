/** @jest-environment node */
/**
 * Pruebas de la IP del visitante.
 *
 * Las cabeceras de Next se reemplazan por un doble. Cada caso fija qué
 * valor trae `x-real-ip` y `x-forwarded-for`.
 */
import { headers as nextHeaders } from "next/headers";
import { clientIp } from "./client-ip";

jest.mock("next/headers", () => ({
  headers: jest.fn(),
}));

const headers = jest.mocked(nextHeaders) as unknown as jest.Mock;

/** Simula la lista de cabeceras que leería la función en el servidor. */
function setHeaders(values: Record<string, string | undefined>) {
  headers.mockResolvedValue({
    get(name: string) {
      return values[name] ?? null;
    },
  });
}

describe("clientIp", () => {
  beforeEach(() => {
    headers.mockReset();
  });

  it("toma el último tramo de x-forwarded-for", async () => {
    setHeaders({ "x-forwarded-for": "10.0.0.1, 2001:db8::2 " });
    await expect(clientIp()).resolves.toBe("2001:db8::2");
  });

  it("ignora x-real-ip, que el cliente puede inventar", async () => {
    setHeaders({
      "x-real-ip": "203.0.113.5",
      "x-forwarded-for": "198.51.100.9",
    });
    await expect(clientIp()).resolves.toBe("198.51.100.9");

    setHeaders({ "x-real-ip": "203.0.113.5" });
    await expect(clientIp()).resolves.toBe("local");
  });

  it("acepta el extremo de IPv4 y una IPv6 escrita en mayúsculas", async () => {
    setHeaders({ "x-forwarded-for": "255.255.255.255" });
    await expect(clientIp()).resolves.toBe("255.255.255.255");

    setHeaders({ "x-forwarded-for": "2001:DB8::1" });
    await expect(clientIp()).resolves.toBe("2001:DB8::1");
  });

  it("devuelve local cuando x-forwarded-for no trae una IP usable", async () => {
    setHeaders({});
    await expect(clientIp()).resolves.toBe("local");

    setHeaders({ "x-forwarded-for": "999.1.1.1" });
    await expect(clientIp()).resolves.toBe("local");

    setHeaders({ "x-forwarded-for": "zz:zz" });
    await expect(clientIp()).resolves.toBe("local");

    setHeaders({ "x-forwarded-for": "198.51.100.20, " });
    await expect(clientIp()).resolves.toBe("local");
  });
});
