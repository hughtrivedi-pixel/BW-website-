import { Link, useLocation } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import brentwoodLogo from "@/assets/brentwood-logo.png";
import { useI18n } from "@/lib/i18n";
import { otherLanguageHref } from "@/lib/seo-metadata";

// English text; the Spanish copy below must keep the same shape.
const en = {
  tagline: "Nurturing young minds with love, laughter, and learning. TRS Highest Rank rated childcare in Houston, TX.",
  trsBadge: "⭐ TRS Highest Rank Rated",
  languageBadge: "Haga clic para ver en español",
  quickLinksTitle: "Quick Links",
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "The Brentwood Difference", href: "/difference/" },
    { label: "Programs Overview", href: "/programs/" },
    { label: "Tuition & Financial Aid", href: "/tuition/" },
    { label: "About Us", href: "/about/" },
    { label: "Parent Resources", href: "/parent-resources/" },
    { label: "Testimonials", href: "/testimonials/" },
    { label: "Contact Us", href: "/contact/" },
  ],
  programsTitle: "Our Programs",
  programs: [
    { label: "Infant & Toddler (6 wks – 2 yrs)", href: "/programs/infant-toddler/" },
    { label: "Preschool (3 – 4 years)", href: "/programs/preschool/" },
    { label: "Pre-Kindergarten (4 – 5 years)", href: "/programs/pre-kindergarten/" },
    { label: "School Age / Varsity Club", href: "/programs/school-age/" },
    { label: "Summer Camp", href: "/programs/summer-camp/" },
  ],
  hoursTitle: "Hours",
  hours: "Mon – Fri: 6:30 AM – 6:00 PM",
  closed: "Closed Weekends & Major Holidays",
  contactTitle: "Get in Touch",
  tour: "Schedule a Tour",
  rights: "All rights reserved.",
  license: "Licensed by Texas Health and Human Services, operation #1694921",
};

const es: typeof en = {
  tagline: "Acompañamos el crecimiento de los niños con amor, alegría y aprendizaje. Guardería con la calificación más alta de Texas Rising Star en Houston, TX.",
  trsBadge: "⭐ Calificación más alta de TRS",
  languageBadge: "Click to view in English",
  quickLinksTitle: "Enlaces rápidos",
  quickLinks: [
    { label: "Inicio", href: "/" },
    { label: "La diferencia Brentwood", href: "/difference/" },
    { label: "Todos los programas", href: "/programs/" },
    { label: "Costos y ayuda financiera", href: "/tuition/" },
    { label: "Nosotros", href: "/about/" },
    { label: "Recursos para padres", href: "/parent-resources/" },
    { label: "Opiniones de padres", href: "/testimonials/" },
    { label: "Contáctenos", href: "/contact/" },
  ],
  programsTitle: "Nuestros programas",
  programs: [
    { label: "Bebés y niños pequeños (6 semanas – 2 años)", href: "/programs/infant-toddler/" },
    { label: "Preescolar (3 – 4 años)", href: "/programs/preschool/" },
    { label: "Pre-kínder (4 – 5 años)", href: "/programs/pre-kindergarten/" },
    { label: "Edad escolar / Varsity Club", href: "/programs/school-age/" },
    { label: "Campamento de verano", href: "/programs/summer-camp/" },
  ],
  hoursTitle: "Horario",
  hours: "Lunes a viernes: 6:30 a. m. – 6:00 p. m.",
  closed: "Cerrado fines de semana y días festivos principales",
  contactTitle: "Comuníquese con nosotros",
  tour: "Programe una visita",
  rights: "Todos los derechos reservados.",
  license: "Con licencia de Texas Health and Human Services, n.º de operación 1694921",
};

const linkClass = "block text-card/60 hover:text-primary transition-colors";

const Footer = () => {
  const { isEs, lp } = useI18n();
  const { pathname } = useLocation();
  const t = isEs ? es : en;
  const otherLang = isEs ? "en" : "es";

  return (
    <footer className="bg-foreground text-card/80 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to={lp("/")} className="flex items-center gap-3 mb-4">
              <img src={brentwoodLogo} alt="" width={40} height={40} className="w-10 h-10 rounded-full flex-shrink-0" />
              <div className="leading-tight">
                <span className="font-display font-bold text-card text-lg block">Brentwood</span>
                <span className="text-card/60 text-xs font-body tracking-wide">Children's Academy</span>
              </div>
            </Link>
            <p className="font-body text-sm leading-relaxed text-card/60 mb-4">{t.tagline}</p>
            <div className="flex flex-wrap items-center gap-2 text-card/60 font-body text-xs">
              <span className="bg-accent/20 text-accent px-2 py-1 rounded-full font-semibold">{t.trsBadge}</span>
              <Link
                to={otherLanguageHref(pathname)}
                hrefLang={otherLang}
                lang={otherLang}
                className="bg-primary/20 text-primary px-2 py-1 rounded-full font-semibold hover:bg-primary/30 transition-colors"
              >
                {t.languageBadge}
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-card mb-5">{t.quickLinksTitle}</h3>
            <div className="space-y-2.5 font-body text-sm">
              {t.quickLinks.map((link) => (
                <Link key={link.href} to={lp(link.href)} className={linkClass}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-display font-bold text-card mb-5">{t.programsTitle}</h3>
            <div className="space-y-2.5 font-body text-sm">
              {t.programs.map((link) => (
                <Link key={link.href} to={lp(link.href)} className={linkClass}>
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <h3 className="font-display font-bold text-card mb-3 text-sm">{t.hoursTitle}</h3>
              <div className="flex items-start gap-2 text-card/60 font-body text-sm">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>{t.hours}<br /><span className="text-card/60 text-xs">{t.closed}</span></span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-card mb-5">{t.contactTitle}</h3>
            <div className="space-y-3 font-body text-sm">
              <a href="tel:713-466-9407" className="flex items-center gap-2 text-card/60 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" /> <span>713-466-9407</span>
              </a>
              <a href="mailto:info@brentwoodchildrensacademy.com" className="flex items-start gap-2 text-card/60 hover:text-primary transition-colors break-all">
                <Mail className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /> <span>info@brentwoodchildrensacademy.com</span>
              </a>
              <div className="flex items-start gap-2 text-card/60">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-card/80 text-xs mb-0.5">Houston / Eldridge</p>
                  <a href="https://maps.google.com/?q=7210+N+Eldridge+Pkwy+Houston+TX+77041" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    7210 N. Eldridge Pkwy<br />Houston, TX 77041
                  </a>
                </div>
              </div>
            </div>
            <Link
              to={lp("/schedule-tour/")}
              className="mt-5 inline-block bg-secondary text-secondary-foreground px-5 py-2.5 rounded-full text-sm font-bold font-body hover:opacity-90 transition-opacity"
            >
              {t.tour}
            </Link>
          </div>
        </div>

        <div className="border-t border-card/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-xs text-card/60">
          <span>© {new Date().getFullYear()} Brentwood Children's Academy. {t.rights}</span>
          <span>{t.license}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
