import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface CTABlockProps {
  title?: string;
  subtitle?: string;
}

const en = {
  title: "Ready to See the Brentwood Difference?",
  subtitle: "Schedule a tour today and discover why families across Houston trust us with their most precious little ones.",
  tour: "Schedule a Tour",
  contact: "Contact Us",
};

const es: typeof en = {
  title: "¿Quiere conocer la diferencia Brentwood?",
  subtitle: "Programe hoy una visita y descubra por qué tantas familias de Houston nos confían lo que más quieren: sus pequeños.",
  tour: "Programe una visita",
  contact: "Contáctenos",
};

/** Pass title/subtitle in the page's own language; the defaults and buttons follow the page language. */
const CTABlock = ({ title, subtitle }: CTABlockProps) => {
  const { isEs, lp } = useI18n();
  const t = isEs ? es : en;
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-accent animate-float" />
        <div className="absolute bottom-10 right-20 w-24 h-24 rounded-full bg-secondary animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-6">
            {title ?? t.title}
          </h2>
          <p className="text-primary-foreground/80 font-body text-lg mb-10 max-w-xl mx-auto">
            {subtitle ?? t.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={lp("/schedule-tour/")}
              className="bg-secondary text-secondary-foreground px-8 py-4 rounded-full text-base font-bold font-body hover:opacity-90 transition-all shadow-lg flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              {t.tour}
            </Link>
            <Link
              to={lp("/contact/")}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-bold font-body hover:opacity-90 transition-all shadow-lg"
            >
              {t.contact}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABlock;
