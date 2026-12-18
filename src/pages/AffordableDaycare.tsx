import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Phone, CheckCircle, Star, BookOpen, Cpu, ShieldCheck, Utensils, ThumbsUp, ArrowRight, MapPin, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABlock from "@/components/CTABlock";
import SectionHeader from "@/components/SectionHeader";
import JsonLd from "@/components/JsonLd";
import Seo from "@/components/Seo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import heroImg from "@/assets/loving-environment.webp";
import classroomImg from "@/assets/preschool-classroom.webp";
import { imageSize } from "@/lib/image-sizes";
import { useI18n } from "@/lib/i18n";

const whyStyles = [
  { icon: Star, color: "bg-primary/10 text-primary" },
  { icon: BookOpen, color: "bg-secondary/10 text-secondary" },
  { icon: Cpu, color: "bg-accent/20 text-accent-foreground" },
  { icon: ShieldCheck, color: "bg-coral/10 text-coral" },
  { icon: Utensils, color: "bg-primary/10 text-primary" },
  { icon: ThumbsUp, color: "bg-secondary/10 text-secondary" },
];

const programLinks = [
  "/programs/infant-toddler/",
  "/programs/preschool/",
  "/programs/pre-kindergarten/",
  "/programs/school-age/",
  "/programs/summer-camp/",
];

// English text; the Spanish copy below keeps the same shape.
const en = {
  seoDescription: "Proud Workforce Solutions childcare provider in NW Houston. Texas Rising Star 4-star daycare, free meals, bilingual staff. Ages 6 wks–12 yrs.",
  heroBadge: "💛 Workforce Solutions Welcome",
  heroTitle: "Affordable Daycare in NW Houston,",
  heroHighlight: "Proudly Accepting Workforce Solutions",
  heroSubtitle: "Texas Rising Star 4-star care for children 6 weeks to 12 years, with free breakfast, lunch and snacks every day.",
  budgetTitle: "Quality Childcare That Fits Your Budget",
  budgetLead: "Great childcare shouldn't be out of reach, and at Brentwood Children's Academy it isn't.",
  budgetText: "We're a family-owned daycare at 7210 N. Eldridge Pkwy, Houston, TX 77041. We've served Northwest Houston families since 2003, with competitive rates, sibling discounts, and free breakfast, lunch and snacks every day.",
  tourButton: "Schedule a Tour",
  callButton: "Call 713-466-9407",
  classroomAlt: "Preschoolers building with colorful letter blocks at Brentwood in Northwest Houston",
  wsTitle: "A Proud Workforce Solutions Childcare Provider",
  wsLead: "Yes, we accept Workforce Solutions childcare assistance, and we're proud to.",
  wsText: "Families using Workforce Solutions get the same Texas Rising Star 4-star program as every other family in our center. Already approved, or just getting started? Call us at 713-466-9407 and we'll walk you through enrollment.",
  whyTitle: "Why Families Choose Us: Texas Rising Star 4 Stars",
  whyLead: "We hold Texas Rising Star's highest possible rating: 4 Stars.",
  whyItems: [
    "Center of Excellence Member",
    "Frog Street research-based curriculum",
    "Robotics & STEAM with KIBO, plus music, art and outdoor play",
    "4K security cameras, secure keypad entry and CPR-certified staff",
    "Free breakfast, lunch and snacks every day, or send your own food if you prefer",
    "Highly rated by families on Google",
  ],
  programsTitle: "Infant, Toddler, Preschool and After-School Care",
  programsLead: "We care for children from 6 weeks to 12 years old.",
  programs: [
    { name: "Infant & Toddler", ages: "6 weeks – 2 years" },
    { name: "Preschool", ages: "3 – 4 years" },
    { name: "Pre-Kindergarten", ages: "4 – 5 years" },
    { name: "School Age / Varsity Club, before & after school", ages: "5 – 12 years" },
    { name: "Summer Camp", ages: "" },
  ],
  spanishTitle: "Hablamos Español: Bilingual Daycare in NW Houston",
  spanishLead: "Our director and most of our staff speak both Spanish and English.",
  langLink: "/es/workforce-solutions/",
  langLinkText: "Haga clic para ver en español →",
  areaTitle: "Serving Houston, Jersey Village, Cypress and Copperfield",
  areaLead: "We're on N. Eldridge Pkwy, close to families in 77041, 77064, 77065 and 77095.",
  areaHours: "We're open Monday–Friday, 6:30 AM – 6:00 PM.",
  faqLabel: "Common questions",
  faqTitle: "Frequently Asked Questions",
  faqs: [
    { question: "Do you accept Workforce Solutions childcare assistance?", answer: "Yes. We're a proud Workforce Solutions childcare provider and welcome families using childcare assistance." },
    { question: "Do you also accept CCMS?", answer: "Yes. CCMS and Workforce Solutions are two separate programs, and we accept both. Not sure which one you have? Call us at 713-466-9407 and we'll help you get started." },
    { question: "How much does daycare cost?", answer: "Rates depend on your child's age and schedule. Call 713-466-9407 or see our tuition page for current rates, sibling discounts and promotions." },
    { question: "Are meals included?", answer: "Yes. Breakfast, lunch and snacks are provided free every day. Parents are also welcome to send any food they like." },
    { question: "Do your teachers speak Spanish?", answer: "Yes. Our director and most of our staff speak Spanish and English." },
    { question: "What ages do you accept?", answer: "6 weeks through 12 years." },
    { question: "What are your hours?", answer: "Monday–Friday, 6:30 AM – 6:00 PM." },
  ],
  ctaTitle: "Ready to See the Brentwood Difference?",
  ctaSubtitle: "Schedule a free, no-pressure tour and find out how Workforce Solutions can work for your family.",
};

