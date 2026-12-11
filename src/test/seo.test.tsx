// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "../entry-server";
import { pageLabels, TITLE_SUFFIX } from "../lib/seo-metadata";

const routes = ["/", "/difference", "/programs", "/robotics-steam", "/tuition", "/about", "/parent-resources", "/contact", "/schedule-tour", "/programs/infant-toddler", "/programs/preschool", "/programs/pre-kindergarten", "/programs/school-age", "/programs/summer-camp", "/testimonials", "/gallery", "/es"];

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
    const url = route === "/" ? "https://brentwoodchildrensacademy.com/" : `https://brentwoodchildrensacademy.com${route}/`;
    expect(head).toContain(`property="og:url" content="${url}"`);
    expect(head).toContain(`rel="canonical" href="${url}"`);
    expect(head).toContain('property="og:type" content="website"');
    expect(head).toContain('property="og:image" content="https://brentwoodchildrensacademy.com/og-image.jpg"');
    expect(head).toContain('name="twitter:card" content="summary_large_image"');
    expect(head).toContain('name="twitter:image" content="https://brentwoodchildrensacademy.com/og-image.jpg"');
  });
});
describe("page titles", () => {
  it("has a label for all 17 pages", () => {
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

describe("hreflang", () => {
  const withHreflang = ["/", "/es"];
  it.each(withHreflang)("adds en, es and x-default alternates on %s", (route) => {
    const { head } = render(route);
    expect(head).toContain('hrefLang="en" href="https://brentwoodchildrensacademy.com/"');
    expect(head).toContain('hrefLang="es" href="https://brentwoodchildrensacademy.com/es/"');
    expect(head).toContain('hrefLang="x-default" href="https://brentwoodchildrensacademy.com/"');
  });
  it.each(routes.filter((r) => !withHreflang.includes(r)))("has no hreflang on %s", (route) => {
    expect(render(route).head.toLowerCase()).not.toContain("hreflang");
  });
});
