import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";

const NotFound = () => {
  const location = useLocation();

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
            <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
            <p className="mb-4 text-muted-foreground">Sorry, we can't find that page.</p>
            <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <Link to="/" className="text-primary underline hover:text-primary/90">
                Home
              </Link>
              <Link to="/programs/" className="text-primary underline hover:text-primary/90">
                Our Programs
              </Link>
              <Link to="/schedule-tour/" className="text-primary underline hover:text-primary/90">
                Schedule a Tour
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
