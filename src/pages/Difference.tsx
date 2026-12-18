import { motion } from "framer-motion";
import { Shield, Star, Users, Heart, BookOpen, Sun, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABlock from "@/components/CTABlock";
import SectionHeader from "@/components/SectionHeader";

import musicImg from "@/assets/music-activities.webp";
import differenceHero from "@/assets/difference-hero.webp";
import certificationsImg from "@/assets/trs-four-star-badge.webp";
import expertManagementImg from "@/assets/expert-management.webp";
import safetyImg from "@/assets/safety-camera.webp";
import trsRatingImg from "@/assets/trs-four-star-badge.webp";
import lovingEnvironmentImg from "@/assets/loving-environment.webp";
import provenCurriculumImg from "@/assets/proven-curriculum.webp";
import enrichmentImg from "@/assets/enrichment-activities.webp";
import Seo from "@/components/Seo";
import { imageSize } from "@/lib/image-sizes";
import { useI18n } from "@/lib/i18n";

// Icons, colors and photos are the same in both languages; `key` drives the image styling below.
const featureMeta = [
  { key: "management", icon: Users, color: "bg-primary/10 text-primary", image: expertManagementImg },
  { key: "safety", icon: Shield, color: "bg-secondary/10 text-secondary", image: safetyImg },
  { key: "trs", icon: Star, color: "bg-accent/20 text-accent-foreground", image: trsRatingImg },
  { key: "loving", icon: Heart, color: "bg-coral/10 text-coral", image: lovingEnvironmentImg },
  { key: "curriculum", icon: BookOpen, color: "bg-primary/10 text-primary", image: provenCurriculumImg },
  { key: "enrichment", icon: Sun, color: "bg-secondary/10 text-secondary", image: enrichmentImg },
];

// English text; the Spanish copy below must keep the same shape.
const en = {
  seoDescription: "See what sets our Houston childcare apart: Texas Rising Star highest rating, Frog Street curriculum, safe classrooms and teachers who know your child.",
  heroBadge: "⭐ Why Choose Us",
  heroTitle: "The Brentwood",
  heroHighlight: "Difference",
  heroSubtitle: "More than childcare — a TRS 4-Star community dedicated to nurturing your child's fullest potential with expert leadership, proven curriculum, and genuine love.",
  introLabel: "Our promise to your family",
  introTitle: "What Sets Us Apart",
  introSubtitle: "Six pillars of excellence define the Brentwood Children's Academy experience — and every one of them is felt the moment you walk through our doors.",
  stat1Value: "4-Star",
  stat1Label: "Texas Rising Star Rating",
  stat2Label: "Center of Excellence Member",
  stat3Label: "Years of Leadership Experience",
  features: [
    {
      title: "Expert Management",
      description: "Owners Hugh (Himanshu) and Nidhi Trivedi bring advanced education degrees and hands-on leadership to Brentwood every day.",
      details: [
        "Owners hold multiple degrees in Education and Business Administration",
        "On-site director with over 20 years of childcare leadership experience",
        "Ongoing professional development required for all staff members",
        "Low teacher turnover means consistent, familiar faces for your child",
        "Bilingual staff available to serve Spanish-speaking families",
        "Management team actively engaged in daily operations",
      ],
    },
    {
      title: "Safety First",
      description: "From 4K security cameras to CPR-certified teachers, every layer of our facility is designed to keep your child safe.",
      details: [
        "4K security cameras covering all indoor and outdoor areas 24/7",
        "Secure keypad entry — only authorized persons may enter the facility",
        "All staff CPR, First Aid, and safe sleep certified",
        "Daily sanitization protocols and health screenings at arrival",
        "Regular fire drills, lockdown drills, and emergency preparedness training",
        "No child released without verified authorized guardian identification",
      ],
    },
    {
      title: "TRS 4-Star Rating",
      description: "Texas Rising Star's highest rating — and Center of Excellence (CoE) membership — reflecting years of demonstrated excellence.",
      details: [
        "Texas Rising Star 4-Star — the highest achievable rating in Texas",
        "Invited member of the Center of Excellence (CoE), an invitation-only group",
        "Meets and significantly exceeds all state quality standards",
        "Regular third-party evaluations ensure continuous improvement",
        "Recognized for staff qualifications, curriculum quality, and family engagement",
        "TRS rating reflects years of sustained commitment to excellence",
      ],
    },
    {
      title: "Loving Environment",
      description: "Small class sizes, consistent caregivers, and a genuine culture of warmth ensure every child feels truly at home.",
      details: [
        "Small class sizes maintained well below state maximum ratios",
        "Nurturing, family-like atmosphere in every classroom every day",
        "Encouragement-based teaching — positive reinforcement at its core",
        "Daily communication with families through reports and open-door dialogue",
        "Welcoming, inclusive environment for children of all backgrounds and abilities",
        "Se Habla Español — bilingual communication available for Spanish-speaking families",
      ],
    },
    {
      title: "Proven Curriculum",
      description: "The Frog Street research-based curriculum prepares children academically, socially, and emotionally for long-term school success.",
      details: [
        "Frog Street curriculum — proven, research-backed, and Texas state-aligned",
        "Balanced approach to academics, social-emotional, and physical development",
        "Age-appropriate learning centers in every classroom environment",
        "Regular developmental assessments to track individual progress",
        "Kindergarten readiness program with consistently proven outcomes",
        "STEAM integration across all age groups and learning activities",
      ],
    },
    {
      title: "Enrichment Activities",
      description: "Music, art, STEAM, outdoor play, and performing arts woven into every day to spark curiosity, creativity, and confidence.",
      details: [
        "Daily music, art, and creative expression activities for all ages",
        "STEAM projects introducing science, technology, engineering, and math",
        "Outdoor play and physical fitness incorporated into every daily schedule",
        "Cultural celebrations and community awareness events throughout the year",
        "Seasonal field trips to local Houston attractions",
        "Summer camp with themed adventure weeks, water play, and performing arts showcases",
      ],
    },
  ],
};

const es: typeof en = {
  seoDescription: "Lo que distingue a nuestra guardería en Houston: 4 estrellas de Texas Rising Star, currículo Frog Street, salones seguros y maestros que conocen a su hijo.",
  heroBadge: "⭐ Por qué elegirnos",
  heroTitle: "La diferencia",
  heroHighlight: "Brentwood",
  heroSubtitle: "Más que una guardería: una comunidad con 4 estrellas de TRS, dedicada a ayudar a su hijo a desarrollar todo su potencial, con una dirección experta, un currículo comprobado y mucho cariño.",
  introLabel: "Nuestra promesa a su familia",
  introTitle: "Lo que nos distingue",
  introSubtitle: "Seis pilares de excelencia definen la experiencia en Brentwood Children's Academy, y usted los sentirá desde el momento en que entre por nuestra puerta.",
  stat1Value: "4 estrellas",
  stat1Label: "Calificación de Texas Rising Star",
  stat2Label: "Miembro de Center of Excellence",
  stat3Label: "Años de experiencia en dirección",
  features: [
    {
      title: "Dirección con experiencia",
      description: "Los dueños, Hugh (Himanshu) y Nidhi Trivedi, tienen títulos avanzados en educación y dirigen Brentwood de cerca todos los días.",
      details: [
        "Los dueños tienen varios títulos en Educación y Administración de Empresas",
        "Directora presente en la guardería, con más de 20 años de experiencia al frente de programas de cuidado infantil",
        "Capacitación continua obligatoria para todo el personal",
        "Poca rotación de maestros: su hijo ve caras conocidas todos los días",
        "Personal bilingüe para atender a las familias que hablan español",
        "El equipo directivo participa activamente en el día a día",
      ],
    },
    {
      title: "Primero, la seguridad",
      description: "Desde cámaras de seguridad 4K hasta maestros certificados en RCP, cada detalle de nuestras instalaciones está pensado para proteger a su hijo.",
      details: [
        "Cámaras de seguridad 4K en todas las áreas interiores y exteriores, las 24 horas",
        "Entrada con código: solo las personas autorizadas pueden entrar",
        "Todo el personal certificado en RCP, primeros auxilios y sueño seguro",
        "Limpieza y desinfección diarias, y revisión de salud a la llegada",
        "Simulacros de incendio y de encierro con regularidad, y capacitación para emergencias",
        "Ningún niño sale sin que verifiquemos la identificación de un adulto autorizado",
      ],
    },
    {
      title: "4 estrellas de TRS",
      description: "Tenemos la calificación más alta de Texas Rising Star y somos miembros de Center of Excellence (CoE), fruto de años de excelencia comprobada.",
      details: [
        "4 estrellas de Texas Rising Star: la calificación más alta que se puede alcanzar en Texas",
        "Miembro de Center of Excellence (CoE), un grupo al que solo se entra por invitación",
        "Cumplimos y superamos ampliamente todos los estándares de calidad del estado",
        "Evaluaciones externas periódicas que nos ayudan a mejorar continuamente",
        "Reconocidos por la preparación del personal, la calidad del currículo y la participación de las familias",
        "La calificación de TRS refleja años de compromiso constante con la excelencia",
      ],
    },
    {
      title: "Un ambiente lleno de cariño",
      description: "Grupos pequeños, los mismos maestros cada día y un cariño verdadero hacen que cada niño se sienta como en casa.",
      details: [
        "Grupos pequeños, muy por debajo del número máximo de niños por maestro que permite el estado",
        "Un ambiente cariñoso y familiar en cada salón, todos los días",
        "Enseñanza que motiva, con el refuerzo positivo como base",
        "Comunicación diaria con las familias, con reportes y una política de puertas abiertas",
        "Un ambiente acogedor e inclusivo para niños de todos los orígenes y capacidades",
        "Se habla español: las familias pueden comunicarse con nosotros en español",
      ],
    },
    {
      title: "Currículo comprobado",
      description: "El currículo Frog Street, basado en investigación, prepara a los niños en lo académico, lo social y lo emocional para que tengan éxito en la escuela a largo plazo.",
      details: [
        "Currículo Frog Street: comprobado, basado en investigación y alineado con los estándares de Texas",
        "Un equilibrio entre lo académico, lo socioemocional y el desarrollo físico",
        "Centros de aprendizaje adecuados a cada edad en todos los salones",
        "Evaluaciones periódicas del desarrollo para seguir el progreso de cada niño",
        "Programa de preparación para kínder con resultados comprobados",
        "STEAM integrado en todas las edades y actividades de aprendizaje",
      ],
    },
    {
      title: "Actividades enriquecedoras",
      description: "Música, arte, STEAM, juego al aire libre y artes escénicas todos los días para despertar la curiosidad, la creatividad y la confianza.",
      details: [
        "Música, arte y actividades creativas todos los días para todas las edades",
        "Proyectos de STEAM para descubrir la ciencia, la tecnología, la ingeniería y las matemáticas",
        "Juego al aire libre y actividad física como parte del horario diario",
        "Celebraciones culturales y eventos de la comunidad durante todo el año",
        "Excursiones de temporada a lugares de interés en Houston",
        "Campamento de verano con semanas temáticas de aventura, juegos con agua y presentaciones artísticas",
      ],
    },
  ],
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Difference = () => {
  const { isEs, pagePath } = useI18n();
  const t = isEs ? es : en;
  const features = t.features.map((f, i) => ({ ...f, ...featureMeta[i] }));
  return (
    <div className="min-h-screen bg-background">
      <Seo title={"Why Families Choose Our Houston Academy | Brentwood Children's Academy"} description={t.seoDescription} path={pagePath("/difference")} />
      <Navbar />
      <main>
        <PageHero
          badge={t.heroBadge}
          title={t.heroTitle}
          highlight={t.heroHighlight}
          subtitle={t.heroSubtitle}
          image={differenceHero}
        />

        {/* Intro summary */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <SectionHeader
                label={t.introLabel}
                title={t.introTitle}
                subtitle={t.introSubtitle}
              />
              <div className="grid sm:grid-cols-3 gap-4 -mt-4 mb-4">
                <div className="bg-primary/10 rounded-2xl p-5 text-center">
                  <p className="font-display font-bold text-3xl text-primary">{t.stat1Value}</p>
                  <p className="font-body text-sm text-muted-foreground mt-1">{t.stat1Label}</p>
                </div>
                <div className="bg-secondary/10 rounded-2xl p-5 text-center">
                  <p className="font-display font-bold text-3xl text-secondary">CoE</p>
                  <p className="font-body text-sm text-muted-foreground mt-1">{t.stat2Label}</p>
                </div>
                <div className="bg-accent/20 rounded-2xl p-5 text-center">
                  <p className="font-display font-bold text-3xl text-accent-foreground">20+</p>
                  <p className="font-body text-sm text-muted-foreground mt-1">{t.stat3Label}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature cards overview */}
        <section className="pb-16 bg-background">
          <div className="container mx-auto px-4">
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
          </div>
        </section>

        {/* Expanded sections for each feature */}
        {features.map((feature, i) => (
          <section
            key={feature.title}
            className={`py-20 md:py-28 ${i % 2 === 0 ? "bg-green-light" : "bg-background"}`}
          >
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className={i % 2 !== 0 ? "lg:order-2" : ""}
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center flex-shrink-0`}>
                        <feature.icon className="w-7 h-7" />
                      </div>
                      <div>
                        <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground">{feature.title}</h2>
                        <p className="text-muted-foreground font-body text-sm mt-1">{feature.description}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {feature.details.map((detail, j) => (
                        <motion.div
                          key={j}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: j * 0.06 }}
                          className="bg-card rounded-xl p-4 border border-border flex items-start gap-3"
                        >
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <p className="text-foreground font-body text-sm leading-relaxed">{detail}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: i % 2 === 0 ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className={`rounded-2xl overflow-hidden h-80 md:h-96 ${feature.key === "trs" ? "bg-[#d6eef9]" : ""} ${i % 2 !== 0 ? "lg:order-1" : ""}`}
                  >
                    <img
                      src={feature.image} {...imageSize(feature.image)}
                      alt={feature.title}
                      className={`w-full h-full ${feature.key === "trs" ? "object-contain" : feature.key === "enrichment" ? "object-cover object-right" : "object-cover object-top"}`}
                      loading="lazy"
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          </section>
        ))}

        <CTABlock />
      </main>
      <Footer />
    </div>
  );
};

export default Difference;
