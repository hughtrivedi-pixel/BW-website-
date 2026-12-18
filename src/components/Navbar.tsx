import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Mail, MapPin, Menu, X, ChevronDown, Instagram, Facebook } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import brentwoodLogo from "@/assets/brentwood-logo.png";
import { otherLanguageHref } from "@/lib/seo-metadata";
import { useI18n } from "@/lib/i18n";

// Compare paths with or without a trailing slash (/programs and /programs/ are the same page).
const withoutSlash = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

type NavLinkItem = { label: string; href: string; cta?: boolean; children?: { label: string; href: string }[] };

// English text; the Spanish copy below must keep the same shape.
const en = {
  navLinks: [
    { label: "The Brentwood Difference", href: "/difference/" },
    {
      label: "Programs",
      href: "/programs/",
      children: [
        { label: "All Programs", href: "/programs/" },
        { label: "Infant & Toddler", href: "/programs/infant-toddler/" },
        { label: "Preschool", href: "/programs/preschool/" },
        { label: "Pre-Kindergarten", href: "/programs/pre-kindergarten/" },
        { label: "School Age / Varsity Club", href: "/programs/school-age/" },
        { label: "Summer Camp", href: "/programs/summer-camp/" },
      ],
    },
    { label: "Robotics & STEAM", href: "/robotics-steam/" },
    { label: "Tuition & Aid", href: "/tuition/" },
    { label: "About Us", href: "/about/" },
    {
      label: "Parent Resources",
      href: "/parent-resources/",
      children: [
        { label: "All Resources", href: "/parent-resources/" },
        { label: "Testimonials", href: "/testimonials/" },
        { label: "FAQs", href: "/parent-resources/#faqs" },
      ],
    },
    { label: "Contact Us", href: "/contact/", cta: true },
  ] as NavLinkItem[],
  mapsLabel: "Open in Google Maps",
  languageBadge: "Haga clic para ver en español",
  languageMobile: "Haga clic para ver en español",
  tour: "Schedule a Tour",
  toggleMenu: "Toggle menu",
};