const es: typeof en = {
  seoDescription: "Guardería del noroeste de Houston que acepta Workforce Solutions. Texas Rising Star 4 estrellas, comidas gratis, personal bilingüe. De 6 semanas a 12 años.",
  heroBadge: "💛 Bienvenidas las familias de Workforce Solutions",
  heroTitle: "Guardería a buen precio en el noroeste de Houston,",
  heroHighlight: "con orgullo aceptamos Workforce Solutions",
  heroSubtitle: "Cuidado infantil con 4 estrellas de Texas Rising Star para niños de 6 semanas a 12 años, con desayuno, almuerzo y meriendas gratis todos los días.",
  budgetTitle: "Cuidado infantil de calidad que cabe en su presupuesto",
  budgetLead: "Un buen cuidado infantil no debería estar fuera de su alcance, y en Brentwood Children's Academy no lo está.",
  budgetText: "Somos una guardería familiar en 7210 N. Eldridge Pkwy, Houston, TX 77041. Atendemos a las familias del noroeste de Houston desde 2003, con precios competitivos, descuento para hermanos y desayuno, almuerzo y meriendas gratis todos los días.",
  tourButton: "Programe una visita",
  callButton: "Llame al 713-466-9407",
  classroomAlt: "Niños de preescolar armando bloques de letras de colores en Brentwood, en el noroeste de Houston",
  wsTitle: "Orgullosos de ser proveedores de cuidado infantil de Workforce Solutions",
  wsLead: "Sí, aceptamos la ayuda para el cuidado infantil de Workforce Solutions, y con mucho orgullo.",
  wsText: "Las familias con Workforce Solutions reciben el mismo programa de 4 estrellas de Texas Rising Star que todas las demás familias de nuestra guardería. ¿Ya tiene la aprobación o apenas va a comenzar el trámite? Llámenos al 713-466-9407 y le explicamos paso a paso cómo inscribir a su hijo.",
  whyTitle: "Por qué nos eligen las familias: 4 estrellas de Texas Rising Star",
  whyLead: "Tenemos la calificación más alta posible de Texas Rising Star: 4 estrellas.",
  whyItems: [
    "Miembro de Center of Excellence",
    "Currículo Frog Street, basado en la investigación",
    "Robótica y STEAM con KIBO, además de música, arte y juego al aire libre",
    "Cámaras de seguridad 4K, entrada con código y personal certificado en RCP",
    "Desayuno, almuerzo y meriendas gratis todos los días; si prefiere, también puede mandar la comida de su hijo",
    "Muy bien calificados por las familias en Google",
  ],
  programsTitle: "Cuidado para bebés, niños pequeños, preescolar y después de la escuela",
  programsLead: "Cuidamos a niños de 6 semanas a 12 años.",
  programs: [
    { name: "Bebés y niños pequeños", ages: "6 semanas a 2 años" },
    { name: "Preescolar", ages: "3 a 4 años" },
    { name: "Pre-kínder", ages: "4 a 5 años" },
    { name: "Edad escolar / Varsity Club, antes y después de la escuela", ages: "5 a 12 años" },
    { name: "Campamento de verano", ages: "" },
  ],
  spanishTitle: "Hablamos español: guardería bilingüe en el noroeste de Houston",
  spanishLead: "Nuestra directora y la mayoría de nuestro personal hablan español e inglés.",
  langLink: "/affordable-daycare-workforce-solutions/",
  langLinkText: "Click to view in English →",
  areaTitle: "Atendemos a Houston, Jersey Village, Cypress y Copperfield",
  areaLead: "Estamos sobre N. Eldridge Pkwy, cerca de las familias de los códigos postales 77041, 77064, 77065 y 77095.",
  areaHours: "Abrimos de lunes a viernes, 6:30 a. m. – 6:00 p. m.",
  faqLabel: "Preguntas comunes",
  faqTitle: "Preguntas frecuentes",
  faqs: [
    { question: "¿Aceptan la ayuda para el cuidado infantil de Workforce Solutions?", answer: "Sí. Estamos orgullosos de ser proveedores de cuidado infantil de Workforce Solutions y recibimos con gusto a las familias que usan esta ayuda." },
    { question: "¿También aceptan CCMS?", answer: "Sí. CCMS y Workforce Solutions son dos programas distintos, y aceptamos los dos. ¿No sabe cuál tiene? Llámenos al 713-466-9407 y le ayudamos a empezar." },
    { question: "¿Cuánto cuesta la guardería?", answer: "El precio depende de la edad de su hijo y del horario. Llame al 713-466-9407 o vea nuestra página de costos para conocer los precios actuales, el descuento para hermanos y las promociones." },
    { question: "¿Las comidas están incluidas?", answer: "Sí. El desayuno, el almuerzo y las meriendas son gratis todos los días. También puede mandar la comida que usted prefiera." },
    { question: "¿Los maestros hablan español?", answer: "Sí. Nuestra directora y la mayoría de nuestro personal hablan español e inglés." },
    { question: "¿Qué edades aceptan?", answer: "De 6 semanas a 12 años." },
    { question: "¿Cuál es su horario?", answer: "De lunes a viernes, 6:30 a. m. – 6:00 p. m." },
  ],
  ctaTitle: "¿Quiere conocer la diferencia Brentwood?",
  ctaSubtitle: "Programe una visita gratis y sin compromiso, y descubra cómo Workforce Solutions puede ayudar a su familia.",
};

