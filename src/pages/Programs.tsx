import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABlock from "@/components/CTABlock";
import PageFaqSection from "@/components/PageFaqSection";
import SectionHeader from "@/components/SectionHeader";
import toddlerImg from "@/assets/programs-toddler.webp";
import preschoolImg from "@/assets/programs-preschool.webp";
import prekImg from "@/assets/programs-prek.webp";
import schoolAgeImg from "@/assets/school-age-program.webp";
import summerImg from "@/assets/summer-camp.webp";
import differenceHero from "@/assets/difference-hero.webp";
import Seo from "@/components/Seo";
import { imageSize } from "@/lib/image-sizes";
import { useI18n } from "@/lib/i18n";

const programImages = [
  { image: toddlerImg, link: "/programs/infant-toddler/" },
  { image: preschoolImg, link: "/programs/preschool/" },
  { image: prekImg, link: "/programs/pre-kindergarten/" },
  { image: schoolAgeImg, link: "/programs/school-age/" },
  { image: summerImg, link: "/programs/summer-camp/" },
];

const en = {
  seoDescription: "Explore our Houston childcare programs for every age: infants, toddlers, preschool, pre-kindergarten, school age Varsity Club and themed summer camp fun.",
  heroBadge: "🎓 Our Programs",
  heroTitle: "Programs for Every",
  heroHighlight: "Stage",
  heroSubtitle: "From infants to school age, our age-appropriate programs help every child thrive with love, learning, and laughter.",
  introLabel: "Age-appropriate learning",
  introTitle: "Find the Right Program",
  introSubtitle: "Each program at Brentwood Children's Academy is thoughtfully designed to meet the developmental needs of your child's unique stage — from a 6-week-old infant to a 12-year-old Varsity Club member.",
  stats: [
    { label: "Texas Rising Star", value: "4-Star Rated", color: "bg-accent/10 text-accent-foreground" },
    { label: "Ages Served", value: "6 Weeks – 12 Years", color: "bg-primary/10 text-primary" },
    { label: "Location", value: "Houston, TX", color: "bg-secondary/10 text-secondary" },
  ],
  learnMore: "Learn More →",
  programs: [
    {
      title: "Infant & Toddler",
      ages: "6 weeks – 2 years",
      description: "A warm, safe nursery environment with low teacher-to-child ratios, gentle daily routines, sensory exploration, and bonding activities that support every developmental milestone.",
      highlights: ["Low ratios exceeding state requirements", "Daily sensory exploration", "Language & motor development", "Loving, consistent caregivers"],
    },
    {
      title: "Preschool",
      ages: "3 – 4 years",
      description: "Creative, play-based Frog Street curriculum focusing on early literacy, math fundamentals, social-emotional skills, and hands-on discovery that builds a lifelong love of learning.",
      highlights: ["Frog Street research-based curriculum", "Early literacy & phonics", "Math foundations & counting", "Social-emotional development"],
    },
    {
      title: "Pre-Kindergarten",
      ages: "4 – 5 years",
      description: "A comprehensive school-readiness program that builds confidence, independence, and strong academic foundations in reading, writing, and math to ensure kindergarten success.",
      highlights: ["Kindergarten readiness focus", "Reading & writing foundations", "STEAM exposure and exploration", "Critical thinking skills"],
    },
    {
      title: "School Age / Varsity Club",
      ages: "5 – 12 years",
      description: "Before and after-school care with dedicated homework assistance, enrichment activities, organized sports, and meaningful social development in a safe, supervised environment.",
      highlights: ["Homework help with teacher support", "STEAM enrichment projects", "Organized sports & outdoor play", "Leadership development"],
    },
    {
      title: "Summer Camp",
      ages: "5 – 12 years",
      description: "An exciting summer adventure with weekly themed units, field trips to local attractions, water play, STEAM challenges, performing arts, and creative projects to keep minds active all summer.",
      highlights: ["Weekly themed adventure units", "2 field trips every week", "Water play & outdoor activities", "Arts, STEAM & performing arts"],
    },
  ],
  faqLabel: "Common questions",
  faqTitle: "Program FAQs",
  faqs: [
    { question: "What age do you start accepting babies?", answer: "We accept infants from 6 weeks old. Our infant and toddler program runs up to age 2, followed by preschool, pre-K and school-age care up to age 12." },
    { question: "What curriculum do you use in preschool and pre-K?", answer: "Our preschool and pre-K programs use the research-based Frog Street curriculum. Children also have weekly KIBO robotics and coding, HATCH Early Learning digital activities, music, art and outdoor play." },
    { question: "Are meals included?", answer: "Yes. Breakfast, lunch and snacks are free every day. You're also welcome to send your child's own food, and we accommodate allergies and special diets with advance notice." },
    { question: "How much does infant care or preschool cost?", answer: "Rates depend on your child's age and schedule. There's no registration fee and no hidden charges, and we offer sibling discounts. Call 713-466-9407 for current rates." },
    { question: "Do you accept Workforce Solutions and CCMS?", answer: "Yes. We're a proud Workforce Solutions childcare provider, and we also accept CCMS. Our team will help you with the application." },
    { question: "Do you offer before- and after-school care?", answer: "Yes. Our Varsity Club serves ages 5 to 12, with homework help and pickup from Hairgrove, Lee, Owens, Copeland, Metcalf and Horne Elementary (Cy-Fair ISD) and Harmony School of Achievement." },
  ],
};

