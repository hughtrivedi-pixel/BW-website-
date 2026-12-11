import { Helmet } from "react-helmet-async";
import { getPageTitle, SHARE_IMAGE_URL, SITE_URL } from "@/lib/seo-metadata";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  /** Page language for <html lang>. Defaults to English. */
  lang?: "en" | "es";
  /** Adds the English/Spanish hreflang links (homepage and /es only). */
  hreflang?: boolean;
}

const Seo = ({ title, description, path, noindex = false, lang = "en", hreflang = false }: SeoProps) => {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}/`;
  const pageTitle = getPageTitle(path, title);
  return (
    <Helmet>
      <html lang={lang} />
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      <link rel="canonical" href={url} />
      {hreflang && <link rel="alternate" hrefLang="en" href={`${SITE_URL}/`} />}
      {hreflang && <link rel="alternate" hrefLang="es" href={`${SITE_URL}/es/`} />}
      {hreflang && <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/`} />}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={SHARE_IMAGE_URL} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={SHARE_IMAGE_URL} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};

export default Seo;
