import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const location = {
  address: "7210 N. Eldridge Pkwy, Houston, TX 77041",
  phone: "713-466-9407",
  mapUrl: "https://maps.google.com/?q=7210+N+Eldridge+Pkwy+Houston+TX+77041",
};

// English text; the Spanish copy below keeps the same shape.
const en = {
  label: "Visit Us",
  title: "Our Location",
  intro: "Proudly serving families in Houston, Jersey Village, Cypress and Copperfield, including 77041, 77064, 77065 and 77095.",
  locations: [{ ...location, name: "Houston Location", hours: "Mon–Fri: 6:30 AM – 6:00 PM" }],
  mapTitle: "Brentwood Children's Academy location map",
};

const es: typeof en = {
  label: "Visítenos",
  title: "Nuestra ubicación",
  intro: "Atendemos con gusto a familias de Houston, Jersey Village, Cypress y Copperfield, incluidos los códigos postales 77041, 77064, 77065 y 77095.",
  locations: [{ ...location, name: "Nuestra guardería en Houston", hours: "Lunes a viernes: 6:30 a. m. – 6:00 p. m." }],
  mapTitle: "Mapa de la ubicación de Brentwood Children's Academy",
};

const LocationsSection = () => {
  const { isEs } = useI18n();
  const t = isEs ? es : en;
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-body font-bold text-sm uppercase tracking-widest">{t.label}</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3">
            {t.title}
          </h2>
          <p className="text-muted-foreground font-body text-lg mt-4 max-w-2xl mx-auto">
            {t.intro}
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-stretch">
          {t.locations.map((loc, i) => {
            const encoded = encodeURIComponent(loc.address);
            return (
              <motion.div
                key={loc.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative bg-card rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow flex flex-col"
              >
                <h3 className="font-display font-bold text-xl text-foreground mb-4">{loc.name}</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-muted-foreground font-body">
                    <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <a href={loc.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                      {loc.address}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground font-body">
                    <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                    <a href={`tel:${loc.phone}`} className="hover:text-primary transition-colors">{loc.phone}</a>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground font-body">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{loc.hours}</span>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encoded}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-primary/10 text-primary font-bold font-body text-sm px-4 py-2 rounded-full hover:bg-primary/20 transition-colors"
                  >
                    Google Maps
                  </a>
                  <a
                    href={`https://maps.apple.com/?daddr=${encoded}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-secondary/10 text-secondary font-bold font-body text-sm px-4 py-2 rounded-full hover:bg-secondary/20 transition-colors"
                  >
                    Apple Maps
                  </a>
                  <a
                    href={`https://waze.com/ul?q=${encoded}&navigate=yes`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-accent/10 text-accent font-bold font-body text-sm px-4 py-2 rounded-full hover:bg-accent/20 transition-colors"
                  >
                    Waze
                  </a>
                </div>
              </motion.div>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden border border-border shadow-sm min-h-[320px]"
          >
            <iframe
              title={t.mapTitle}
              src="https://www.google.com/maps?q=7210+N+Eldridge+Pkwy+Houston+TX+77041&output=embed"
              className="w-full h-full min-h-[320px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationsSection;
