import { existsSync } from "node:fs";
import path from "node:path";
import { PERICIAS_URL } from "@/lib/contact";
import { navLinks } from "@/lib/pages";
import { serviceCards, servicePages } from "@/lib/content";

function assetExists(src: string) {
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}

describe("contenido", () => {
  it("hace coincidir la navegación, las fichas internas y las páginas de servicio", () => {
    const paths = Object.values(servicePages)
      .map((page) => page.path)
      .sort();

    expect(
      navLinks
        .map((link) => link.href)
        .filter((href) => href !== "/contacto")
        .sort(),
    ).toEqual(paths);
    expect(
      serviceCards
        .filter((card) => !card.external)
        .map((card) => card.href)
        .sort(),
    ).toEqual(paths);
    expect(serviceCards.filter((card) => card.external)).toEqual([
      expect.objectContaining({ href: PERICIAS_URL, external: true }),
    ]);
  });

  it("completa cada página de servicio y apunta a una foto existente", () => {
    for (const page of Object.values(servicePages)) {
      expect(page.title.trim()).not.toBe("");
      expect(page.metadataTitle.trim()).not.toBe("");
      expect(page.description.trim()).not.toBe("");
      expect(page.closing.trim()).not.toBe("");
      expect(page.groups.length).toBeGreaterThan(0);
      expect(page.items.left.length + page.items.right.length).toBeGreaterThan(0);
      expect([341, 335, 242]).toContain(page.detail.height);
      expect(assetExists(page.hero.src)).toBe(true);
      expect(assetExists(page.detail.src)).toBe(true);
    }
  });
});
