import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import toddlerImg from "@/assets/programs-toddler.webp";
import preschoolImg from "@/assets/programs-preschool.webp";
import prekImg from "@/assets/programs-prek.webp";
import schoolAgeImg from "@/assets/school-age-program.webp";
import summerImg from "@/assets/summer-camp.webp";
import { imageSize } from "@/lib/image-sizes";
import { useI18n } from "@/lib/i18n";

type Program = {
  title: string;
  ages: string;
  description: string;
  image: string;
  link: string;
  /** Optional custom link text; defaults to "Explore {title} →" */
  linkLabel?: string;
  objectPosition?: string;
};

// English text; the Spanish copy below keeps the same shape.
const enPrograms: Program[] = [
  {
    title: "Infant & Toddler",
    ages: "6 weeks – 2 years",
    description: "Gentle routines, sensory exploration, and bonding activities that support early development milestones in a safe, nurturing environment.",
    image: toddlerImg,
    link: "/programs/infant-toddler/",
  },
  {
    title: "Preschool",
    ages: "3 – 4 years",
    description: "Play-based Frog Street curriculum building literacy, math, social skills, and creative expression through hands-on discovery.",
    image: preschoolImg,
    link: "/programs/preschool/",
    objectPosition: "center 40%",
  },
  {
    title: "Pre-Kindergarten",
    ages: "4 – 5 years",
    description: "Comprehensive school-readiness building confidence, independence, and academic foundations for kindergarten success.",
    image: prekImg,
    link: "/programs/pre-kindergarten/",
  },
  {
    title: "School Age / Varsity Club",
    ages: "5 – 12 years",
    description: "Before & after-school care with homework help, enrichment activities, and social development in a fun supervised environment.",
    image: schoolAgeImg,
    link: "/programs/school-age/",
    linkLabel: "After-school care in NW Houston →",
    objectPosition: "30% 65%",
  },
  {
    title: "Summer Camp",
    ages: "5 – 12 years",
    description: "An exciting summer adventure with themed weeks, field trips, STEAM projects, water play, and creative arts all summer long.",
    image: summerImg,
    link: "/programs/summer-camp/",
    objectPosition: "center 40%",
  },
];

const esPrograms: Program[] = [
  {
    title: "Bebés y niños pequeños",
    ages: "6 semanas – 2 años",
    description: "Rutinas tranquilas, exploración sensorial y actividades que fortalecen el vínculo afectivo y apoyan las primeras etapas del desarrollo, en un ambiente seguro y acogedor.",
    image: toddlerImg,
    link: "/programs/infant-toddler/",
    linkLabel: "Ver bebés y niños pequeños →",
  },
  {
    title: "Preescolar",
    ages: "3 – 4 años",
    description: "El currículo Frog Street, basado en el juego, desarrolla la lectura, las matemáticas, las habilidades sociales y la creatividad a través del descubrimiento práctico.",
    image: preschoolImg,
    link: "/programs/preschool/",
    linkLabel: "Ver preescolar →",
    objectPosition: "center 40%",
  },
  {
    title: "Pre-kínder",
    ages: "4 – 5 años",
    description: "Una preparación completa para la escuela que desarrolla la confianza, la independencia y las bases académicas para empezar el kínder con éxito.",
    image: prekImg,
    link: "/programs/pre-kindergarten/",
    linkLabel: "Ver pre-kínder →",
  },
  {
    title: "Edad escolar / Varsity Club",
    ages: "5 – 12 años",
    description: "Cuidado antes y después de la escuela que incluye ayuda con la tarea, actividades enriquecedoras y convivencia en un ambiente divertido y supervisado.",
    image: schoolAgeImg,
    link: "/programs/school-age/",
    linkLabel: "Cuidado después de la escuela en el noroeste de Houston →",
    objectPosition: "30% 65%",
  },
  {
    title: "Campamento de verano",
    ages: "5 – 12 años",
    description: "Un verano lleno de aventuras, con semanas temáticas, excursiones, proyectos de STEAM, juegos con agua y actividades artísticas durante todo el verano.",
    image: summerImg,
    link: "/programs/summer-camp/",
    linkLabel: "Ver campamento de verano →",
    objectPosition: "center 40%",
  },
];

const en = {
  label: "Our programs",
  title: "Programs for Every Stage",
  intro:
    "From infants through school age, our age-appropriate programs are designed to help every child thrive. We accept children 6 weeks through 12 years.",
  explore: (title: string) => `Explore ${title} →`,
  button: "View All Programs",
  programs: enPrograms,
};

const es: typeof en = {
  label: "Nuestros programas",
  title: "Programas para cada etapa",
  intro:
    "Desde bebés hasta edad escolar, nuestros programas están adaptados a cada etapa para que todos los niños se desarrollen plenamente. Aceptamos niños de 6 semanas a 12 años.",
  explore: (title: string) => `Ver ${title} →`,
  button: "Ver todos los programas",
  programs: esPrograms,
};

const ProgramsSection = () => {
  const { isEs, lp } = useI18n();
  const t = isEs ? es : en;
  return (
    <section id="programs" className="py-20 md:py-28 bg-green-light">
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.programs.map((program, i) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Link
                to={lp(program.link)}
                className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group block h-full"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={program.image} {...imageSize(program.image, "third")}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    style={{ objectPosition: program.objectPosition ?? "center 35%" }}
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold font-body px-3 py-1 rounded-full">
                    {program.ages}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-xl text-foreground mb-2">{program.title}</h3>
                  <p className="text-muted-foreground font-body leading-relaxed text-sm">{program.description}</p>
                  <span className="inline-block mt-4 text-primary font-body font-bold text-sm">
                    {program.linkLabel ?? t.explore(program.title)}
                  </span>
                </div>
              </Link>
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
            to={lp("/programs/")}
            className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-bold font-body hover:opacity-90 transition-all shadow-md"
          >
            {t.button}
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramsSection;