const es: typeof en = {
  navLinks: [
    { label: "La diferencia Brentwood", href: "/difference/" },
    {
      label: "Programas",
      href: "/programs/",
      children: [
        { label: "Todos los programas", href: "/programs/" },
        { label: "Bebés y niños pequeños", href: "/programs/infant-toddler/" },
        { label: "Preescolar", href: "/programs/preschool/" },
        { label: "Pre-kínder", href: "/programs/pre-kindergarten/" },
        { label: "Edad escolar / Varsity Club", href: "/programs/school-age/" },
        { label: "Campamento de verano", href: "/programs/summer-camp/" },
      ],
    },
    { label: "Robótica y STEAM", href: "/robotics-steam/" },
    { label: "Costos y ayuda", href: "/tuition/" },
    { label: "Nosotros", href: "/about/" },
    {
      label: "Para padres",
      href: "/parent-resources/",
      children: [
        { label: "Recursos para padres", href: "/parent-resources/" },
        { label: "Opiniones de padres", href: "/testimonials/" },
        { label: "Preguntas frecuentes", href: "/parent-resources/#faqs" },
      ],
    },
    { label: "Contáctenos", href: "/contact/", cta: true },
  ],
  mapsLabel: "Abrir en Google Maps",
  languageBadge: "Click to view in English",
  languageMobile: "Click to view in English",
  tour: "Programe una visita",
  toggleMenu: "Abrir o cerrar el menú",
};

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { isEs, lp } = useI18n();
  const t = isEs ? es : en;
  const otherLang = isEs ? "en" : "es";

  return (
    <>
      {/* Top info bar */}
      <div className="bg-primary text-primary-foreground text-sm py-2">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-2 px-4">
          <div className="flex items-center gap-4 flex-wrap">
            <a href="tel:713-466-9407" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
              <Phone className="w-3.5 h-3.5" />
              <span>713-466-9407</span>
            </a>
            <a href="mailto:info@brentwoodchildrensacademy.com" className="hidden sm:flex items-center gap-1.5 hover:opacity-80 transition-opacity">
              <Mail className="w-3.5 h-3.5" />
              <span>info@brentwoodchildrensacademy.com</span>
            </a>
          </div>
          <div className="flex items-center gap-3 flex-wrap text-xs">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=7210+N+Eldridge+Pkwy+Houston+TX+77041"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
              aria-label={t.mapsLabel}
            >
              <MapPin className="w-3.5 h-3.5" />
              Houston, TX
            </a>
            <div className="flex items-center">
              <a
                href="https://www.instagram.com/brentwoodchildrensacademy/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-[5px] -my-[5px] hover:opacity-80 transition-opacity"
                aria-label="Instagram"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.facebook.com/BrentwoodChildrensAcademy/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-[5px] -my-[5px] hover:opacity-80 transition-opacity"
                aria-label="Facebook"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
            </div>
            <Link
              to={otherLanguageHref(location.pathname)}
              hrefLang={otherLang}
              lang={otherLang}
              className="bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full font-semibold text-xs hover:opacity-90 transition-opacity"
            >
              {t.languageBadge}
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <Link to={lp("/")} className="flex items-center gap-3">
            <img src={brentwoodLogo} alt="" width={40} height={40} className="w-10 h-10 rounded-full flex-shrink-0" />
            <div className="leading-tight">
              <span className="font-display font-bold text-foreground text-lg block">Brentwood</span>
              <span className="text-muted-foreground text-xs font-body tracking-wide">Children's Academy</span>
            </div>
          </Link>

          {/* Desktop links */}
          {/* Spanish labels are longer: tighter spacing (English unchanged) and no wrapping */}
          <div className={`hidden xl:flex items-center ${isEs ? "gap-3 2xl:gap-6" : "gap-6"}`}>
            {t.navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative group"
                  onMouseEnter={() => setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={lp(link.href)}
                    className={`text-sm font-semibold font-body flex items-center gap-1 transition-colors whitespace-nowrap ${
                      withoutSlash(location.pathname).startsWith(withoutSlash(lp(link.href))) ? "text-primary" : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {link.label}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </Link>
                  <AnimatePresence>
                    {openDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 bg-card rounded-xl border border-border shadow-lg py-2 min-w-[220px] z-50"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            to={lp(child.href)}
                            className="block px-4 py-2 text-sm font-body text-muted-foreground hover:text-primary hover:bg-muted/50 transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : link.cta ? (
                <Link
                  key={link.label}
                  to={lp(link.href)}
                  className={`bg-primary text-primary-foreground ${isEs ? "px-4" : "px-5"} py-2.5 rounded-full text-sm font-bold font-body hover:opacity-90 transition-opacity shadow-md whitespace-nowrap`}
                >
                  {link.label}
                </Link>
              ) : (
                <Link
                  key={link.label}
                  to={lp(link.href)}
                  className={`text-sm font-semibold font-body transition-colors whitespace-nowrap ${
                    withoutSlash(location.pathname) === withoutSlash(lp(link.href)) ? "text-primary" : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              to={lp("/schedule-tour/")}
              className={`bg-secondary text-secondary-foreground ${isEs ? "px-4" : "px-5"} py-2.5 rounded-full text-sm font-bold font-body hover:opacity-90 transition-opacity shadow-md whitespace-nowrap`}
            >
              {t.tour}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden p-2 text-foreground"
            aria-label={t.toggleMenu}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="xl:hidden overflow-hidden bg-card border-t border-border"
            >
              <div className="flex flex-col px-4 py-4 gap-1">
                {t.navLinks.map((link) => (
                  <div key={link.label}>
                    <Link
                      to={lp(link.href)}
                      onClick={() => !link.children && setMobileOpen(false)}
                      className={`text-sm font-semibold font-body py-2 block ${
                        link.cta
                          ? "bg-primary text-primary-foreground px-5 rounded-full text-center shadow-md"
                          : "text-foreground"
                      }`}
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <div className="pl-4 flex flex-col gap-1">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            to={lp(child.href)}
                            onClick={() => setMobileOpen(false)}
                            className="text-sm font-body text-muted-foreground py-1.5 block"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <Link
                  to={otherLanguageHref(location.pathname)}
                  hrefLang={otherLang}
                  lang={otherLang}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-semibold font-body py-2 block text-primary"
                >
                  {t.languageMobile}
                </Link>
                <Link
                  to={lp("/schedule-tour/")}
                  onClick={() => setMobileOpen(false)}
                  className="bg-secondary text-secondary-foreground px-5 py-2.5 rounded-full text-sm font-bold font-body text-center mt-2"
                >
                  {t.tour}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
