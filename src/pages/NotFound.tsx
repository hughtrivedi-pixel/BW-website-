import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { useI18n } from "@/lib/i18n";

const en = {
  title: "Oops! Page not found",
  text: "Sorry, we can't find that page.",
  home: "Home",
  programs: "Our Programs",
  tour: "Schedule a Tour",
};

const es: typeof en = {
  title: "¡Uy! Página no encontrada",
  text: "Lo sentimos, no encontramos la página que busca.",
  home: "Inicio",
  programs: "Nuestros programas",
  tour: "Programe una visita",
};

const NotFound = () => {
  const location = useLocation();
  const { isEs, lp } = useI18n();
  const t = isEs ? es : en;

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={"Page Not Found | Brentwood Children's Academy"}
        description={"Sorry, we couldn't find that page."}
        path={"/404"}
        noindex={true}
      />
      <Navbar />
      <main>
        <div className="flex min-h-screen items-center justify-center bg-muted">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold">404</h1>
            <p className="mb-4 text-xl text-muted-foreground">{t.title}</p>
            <p className="mb-4 text-muted-foreground">{t.text}</p>
            <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <Link to={lp("/")} className="text-primary underline hover:text-primary/90">
                {t.home}
              </Link>
              <Link to={lp("/programs/")} className="text-primary underline hover:text-primary/90">
                {t.programs}
              </Link>
              <Link to={lp("/schedule-tour/")} className="text-primary underline hover:text-primary/90">
                {t.tour}
              </Link>
            </nav>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
