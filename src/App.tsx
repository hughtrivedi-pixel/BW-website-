import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Programs from "./pages/Programs";
import ProgramDetail from "./pages/ProgramDetail";
import Difference from "./pages/Difference";
import Tuition from "./pages/Tuition";
import ScheduleTour from "./pages/ScheduleTour";
import About from "./pages/About";
import ParentResources from "./pages/ParentResources";
import Contact from "./pages/Contact";
import Testimonials from "./pages/Testimonials";
import NotFound from "./pages/NotFound";
import Robotics from "./pages/Robotics";
import AffordableDaycare from "./pages/AffordableDaycare";
import SummerCamp from "./pages/SummerCamp";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

export const AppRoutes = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/programs/summer-camp" element={<SummerCamp />} />
        <Route path="/programs/:slug" element={<ProgramDetail />} />
        <Route path="/difference" element={<Difference />} />
        <Route path="/tuition" element={<Tuition />} />
        <Route path="/schedule-tour" element={<ScheduleTour />} />
        <Route path="/about" element={<About />} />
        <Route path="/parent-resources" element={<ParentResources />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/robotics-steam" element={<Robotics />} />
        <Route path="/affordable-daycare-workforce-solutions" element={<AffordableDaycare />} />
        {/* Spanish site: the same pages, in Spanish (addresses in src/lib/seo-metadata.ts languagePairs) */}
        <Route path="/es" element={<Index />} />
        <Route path="/es/la-diferencia" element={<Difference />} />
        <Route path="/es/programas" element={<Programs />} />
        <Route path="/es/programas/bebes-y-ninos-pequenos" element={<ProgramDetail slug="infant-toddler" />} />
        <Route path="/es/programas/preescolar" element={<ProgramDetail slug="preschool" />} />
        <Route path="/es/programas/pre-kinder" element={<ProgramDetail slug="pre-kindergarten" />} />
        <Route path="/es/despues-de-la-escuela" element={<ProgramDetail slug="school-age" />} />
        <Route path="/es/campamento-de-verano" element={<SummerCamp />} />
        <Route path="/es/robotica-steam" element={<Robotics />} />
        <Route path="/es/colegiatura" element={<Tuition />} />
        <Route path="/es/nosotros" element={<About />} />
        <Route path="/es/preguntas" element={<ParentResources />} />
        <Route path="/es/contacto" element={<Contact />} />
        <Route path="/es/visita" element={<ScheduleTour />} />
        <Route path="/es/testimonios" element={<Testimonials />} />
        <Route path="/es/workforce-solutions" element={<AffordableDaycare />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

export default App;
