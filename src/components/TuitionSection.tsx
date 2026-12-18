import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { DollarSign, FileText, Gift } from "lucide-react";
import { useI18n } from "@/lib/i18n";

// English text; the Spanish copy below keeps the same shape.
const en = {
  label: "Tuition & Financial Aid",
  title: "Affordable Quality Care",
  intro: "We believe every family deserves access to exceptional childcare. We offer flexible options to fit your budget.",
  items: [
    {
      title: "Competitive Rates",
      description: "Transparent pricing with no hidden fees. Ask about our sibling discounts and multi-child family rates.",
    },
    {
      title: "Subsidy Assistance",
      description: "We're a proud Workforce Solutions childcare provider, helping make quality care accessible for every family.",
    },
    {
      title: "Current Promotions",
      description: "Call today to learn about our special enrollment promotions and seasonal offers.",
    },
  ],
  learnMore: "Learn more about Workforce Solutions →",
  button: "Learn More About Tuition",
};

const es: typeof en = {
  label: "Costos y ayuda financiera",
  title: "Cuidado de calidad a su alcance",
  intro: "Creemos que todas las familias merecen un cuidado infantil excelente. Ofrecemos opciones flexibles que se ajustan a su presupuesto.",
  items: [
    {
      title: "Precios competitivos",
      description: "Precios claros, sin cargos ocultos. Pregunte por nuestros descuentos para hermanos y tarifas para familias con varios hijos.",
    },
    {
      title: "Ayuda para el cuidado infantil",
      description: "Con orgullo somos proveedores de cuidado infantil de Workforce Solutions y ayudamos a que el cuidado de calidad esté al alcance de todas las familias.",
    },
    {
      title: "Promociones vigentes",
      description: "Llámenos hoy para conocer nuestras promociones especiales de inscripción y ofertas de temporada.",
    },
  ],
  learnMore: "Más información sobre Workforce Solutions →",
  button: "Más información sobre costos",
};

const TuitionSection = () => {
  const { isEs, lp } = useI18n();
  const t = isEs ? es : en;
  return (
    <section id="tuition" className="py-20 md:py-28 bg-cream-dark">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-body font-bold text-sm uppercase tracking-widest">{t.label}</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3">
            {t.title}
          </h2>
          <p className="text-muted-foreground font-body text-lg mt-4 max-w-2xl mx-auto">
            {t.intro}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              icon: DollarSign,
              ...t.items[0],
              color: "bg-primary/10 text-primary",
            },
            {
              icon: FileText,
              ...t.items[1],
              color: "bg-secondary/10 text-secondary",
              link: "/affordable-daycare-workforce-solutions/",
            },
            {
              icon: Gift,
              ...t.items[2],
              color: "bg-accent/20 text-accent-foreground",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-card rounded-2xl p-8 border border-border text-center hover:shadow-lg transition-shadow"
            >
              <div className={`w-14 h-14 rounded-xl ${item.color} flex items-center justify-center mx-auto mb-5`}>
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground font-body leading-relaxed">{item.description}</p>
              {"link" in item && item.link && (
                <Link
                  to={lp(item.link)}
                  className="inline-block mt-3 text-primary font-body font-bold text-sm hover:underline"
                >
                  {t.learnMore}
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to={lp("/tuition/")}
            className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-bold font-body hover:opacity-90 transition-all shadow-md"
          >
            {t.button}
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default TuitionSection;