const es: typeof en = {
  seoDescription: "Programas de cuidado infantil en Houston para cada edad: bebés, niños pequeños, preescolar, pre-kínder, Varsity Club y campamento de verano.",
  heroBadge: "🎓 Nuestros programas",
  heroTitle: "Programas para cada",
  heroHighlight: "etapa",
  heroSubtitle: "Desde bebés hasta niños en edad escolar, nuestros programas ayudan a cada niño a crecer con cariño, aprendizaje y alegría.",
  introLabel: "Aprendizaje para cada edad",
  introTitle: "Encuentre el programa ideal",
  introSubtitle: "Cada programa de Brentwood Children's Academy está pensado para lo que su hijo necesita en cada etapa: desde un bebé de 6 semanas hasta un niño de 12 años del Varsity Club.",
  stats: [
    { label: "Texas Rising Star", value: "4 estrellas", color: "bg-accent/10 text-accent-foreground" },
    { label: "Edades", value: "De 6 semanas a 12 años", color: "bg-primary/10 text-primary" },
    { label: "Ubicación", value: "Houston, TX", color: "bg-secondary/10 text-secondary" },
  ],
  learnMore: "Más información →",
  programs: [
    {
      title: "Bebés y niños pequeños",
      ages: "6 semanas – 2 años",
      description: "Un salón cálido y seguro, con pocos niños por maestro, rutinas diarias tranquilas, exploración sensorial y actividades que fortalecen el vínculo y acompañan cada etapa de su desarrollo.",
      highlights: ["Menos niños por maestro de lo que exige el estado", "Exploración sensorial todos los días", "Desarrollo del lenguaje y de la motricidad", "Maestros cariñosos y constantes"],
    },
    {
      title: "Preescolar",
      ages: "3 – 4 años",
      description: "El currículo Frog Street enseña a través del juego: primeras letras, números, habilidades sociales y emocionales, y actividades prácticas que despiertan el gusto por aprender.",
      highlights: ["Currículo Frog Street basado en investigación", "Lectoescritura inicial y fonética", "Bases de matemáticas y conteo", "Desarrollo social y emocional"],
    },
    {
      title: "Pre-kínder",
      ages: "4 – 5 años",
      description: "Un programa completo de preparación escolar que da confianza, independencia y buenas bases en lectura, escritura y matemáticas para que su hijo llegue listo al kínder.",
      highlights: ["Preparación para el kínder", "Bases de lectura y escritura", "Actividades de STEAM", "Pensamiento crítico"],
    },
    {
      title: "Edad escolar / Varsity Club",
      ages: "5 – 12 años",
      description: "Cuidado antes y después de la escuela con ayuda con la tarea, actividades enriquecedoras, deportes organizados y convivencia en un lugar seguro y supervisado.",
      highlights: ["Ayuda con la tarea, con apoyo de los maestros", "Proyectos de STEAM", "Deportes y juego al aire libre", "Desarrollo de liderazgo"],
    },
    {
      title: "Campamento de verano",
      ages: "5 – 12 años",
      description: "Un verano lleno de aventuras con semanas temáticas, excursiones a lugares de la zona, juegos de agua, retos de STEAM, artes escénicas y proyectos creativos para seguir aprendiendo todo el verano.",
      highlights: ["Semanas temáticas de aventura", "2 excursiones cada semana", "Juegos de agua y al aire libre", "Arte, STEAM y artes escénicas"],
    },
  ],
  faqLabel: "Preguntas comunes",
  faqTitle: "Preguntas frecuentes sobre los programas",
  faqs: [
    { question: "¿Desde qué edad aceptan bebés?", answer: "Aceptamos bebés desde las 6 semanas de edad. Nuestro programa de bebés y niños pequeños llega hasta los 2 años; después siguen preescolar, pre-kínder y edad escolar, hasta los 12 años." },
    { question: "¿Qué currículo usan en preescolar y pre-kínder?", answer: "En preescolar y pre-kínder usamos Frog Street, un currículo respaldado por la investigación. Además, cada semana los niños tienen robótica y programación con KIBO, actividades digitales de HATCH Early Learning, música, arte y juego al aire libre." },
    { question: "¿Las comidas están incluidas?", answer: "Sí. El desayuno, el almuerzo y las meriendas son gratis todos los días. Si prefiere, también puede mandar la comida de su hijo, y atendemos alergias y dietas especiales si nos avisa con anticipación." },
    { question: "¿Cuánto cuesta el cuidado de bebés o el preescolar?", answer: "El costo depende de la edad de su hijo y del horario. No cobramos cuota de inscripción ni cargos ocultos, y ofrecemos descuentos para hermanos. Llámenos al 713-466-9407 para conocer los precios actuales." },
    { question: "¿Aceptan Workforce Solutions y CCMS?", answer: "Sí. Somos proveedores de cuidado infantil de Workforce Solutions y también aceptamos CCMS. Nuestro equipo le orienta durante la solicitud." },
    { question: "¿Tienen cuidado antes y después de la escuela?", answer: "Sí. Nuestro Varsity Club es para niños de 5 a 12 años e incluye ayuda con la tarea y recogida en las primarias Hairgrove, Lee, Owens, Copeland, Metcalf y Horne (Cy-Fair ISD) y en Harmony School of Achievement." },
  ],
};

