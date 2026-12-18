import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Star, Users, Heart, BookOpen, Sun } from "lucide-react";
import classroomImg from "@/assets/classroom-interior.webp";
import { imageSize } from "@/lib/image-sizes";
import { useI18n } from "@/lib/i18n";

const featureStyles = [
  { icon: Users, color: "bg-primary/10 text-primary" },
  { icon: Shield, color: "bg-secondary/10 text-secondary" },
  { icon: Star, color: "bg-accent/20 text-accent-foreground" },
  { icon: Heart, color: "bg-coral/10 text-coral" },
  { icon: BookOpen, color: "bg-primary/10 text-primary" },
  { icon: Sun, color: "bg-secondary/10 text-secondary" },
];

// English text; the Spanish copy below keeps the same shape.
const en = {
  label: "Why choose us",
  title: "The Brentwood Difference",
  intro:
    "More than childcare — having received Texas Rising Star's highest certification we are dedicated to nurturing every child's fullest potential.",
  imageAlt: "Bright, welcoming Brentwood classroom with books, toys, and children's artwork",
  features: [
    {
      title: "Expert Management",
      description: "Owners Hugh & Nidhi Trivedi hold degrees in Education. Our Director brings 20+ years of childcare leadership to every decision.",
    },
    {
      title: "Safety First",
      description: "4K security cameras, secure keypad entry, CPR-certified staff, and rigorous daily sanitation protocols protect your child every day.",
    },
    {
      title: "TRS Highest Rank Rating",
      description: "Texas Rising Star's highest rating — and Center of Excellence (CoE) membership — reflecting our proven commitment to quality education.",
    },
    {
      title: "Loving Environment",
      description: "Small class sizes and low ratios mean every child receives individual warmth and encouragement. We treat every family like our own.",
    },
    {
      title: "Proven Curriculum",
      description: "Research-based Frog Street curriculum builds academic, social, and emotional foundations aligned with Texas state standards.",
    },
    {
      title: "Enrichment Activities",
      description: "Music, art, outdoor play, and STEAM activities woven into every day across all age groups to spark curiosity and creativity.",
    },
  ],
  button: "Explore the Brentwood Difference",
};

const es: typeof en = {
  label: "Por qué elegirnos",
  title: "La diferencia Brentwood",
  intro:
    "Somos más que una guardería: tenemos la certificación más alta de Texas Rising Star y nos dedicamos a que cada niño desarrolle todo su potencial.",
  imageAlt: "Salón de Brentwood luminoso y acogedor, con libros, juguetes y dibujos de los niños",
  features: [
    {
      title: "Dirección con experiencia",
      description: "Los dueños, Hugh y Nidhi Trivedi, tienen títulos en educación. Nuestra directora tiene más de 20 años de experiencia al frente de programas de cuidado infantil y la aplica en cada decisión.",
    },
    {
      title: "Primero, la seguridad",
      description: "Cámaras de seguridad 4K, entrada con código, personal certificado en RCP y estrictas rutinas diarias de limpieza y desinfección protegen a su hijo todos los días.",
    },
    {
      title: "La calificación más alta de TRS",
      description: "Tenemos la calificación más alta de Texas Rising Star y somos miembros de Center of Excellence (CoE), una muestra de nuestro compromiso con una educación de calidad.",
    },
    {
      title: "Un ambiente lleno de cariño",
      description: "Grupos pequeños y pocos niños por maestro, para que cada niño reciba atención personal, cariño y motivación. Tratamos a cada familia como si fuera la nuestra.",
    },
    {
      title: "Un currículo comprobado",
      description: "El currículo Frog Street, respaldado por la investigación, sienta las bases académicas, sociales y emocionales de acuerdo con los estándares del estado de Texas.",
    },
    {
      title: "Actividades enriquecedoras",
      description: "Música, arte, juego al aire libre y actividades de STEAM forman parte de cada día, en todas las edades, para despertar la curiosidad y la creatividad.",
    },
  ],
  button: "Conozca la diferencia Brentwood",
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const DifferenceSection = () => {
  const { isEs, lp } = useI18n();
  const t = isEs ? es : en;
  const features = featureStyles.map((f, i) => ({ ...f, ...t.features[i] }));
  return (
    <section id="difference" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-6"
        >
          <span className="text-secondary font-body font-bold text-sm uppercase tracking-widest">{t.label}</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3">
            {t.title}
          </h2>
          <p className="text-muted-foreground font-body text-lg mt-4 max-w-2xl mx-auto">
            {t.intro}
          </p>
        </motion.div>

        {/* Photo strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 rounded-2xl overflow-hidden h-64 md:h-80"
        >
          <img src={classroomImg} {...imageSize(classroomImg, "full")} alt={t.imageAlt} className="w-full h-full object-cover object-[center_60%]" loading="lazy" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="bg-card rounded-2xl p-8 border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground font-body leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to={lp("/difference/")}
            className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-bold font-body hover:opacity-90 transition-all shadow-md"
          >
            {t.button}
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default DifferenceSection;
