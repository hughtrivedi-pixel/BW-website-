// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "../entry-server";
import { languagePairs, pageLabels, TITLE_SUFFIX } from "../lib/seo-metadata";

const englishRoutes = ["/", "/difference", "/programs", "/robotics-steam", "/tuition", "/about", "/parent-resources", "/contact", "/schedule-tour", "/programs/infant-toddler", "/programs/preschool", "/programs/pre-kindergarten", "/programs/school-age", "/programs/summer-camp", "/testimonials", "/affordable-daycare-workforce-solutions"];
const spanishRoutes = ["/es", "/es/la-diferencia", "/es/programas", "/es/robotica-steam", "/es/colegiatura", "/es/nosotros", "/es/preguntas", "/es/contacto", "/es/visita", "/es/programas/bebes-y-ninos-pequenos", "/es/programas/preescolar", "/es/programas/pre-kinder", "/es/despues-de-la-escuela", "/es/campamento-de-verano", "/es/testimonios", "/es/workforce-solutions"];
const routes = [...englishRoutes, ...spanishRoutes];
const abs = (r: string) => (r === "/" ? "https://brentwoodchildrensacademy.com/" : `https://brentwoodchildrensacademy.com${r}/`);

describe("prerendered route metadata", () => {
  it.each(routes)("renders complete, concise metadata for %s", (route) => {
    const { head } = render(route);
    const title = head.match(/<title[^>]*>(.*?)<\/title>/)?.[1]
      .replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&amp;/g, "&");
    expect(title).toBeDefined();
    expect(title?.length).toBeGreaterThanOrEqual(30);
    expect(title?.length).toBeLessThanOrEqual(60);
    expect(title).toBe(`${pageLabels[route]}${TITLE_SUFFIX}`);
    for (const property of ["og:title", "og:type", "og:image", "og:url"]) {
      expect(head.match(new RegExp(`property="${property}"`, "g"))).toHaveLength(1);
    }
    const url = abs(route);
    expect(head).toContain(`property="og:url" content="${url}"`);
    expect(head).toContain(`rel="canonical" href="${url}"`);
    expect(head).toContain('property="og:type" content="website"');
    expect(head).toContain('property="og:image" content="https://brentwoodchildrensacademy.com/og-image.jpg"');
    expect(head).toContain('name="twitter:card" content="summary_large_image"');
    expect(head).toContain('name="twitter:image" content="https://brentwoodchildrensacademy.com/og-image.jpg"');
    const description = head.match(/name="description" content="([^"]*)"/)?.[1] ?? "";
    expect(description.length).toBeGreaterThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(160);
  });
});

describe("page titles", () => {
  it(`has a label for all ${routes.length} pages`, () => {
    expect(Object.keys(pageLabels).sort()).toEqual([...routes].sort());
  });
  it.each(Object.entries(pageLabels))("keeps the %s title to 60 characters or fewer", (_path, label) => {
    expect(`${label}${TITLE_SUFFIX}`.length).toBeLessThanOrEqual(60);
  });
});

describe("noindex", () => {
  it("marks the 404 page noindex", () => {
    expect(render("/404").head).toContain('name="robots" content="noindex"');
  });
  it.each(routes)("does not mark %s noindex", (route) => {
    expect(render(route).head).not.toContain("noindex");
  });
});

describe("page language", () => {
  it.each(spanishRoutes)("marks %s as Spanish", (route) => {
    expect(render(route).head).toContain('property="og:locale" content="es_US"');
  });
});

describe("hreflang", () => {
  const pairs = Object.entries(languagePairs);
  it.each(pairs)("links %s and %s to each other", (en, es) => {
    for (const route of [en, es]) {
      const { head } = render(route);
      expect(head).toContain(`hrefLang="en" href="${abs(en)}"`);
      expect(head).toContain(`hrefLang="es" href="${abs(es)}"`);
      expect(head).toContain(`hrefLang="x-default" href="${abs(en)}"`);
    }
  });
  const paired = new Set(pairs.flat());
  it.each(routes.filter((r) => !paired.has(r)))("has no hreflang on unpaired %s", (route) => {
    expect(render(route).head.toLowerCase()).not.toContain("hreflang");
  });
  it("pairs every Spanish page", () => {
    expect(spanishRoutes.every((r) => paired.has(r))).toBe(true);
  });
});
