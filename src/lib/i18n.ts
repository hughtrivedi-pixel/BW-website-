import { useLocation } from "react-router-dom";
import { isSpanishPath, languagePairs } from "@/lib/seo-metadata";

export type Lang = "en" | "es";

const trimSlash = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

/**
 * Turns an English site link into the same link for `lang`.
 * "/schedule-tour/#form" → "/es/visita/#form" in Spanish; links with no Spanish twin
 * (and anything that is not a site path) are returned unchanged.
 */
export function localizePath(href: string, lang: Lang): string {
  if (lang === "en" || !href.startsWith("/")) return href;
  const match = href.match(/^([^?#]*)(.*)$/);
  const pathPart = match?.[1] ?? href;
  const rest = match?.[2] ?? "";
  const path = trimSlash(pathPart);
  const twin = languagePairs[path];
  if (!twin) return href;
  const slash = pathPart.length > 1 && pathPart.endsWith("/") ? "/" : "";
  return `${twin}${twin === "/es" && !slash ? "/" : slash}${rest}`;
}

/**
 * Language helpers for a page or component shared by the English and Spanish sites.
 * - lang: "en" on English pages, "es" on /es pages
 * - lp(href): localize an English link
 * - pagePath(enPath): this page's own path (the Spanish twin on /es pages), for <Seo path>
 */
export function useI18n() {
  const { pathname } = useLocation();
  const lang: Lang = isSpanishPath(trimSlash(pathname)) ? "es" : "en";
  return {
    lang,
    isEs: lang === "es",
    lp: (href: string) => localizePath(href, lang),
    pagePath: (enPath: string) => (lang === "es" ? languagePairs[enPath] ?? enPath : enPath),
  };
}
