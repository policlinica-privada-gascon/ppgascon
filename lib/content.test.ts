import { existsSync } from "node:fs";
import path from "node:path";
import { PERICIAS_URL } from "@/lib/contact";
import { navLinks } from "@/lib/pages";
import { serviceCards, servicePages } from "@/lib/content";
import { HOME_DESCRIPTION } from "@/lib/seo";
import { topicPages } from "@/lib/topic-pages";

function assetExists(src: string) {
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}

describe("contenido", () => {
  it("mantiene las meta descripciones entre 25 y 160 caracteres", () => {
    const descriptions = [
      HOME_DESCRIPTION,
      ...Object.values(servicePages).map((page) => page.description),
      ...Object.values(topicPages).map((page) => page.description),
    ];

    for (const description of descriptions) {
      expect(description.length).toBeGreaterThanOrEqual(25);
      expect(description.length).toBeLessThanOrEqual(160);
    }
  });

  it("hace coincidir la navegación, las fichas internas y las páginas de servicio", () => {
    const paths = Object.values(servicePages)
      .map((page) => page.path)
      .sort();
    const topicPaths = Object.values(topicPages).map((page) => page.path);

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
    ).toEqual([...paths, ...topicPaths].sort());
    // Las páginas temáticas dependen de medicina laboral y no van en la navegación.
    for (const path of topicPaths) {
      expect(navLinks.map((link) => link.href)).not.toContain(path);
    }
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

  it("completa cada página temática y enlaza páginas existentes", () => {
    const known = [
      ...Object.values(servicePages).map((page) => page.path),
      ...Object.values(topicPages).map((page) => page.path),
    ];

    for (const page of Object.values(topicPages)) {
      expect(page.metadataTitle.length).toBeLessThanOrEqual(60);
      expect(page.highlights.items).toHaveLength(3);
      expect(page.steps.items.length).toBeGreaterThan(0);
      expect(page.faq.length).toBeGreaterThan(0);
      expect(page.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(known).toContain(page.parent.path);
      expect(assetExists(page.hero.src)).toBe(true);
    }

    for (const page of Object.values(servicePages)) {
      for (const link of page.related ?? []) {
        expect(known).toContain(link.href);
      }
    }
    expect(servicePages.laboral.related?.map((link) => link.href)).toEqual([
      topicPages.preocupacionales.path,
      topicPages.art.path,
    ]);
  });
});
