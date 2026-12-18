export const SITE_URL = "https://brentwoodchildrensacademy.com";
export const SHARE_IMAGE_URL = `${SITE_URL}/og-image.jpg`;

export const TITLE_SUFFIX = " | Brentwood Children's Academy";

export const pageLabels: Record<string, string> = {
  "/": "Houston Daycare & Preschool",
  "/difference": "Why Families Choose Us",
  "/programs": "Childcare Programs in Houston",
  "/robotics-steam": "Robotics & STEAM in Houston",
  "/tuition": "Tuition & Workforce Solutions",
  "/about": "About Our Houston Center",
  "/parent-resources": "Parent Resources",
  "/contact": "Contact Us in Houston, TX",
  "/schedule-tour": "Schedule a Tour in Houston",
  "/programs/infant-toddler": "Infant & Toddler Care Houston",
  "/programs/preschool": "Preschool in Houston, TX",
  "/programs/pre-kindergarten": "Pre-K in Houston, TX",
  "/programs/school-age": "After-School Care in Houston",
  "/programs/summer-camp": "Summer Camp 2027 in Houston",
  "/testimonials": "Parent Reviews",
  "/affordable-daycare-workforce-solutions": "Affordable Daycare NW Houston",
  "/es": "Guardería en Houston, TX",
  "/es/la-diferencia": "La diferencia Brentwood",
  "/es/programas": "Programas de cuidado infantil",
  "/es/robotica-steam": "Robótica y STEAM en Houston",
  "/es/colegiatura": "Costos y Workforce Solutions",
  "/es/nosotros": "Sobre nuestra guardería",
  "/es/preguntas": "Recursos para padres",
  "/es/contacto": "Contáctenos en Houston, TX",
  "/es/visita": "Programe una visita, Houston",
  "/es/programas/bebes-y-ninos-pequenos": "Guardería para bebés, Houston",
  "/es/programas/preescolar": "Preescolar en Houston, TX",
  "/es/programas/pre-kinder": "Pre-kínder en Houston, TX",
  "/es/despues-de-la-escuela": "Después de clases en Houston",
  "/es/campamento-de-verano": "Campamento de verano, Houston",
  "/es/testimonios": "Opiniones de padres",
  "/es/workforce-solutions": "Guardería Workforce Solutions",
};

/** English page → its Spanish twin. Each pair gets reciprocal hreflang links. */
export const languagePairs: Record<string, string> = {
  "/": "/es",
  "/difference": "/es/la-diferencia",
  "/programs": "/es/programas",
  "/robotics-steam": "/es/robotica-steam",
  "/tuition": "/es/colegiatura",
  "/about": "/es/nosotros",
  "/parent-resources": "/es/preguntas",
  "/contact": "/es/contacto",
  "/schedule-tour": "/es/visita",
  "/programs/infant-toddler": "/es/programas/bebes-y-ninos-pequenos",
  "/programs/preschool": "/es/programas/preescolar",
  "/programs/pre-kindergarten": "/es/programas/pre-kinder",
  "/programs/school-age": "/es/despues-de-la-escuela",
  "/programs/summer-camp": "/es/campamento-de-verano",
  "/testimonials": "/es/testimonios",
  "/affordable-daycare-workforce-solutions": "/es/workforce-solutions",
};

const spanishToEnglish = Object.fromEntries(Object.entries(languagePairs).map(([en, es]) => [es, en]));

export const isSpanishPath = (path: string) => path === "/es" || path.startsWith("/es/");

/** Absolute URL with the site's trailing-slash convention. */
export const absoluteUrl = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}/`);

/** Href (trailing slash) for the same page in the other language, or that language's home page. */
export function otherLanguageHref(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (isSpanishPath(path)) {
    const en = spanishToEnglish[path] ?? "/";
    return en === "/" ? "/" : `${en}/`;
  }
  return `${languagePairs[path] ?? "/es"}/`;
}

/** en/es URLs for a page that has a twin in the other language, otherwise null. */
export function getAlternates(path: string) {
  if (languagePairs[path]) return { en: path, es: languagePairs[path] };
  if (spanishToEnglish[path]) return { en: spanishToEnglish[path], es: path };
  return null;
}

export function getPageTitle(path: string, fallback: string) {
  const label = pageLabels[path];
  if (!label) return fallback;
  return `${label}${TITLE_SUFFIX}`;
}