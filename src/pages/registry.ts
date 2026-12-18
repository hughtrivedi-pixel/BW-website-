import { matchRoutes } from "react-router-dom";
import { lazyPage, type PageComponent } from "@/lib/lazy-page";

const Index = lazyPage("Index", () => import("./Index"));
const Programs = lazyPage("Programs", () => import("./Programs"));
const ProgramDetail = lazyPage("ProgramDetail", () => import("./ProgramDetail"));
const Difference = lazyPage("Difference", () => import("./Difference"));
const Tuition = lazyPage("Tuition", () => import("./Tuition"));
const ScheduleTour = lazyPage("ScheduleTour", () => import("./ScheduleTour"));
const About = lazyPage("About", () => import("./About"));
const ParentResources = lazyPage("ParentResources", () => import("./ParentResources"));
const Contact = lazyPage("Contact", () => import("./Contact"));
const Testimonials = lazyPage("Testimonials", () => import("./Testimonials"));
const NotFound = lazyPage("NotFound", () => import("./NotFound"));
const Robotics = lazyPage("Robotics", () => import("./Robotics"));
const AffordableDaycare = lazyPage("AffordableDaycare", () => import("./AffordableDaycare"));
const SummerCamp = lazyPage("SummerCamp", () => import("./SummerCamp"));

export interface PageRoute {
  path: string;
  page: PageComponent;
  slug?: string;
}

export const pageRoutes: PageRoute[] = [
  { path: "/", page: Index },
  { path: "/programs", page: Programs },
  { path: "/programs/summer-camp", page: SummerCamp },
  { path: "/programs/:slug", page: ProgramDetail },
  { path: "/difference", page: Difference },
  { path: "/tuition", page: Tuition },
  { path: "/schedule-tour", page: ScheduleTour },
  { path: "/about", page: About },
  { path: "/parent-resources", page: ParentResources },
  { path: "/contact", page: Contact },
  { path: "/testimonials", page: Testimonials },
  { path: "/robotics-steam", page: Robotics },
  { path: "/affordable-daycare-workforce-solutions", page: AffordableDaycare },
  // Spanish site: the same pages, in Spanish (addresses in src/lib/seo-metadata.ts languagePairs)
  { path: "/es", page: Index },
  { path: "/es/la-diferencia", page: Difference },
  { path: "/es/programas", page: Programs },
  { path: "/es/programas/bebes-y-ninos-pequenos", page: ProgramDetail, slug: "infant-toddler" },
  { path: "/es/programas/preescolar", page: ProgramDetail, slug: "preschool" },
  { path: "/es/programas/pre-kinder", page: ProgramDetail, slug: "pre-kindergarten" },
  { path: "/es/despues-de-la-escuela", page: ProgramDetail, slug: "school-age" },
  { path: "/es/campamento-de-verano", page: SummerCamp },
  { path: "/es/robotica-steam", page: Robotics },
  { path: "/es/colegiatura", page: Tuition },
  { path: "/es/nosotros", page: About },
  { path: "/es/preguntas", page: ParentResources },
  { path: "/es/contacto", page: Contact },
  { path: "/es/visita", page: ScheduleTour },
  { path: "/es/testimonios", page: Testimonials },
  { path: "/es/workforce-solutions", page: AffordableDaycare },
  // ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE
  { path: "*", page: NotFound },
];

/** The page shown at an address. */
export function pageFor(pathname: string): PageComponent {
  const match = matchRoutes(
    pageRoutes.map(({ path }) => ({ path, id: path })),
    pathname,
  )?.[0];
  return pageRoutes.find((r) => r.path === match?.route.path)?.page ?? NotFound;
}
