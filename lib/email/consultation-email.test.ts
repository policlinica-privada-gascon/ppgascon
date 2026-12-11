/** @jest-environment node */
import { buildConsultationHtml, buildConsultationText } from "./consultation-email";

/** Consulta con espacios, un carácter oculto y un fragmento que parece HTML. */
const consultation = {
  name: " Ada​ Gascón ",
  email: " ada+rrhh@empresa.com ",
  message: "Primera línea.\r\n<script>alert(1)</script>",
};

describe("buildConsultationText", () => {
  it("incluye los datos limpios, la empresa, la etiqueta del tipo y el origen", () => {
    const text = buildConsultationText({
      ...consultation,
      company: "Pesquera <Sur>",
      consultationType: "medicina-laboral",
    });

    expect(text).toContain("Nombre y apellido: Ada Gascón");
    expect(text).toContain("Empresa: Pesquera <Sur>");
    expect(text).toContain("Correo electrónico: ada+rrhh@empresa.com");
    expect(text).toContain("Tipo de consulta: Medicina laboral");
    expect(text).toContain("Primera línea.\n<script>alert(1)</script>");
    expect(text).toContain("Origen: ppgascon.com");
    expect(text).not.toContain("medicina-laboral");
  });

  it("omite empresa y tipo cuando no vienen informados", () => {
    const text = buildConsultationText(consultation);

    expect(text).not.toContain("Empresa:");
    expect(text).not.toContain("Tipo de consulta");
  });
});

describe("buildConsultationHtml", () => {
  it("escapa el contenido de quien consulta y conserva los saltos como <br>", () => {
    const html = buildConsultationHtml({
      ...consultation,
      company: "Pesquera <Sur>",
      consultationType: "urgencia-ambulatoria",
    });

    expect(html).toContain("Ada Gascón");
    expect(html).toContain("Pesquera &lt;Sur&gt;");
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(html).toContain("Primera línea.<br>");
    expect(html).toContain("Urgencia médica ambulatoria");
    expect(html).toContain(`mailto:${encodeURIComponent("ada+rrhh@empresa.com")}`);
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("display:none");
    expect(html).not.toContain("<img");
  });

  it("omite las filas opcionales cuando faltan", () => {
    const html = buildConsultationHtml(consultation);

    expect(html).not.toContain("Empresa");
    expect(html).not.toContain("Tipo de consulta");
  });

  it("incluye el isotipo con la dirección escapada", () => {
    const html = buildConsultationHtml(consultation, `https://cdn.example/mark.png?a=1&b="x"`);

    expect(html).toContain('src="https://cdn.example/mark.png?a=1&amp;b=&quot;x&quot;"');
  });

describe("cotización de preocupacionales", () => {
  const quote = {
    ...consultation,
    company: "Pesquera del Sur",
    consultationType: "preocupacionales" as const,
    quote: { position: "Operario <planta>", applicants: 12, startDate: "2027-02-01" },
  };

  it("suma puesto, postulantes y fecha al texto plano", () => {
    const text = buildConsultationText(quote);

    expect(text).toContain("Tipo de consulta: Cotizar exámenes preocupacionales");
    expect(text).toContain("Puesto: Operario <planta>");
    expect(text).toContain("Cantidad de postulantes: 12");
    expect(text).toContain("Fecha estimada de ingreso: 01/02/2027");
  });

  it("escapa los datos de la cotización en el HTML y omite la fecha si falta", () => {
    const html = buildConsultationHtml({
      ...quote,
      quote: { position: "Operario <planta>", applicants: 3 },
    });

    expect(html).toContain("Operario &lt;planta&gt;");
    expect(html).toContain("Cantidad de postulantes");
    expect(html).not.toContain("Fecha estimada de ingreso");
  });
});
});
