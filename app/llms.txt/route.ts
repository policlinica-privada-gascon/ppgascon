import { buildLlmsTxt } from "@/lib/llms";

/** Resumen del sitio en Markdown para asistentes de IA. Se genera al compilar. */
export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