const h2Class = "font-display font-bold text-3xl md:text-4xl text-foreground mb-4";
const leadClass = "font-body font-bold text-lg text-foreground mb-4";
const textClass = "text-muted-foreground font-body text-lg leading-relaxed";

const AffordableDaycare = () => {
  const { isEs, lp, pagePath } = useI18n();
  const t = isEs ? es : en;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(isEs ? { inLanguage: "es" } : {}),
    mainEntity: t.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  const whyItems = t.whyItems.map((text, i) => ({ text, ...whyStyles[i] }));
  const programs = t.programs.map((program, i) => ({ ...program, link: programLinks[i] }));
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={"Affordable Daycare NW Houston | Brentwood Children's Academy"}
        description={t.seoDescription}
        path={pagePath("/affordable-daycare-workforce-solutions")}
      />
      <JsonLd data={faqSchema} />
      <Navbar />
      <main>
        <PageHero
          badge={t.heroBadge}
          title={t.heroTitle}
          highlight={t.heroHighlight}
          subtitle={t.heroSubtitle}
          image={heroImg}
        />

        {/* 1. Budget */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                  <h2 className={h2Class}>{t.budgetTitle}</h2>
                  <p className={leadClass}>{t.budgetLead}</p>
                  <p className={`${textClass} mb-6`}>
                    {t.budgetText}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to={lp("/schedule-tour/")}
                      className="flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-full font-bold font-body text-sm hover:opacity-90 transition-all shadow-md"
                    >
                      {t.tourButton}
                    </Link>
                    <a
                      href="tel:713-466-9407"
                      className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold font-body text-sm hover:opacity-90 transition-all shadow-md"
                    >
                      <Phone className="w-4 h-4" /> {t.callButton}
                    </a>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="rounded-2xl overflow-hidden h-72 md:h-80"
                >
                  <img src={classroomImg} {...imageSize(classroomImg)} alt={t.classroomAlt} className="w-full h-full object-cover" loading="lazy" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Workforce Solutions */}
        <section className="py-16 md:py-20 bg-green-light">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto bg-card rounded-2xl p-8 md:p-10 border border-border text-center"
            >
              <h2 className={h2Class}>{t.wsTitle}</h2>
              <p className={leadClass}>{t.wsLead}</p>
              <p className={`${textClass} mb-6`}>
                {t.wsText}
              </p>
              <a
                href="tel:713-466-9407"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold font-body text-sm hover:opacity-90 transition-all shadow-md"
              >
                <Phone className="w-4 h-4" /> {t.callButton}
              </a>
            </motion.div>
          </div>
        </section>

        {/* 3. Why families choose us */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className={h2Class}>{t.whyTitle}</h2>
              <p className={leadClass}>{t.whyLead}</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {whyItems.map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow"
                >
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-4`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <p className="text-foreground font-body font-semibold leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Programs */}
        <section className="py-16 md:py-20 bg-green-light">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <h2 className={h2Class}>{t.programsTitle}</h2>
                <p className={leadClass}>{t.programsLead}</p>
              </div>
              <ul className="space-y-3">
                {programs.map((program, i) => (
                  <motion.li
                    key={program.link}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link
                      to={lp(program.link)}
                      className="flex items-center justify-between gap-4 bg-card rounded-2xl px-6 py-4 border border-border hover:shadow-md transition-shadow group"
                    >
                      <span className="flex items-start gap-3 font-body text-foreground">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>
                          <span className="font-bold">{program.name}</span>
                          {program.ages && <span className="text-muted-foreground"> ({program.ages})</span>}
                        </span>
                      </span>
                      <ArrowRight className="w-5 h-5 text-primary flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. Spanish + 6. Area */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-8 border border-border"
              >
                <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">{t.spanishTitle}</h2>
                <p className={leadClass}>{t.spanishLead}</p>
                <Link to={t.langLink} hrefLang={isEs ? "en" : "es"} lang={isEs ? "en" : "es"} className="inline-flex items-center gap-1 text-primary font-body font-bold hover:underline">
                  {t.langLinkText}
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-card rounded-2xl p-8 border border-border"
              >
                <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">{t.areaTitle}</h2>
                <p className={leadClass}>{t.areaLead}</p>
                <p className="flex items-center gap-2 text-muted-foreground font-body mb-2">
                  <MapPin className="w-4 h-4 text-secondary flex-shrink-0" /> 7210 N. Eldridge Pkwy, Houston, TX 77041
                </p>
                <p className="flex items-center gap-2 text-muted-foreground font-body">
                  <Clock className="w-4 h-4 text-secondary flex-shrink-0" /> {t.areaHours}
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 7. FAQs */}
        <section id="faqs" className="py-20 md:py-28 bg-green-light">
          <div className="container mx-auto px-4">
            <SectionHeader label={t.faqLabel} title={t.faqTitle} subtitle="" />
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-3">
                {t.faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-2xl border border-border px-6 data-[state=open]:shadow-md transition-shadow">
                    <AccordionTrigger className="font-body font-bold text-foreground text-left hover:no-underline">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground font-body leading-relaxed">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <CTABlock
          title={t.ctaTitle}
          subtitle={t.ctaSubtitle}
        />
      </main>
      <Footer />
    </div>
  );
};

export default AffordableDaycare;
