import { Helmet } from "react-helmet-async";
import { absoluteUrl, getAlternates, getPageTitle, isSpanishPath, SHARE_IMAGE_URL } from "@/lib/seo-metadata";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}

/**
 * Page language and hreflang links come from the path: /es pages are Spanish, and any page
 * listed in languagePairs gets reciprocal en / es / x-default links to its twin.
 */
const Seo = ({ title, description, path, noindex = false }: SeoProps) => {
  const url = absoluteUrl(path);
  const pageTitle = getPageTitle(path, title);
  const lang = isSpanishPath(path) ? "es" : "en";
  const alternates = noindex ? null : getAlternates(path);
  return (
    <Helmet>
      <html lang={lang} />
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      <link rel="canonical" href={url} />
      {alternates && <link rel="alternate" hrefLang="en" href={absoluteUrl(alternates.en)} />}
      {alternates && <link rel="alternate" hrefLang="es" href={absoluteUrl(alternates.es)} />}
      {alternates && <link rel="alternate" hrefLang="x-default" href={absoluteUrl(alternates.en)} />}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={lang === "es" ? "es_US" : "en_US"} />
      <meta property="og:image" content={SHARE_IMAGE_URL} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={SHARE_IMAGE_URL} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};

export default Seo;
