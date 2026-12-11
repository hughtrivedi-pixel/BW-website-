export const SITE_URL = "https://brentwoodchildrensacademy.com";
export const SHARE_IMAGE_URL = `${SITE_URL}/assets/hero-children-CGjjcDXs.jpg`;

export const TITLE_SUFFIX = " | Brentwood Children's Academy";

export const pageLabels: Record<string, string> = {
  "/": "Houston Daycare & Preschool",
  "/difference": "Why Families Choose Us",
  "/programs": "Childcare Programs in Houston",
  "/robotics-steam": "Robotics & STEAM in Houston",
  "/tuition": "Tuition & Rates in Houston",
  "/about": "About Our Houston Center",
  "/parent-resources": "Parent Resources",
  "/contact": "Contact Us in Houston, TX",
  "/schedule-tour": "Schedule a Tour in Houston",
  "/programs/infant-toddler": "Infant & Toddler Care Houston",
  "/programs/preschool": "Preschool in Houston, TX",
  "/programs/pre-kindergarten": "Pre-K in Houston, TX",
  "/programs/school-age": "After-School Care in Houston",
  "/programs/summer-camp": "Summer Camp in Houston, TX",
  "/testimonials": "Parent Reviews",
  "/gallery": "Photo Gallery",
  "/es": "Guardería en Houston, TX",
};

export function getPageTitle(path: string, fallback: string) {
  const label = pageLabels[path];
  if (!label) return fallback;
  return `${label}${TITLE_SUFFIX}`;
}