const Programs = () => {
  const { isEs, lp, pagePath } = useI18n();
  const t = isEs ? es : en;
  const programs = t.programs.map((p, i) => ({ ...p, ...programImages[i] }));
  return (
    <div className="min-h-screen bg-background">
      <Seo title={"Childcare Programs in Houston, TX | Brentwood Children's Academy"} description={t.seoDescription} path={pagePath("/programs")} />
      <Navbar />
      <main>
        <PageHero
          badge={t.heroBadge}
          title={t.heroTitle}
          highlight={t.heroHighlight}
          subtitle={t.heroSubtitle}
          image={differenceHero}
        />

        {/* Intro */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <SectionHeader
                label={t.introLabel}
                title={t.introTitle}
                subtitle={t.introSubtitle}
              />
              <div className="grid sm:grid-cols-3 gap-6 -mt-4">
                {t.stats.map((stat) => (
                  <div key={stat.label} className={`${stat.color} rounded-2xl p-6 border border-border`}>
                    <p className="font-display font-bold text-2xl">{stat.value}</p>
                    <p className="font-body text-sm mt-1 opacity-70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Program Cards */}
        <section className="pb-20 md:pb-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programs.map((program, i) => (
                <motion.div
                  key={program.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <Link
                    to={lp(program.link)}
                    className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group block h-full"
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={program.image} {...imageSize(program.image, "third")}
                        alt={program.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold font-body px-3 py-1 rounded-full">
                        {program.ages}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display font-bold text-xl text-foreground mb-2">{program.title}</h3>
                      <p className="text-muted-foreground font-body leading-relaxed text-sm mb-4">{program.description}</p>
                      <ul className="space-y-1.5 mb-4">
                        {program.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2 text-foreground font-body text-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                            {h}
                          </li>
                        ))}
                      </ul>
                      <span className="inline-block text-primary font-body font-bold text-sm group-hover:underline">
                        {t.learnMore}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <PageFaqSection id="programs-faq" label={t.faqLabel} title={t.faqTitle} faqs={t.faqs} />

        <CTABlock />
      </main>
      <Footer />
    </div>
  );
};

export default Programs;
