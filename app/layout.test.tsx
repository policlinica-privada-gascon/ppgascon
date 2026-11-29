import { render, screen } from "@testing-library/react";
import RootLayout from "@/app/layout";
import { testIds } from "@/lib/test-ids";

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(() => "/"),
}));

jest.mock("@/components/particle-field", () => ({
  ParticleField: () => null,
}));

describe("marco del sitio", () => {
  let errorSpy: jest.SpiedFunction<typeof console.error>;

  beforeEach(() => {
    errorSpy = jest.spyOn(console, "error").mockImplementation((...args: unknown[]) => {
      const text = args.map(String).join(" ");
      if (text.includes("<html>") || text.includes("validateDOMNesting")) {
        return;
      }
      throw new Error(text);
    });
  });

  afterEach(() => {
    errorSpy.mockRestore();
  });

  it("incluye cabecera, contenido, pie y WhatsApp", () => {
    render(
      <RootLayout params={Promise.resolve({})}>
        <p>contenido de prueba</p>
      </RootLayout>,
    );

    expect(screen.getByTestId(testIds.header)).toBeInTheDocument();
    expect(screen.getByTestId(testIds.main)).toHaveTextContent("contenido de prueba");
    expect(screen.getByTestId(testIds.footer)).toBeInTheDocument();
    expect(screen.getByTestId(testIds.whatsappFloat)).toBeInTheDocument();
  });
});
