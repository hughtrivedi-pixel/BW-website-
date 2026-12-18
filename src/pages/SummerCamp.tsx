import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Bus,
  CalendarDays,
  Clock,
  Cpu,
  DollarSign,
  HandHeart,
  MapPin,
  Phone,
  School,
  ShieldCheck,
  Sun,
  Users,
  Utensils,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABlock from "@/components/CTABlock";
import SectionHeader from "@/components/SectionHeader";
import JsonLd from "@/components/JsonLd";
import Seo from "@/components/Seo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import heroImg from "@/assets/school-age-playground.webp";
import ranchImg from "@/assets/summer-camp.webp";
import horseImg from "@/assets/summer-camp-horse.webp";
import icecreamImg from "@/assets/summer-camp-icecream.webp";
import kiboImg from "@/assets/robotics-kibo-blocks.webp";
import { imageSize } from "@/lib/image-sizes";
import { useI18n } from "@/lib/i18n";

const PHONE = "713-466-9407";

const quickFactIcons = [CalendarDays, Clock, Users, Bus, Cpu, Utensils, HandHeart, School];

const en = {
  seoDescription:
    "Summer camp in Houston, TX for ages 5–12: 2 field trips and 2 robotics classes a week, free meals, Workforce Solutions accepted. Call for rates.",
  heroBadge: "☀️ Summer Camp 2027 · Ages 5–12",
  heroTitle: "Summer Camp in Houston, TX",
  heroHighlight: "Field Trips, Robotics & Free Meals",
  heroSubtitle: "Two field trips and two robotics classes every week, open 6:30 AM to 6:00 PM all summer, with Workforce Solutions accepted.",
  heroImageAlt: "Brentwood Children's Academy playground with yellow slides and a climbing wall on a sunny day",
  glanceTitle: "Summer Camp 2027 at a Glance",
  glanceText:
    "A full-day summer camp in Northwest Houston, close to Jersey Village, Cypress and Copperfield. Rates and current discounts are available by phone.",
  quickFacts: [
    { title: "All summer long", text: "Camp follows the Cy-Fair ISD calendar and runs while school is out." },
    { title: "6:30 AM – 6:00 PM", text: "Monday to Friday, the same hours as during the school year." },
    { title: "Built for ages 5–12", text: "Mostly elementary schoolers. Children of all ages up to 12 are welcome." },
    { title: "2 field trips every week", text: "Out and about every week of summer, with safe, supervised trips." },
    { title: "2 robotics classes every week", text: "Hands-on robotics and STEAM in our own robotics room." },
    { title: "Free meals", text: "Breakfast, lunch and snacks are free every day." },
    { title: "Workforce Solutions accepted", text: "Childcare assistance can be used for summer camp." },
    { title: "No school-year enrollment needed", text: "Summer camp is open to all families." },
  ],
  reserveSpot: "Reserve a Summer Spot",
  callForRates: `Call ${PHONE} for Rates`,
  tripsTitle: "Summer Camp With Field Trips Every Week",
  tripsText: "Campers head out on 2 field trips every week. Past trips have included Kemah, bounce houses, horseback riding and the zoo.",
  tripsListLabel: "Past field trips",
  fieldTrips: ["Kemah", "Bounce houses", "Horseback riding", "The zoo"],
  photoAlts: [
    "Brentwood campers in matching blue shirts on a hay wagon during a field trip to Oil Ranch",
    "Smiling camper on horseback during a summer camp horse riding trip",
    "Campers in matching shirts and paper hats on a field trip to the Blue Bell ice cream factory",
  ],
  roboticsTitle: "STEM Summer Camp: 2 Robotics Classes a Week",
  roboticsText:
    "Every week, campers build, code and test in 2 robotics classes in our robotics and STEAM room. The rest of the week is packed with themed fun:",
  campWeek: [
    "Weekly themes, such as space, ocean, dinosaurs, superheroes and nature",
    "STEAM challenges tied to each week's theme",
    "Water play and outdoor games on our 3 playgrounds",
    "Arts, crafts and drama",
    "Sports and team games",
    "End-of-summer talent show for families",
  ],
  roboticsLink: "See our robotics & STEAM program →",
  kiboAlt: "KIBO robot and coding blocks in front of planet posters in Brentwood's robotics room",
  costTitle: "Affordable Summer Camp: Call for Rates",
  costText: "Breakfast, lunch and snacks are included free, and we run discounts. Call us for current weekly rates and to ask what's available.",
  call: `Call ${PHONE}`,
  workforceTitle: "Summer Camp That Accepts Workforce Solutions",
  workforceText:
    "Yes, Workforce Solutions childcare assistance can be used for summer camp at Brentwood. Already approved or just getting started? We'll walk you through it.",
  workforceLink: "How Workforce Solutions works →",
  safetyTitle: "Safe, Supervised Summer Fun",
  safetyText: "Brentwood holds Texas Rising Star's highest rating: 4 Stars.",
  safety: [
    "All staff CPR and First Aid certified",
    "Head counts and buddy systems on every field trip",
    "Water safety rules for all water play",
    "Sunscreen and water breaks throughout the day",
    "4K security cameras and secure keypad entry at the center",
    "Allergy-aware meals and individual health plans",
  ],
  nearTitle: "Summer Camp Near Jersey Village, Cypress and Copperfield",
  nearText:
    "We're at 7210 N. Eldridge Pkwy in Northwest Houston, close to families in 77041, 77064, 77065 and 77095. During the school year our Varsity Club picks up from these nearby schools:",
  schoolsLabel: "Nearby schools",
  hours: "Monday–Friday, 6:30 AM – 6:00 PM",
  otherLangLink: "Haga clic para ver en español →",
  otherLangHref: "/es/campamento-de-verano/",
  otherLang: "es",
  faqLabel: "Common questions",
  faqTitle: "Summer Camp FAQs",
  faqs: [
    {
      question: "When does summer camp start and end?",
      answer:
        "Camp follows the Cy-Fair ISD calendar. It starts when school lets out for summer and runs until the new school year begins. Call 713-466-9407 for this year's exact dates.",
    },
    { question: "What are the summer camp hours?", answer: "Monday to Friday, 6:30 AM to 6:00 PM, the same hours as the rest of the year." },
    {
      question: "What ages is summer camp for?",
      answer:
        "Summer camp is mostly for elementary schoolers, ages 5 to 12. Children of all ages up to 12 are welcome, so call us to talk about the best fit for a younger child.",
    },
    {
      question: "How much does summer camp cost?",
      answer: "Please call 713-466-9407 for current rates. We also run discounts, so ask what's available when you call.",
    },
    {
      question: "Do you accept Workforce Solutions for summer camp?",
      answer: "Yes. Workforce Solutions childcare assistance can be used for summer camp. Call us and we'll help you get started.",
    },
    {
      question: "Are meals included?",
      answer: "Yes. Breakfast, lunch and snacks are free every day. You're also welcome to send your own food if you prefer.",
    },
    {
      question: "How many field trips are there?",
      answer:
        "Campers go on 2 field trips every week and take 2 robotics classes every week. Past trips include Kemah, bounce houses, horseback riding and the zoo.",
    },
    {
      question: "Does my child have to attend Brentwood during the school year?",
      answer: "No. Summer camp is open to all families, whether or not your child attends Brentwood during the school year.",
    },
    {
      question: "When should I sign up?",
      answer: "As early as you can. Spots fill quickly, so call 713-466-9407 or schedule a tour to reserve your child's place.",
    },
  ],
  serviceName: "Summer Camp",
  serviceDescription:
    "Summer day camp in Houston, TX for children ages 5 to 12, with 2 field trips and 2 robotics classes every week, free meals, and Workforce Solutions accepted.",
  serviceType: "Summer Camp",
  ctaTitle: "Reserve Your Child's Summer Spot",
  ctaSubtitle: "Spots fill quickly. Schedule a free tour or call 713-466-9407 for rates and current discounts.",
};

const es: typeof en = {
  seoDescription:
    "Campamento de verano en Houston para niños de 5 a 12 años: 2 excursiones y 2 clases de robótica por semana, comidas gratis y aceptamos Workforce Solutions.",
  heroBadge: "☀️ Campamento de verano 2027 · 5 a 12 años",
  heroTitle: "Campamento de verano en Houston, TX",
  heroHighlight: "con excursiones, robótica y comidas gratis",
  heroSubtitle: "Dos excursiones y dos clases de robótica cada semana, de 6:30 a. m. a 6:00 p. m. todo el verano. Aceptamos Workforce Solutions.",
  heroImageAlt: "Patio de juegos de Brentwood con resbaladillas amarillas y muro para escalar en un día soleado",
  glanceTitle: "El campamento de verano 2027 de un vistazo",
  glanceText:
    "Un campamento de día completo en el noroeste de Houston, cerca de Jersey Village, Cypress y Copperfield. Llámenos para conocer los precios y los descuentos actuales.",
  quickFacts: [
    { title: "Todo el verano", text: "Seguimos el calendario de Cy-Fair ISD: el campamento está abierto mientras no hay clases." },
    { title: "6:30 a. m. – 6:00 p. m.", text: "De lunes a viernes, el mismo horario que durante el año escolar." },
    { title: "Para niños de 5 a 12 años", text: "Sobre todo niños de primaria. Aceptamos niños de todas las edades, hasta los 12 años." },
    { title: "2 excursiones cada semana", text: "Salidas seguras y supervisadas todas las semanas del verano." },
    { title: "2 clases de robótica cada semana", text: "Robótica y STEAM con actividades prácticas en nuestro salón de robótica." },
    { title: "Comidas gratis", text: "Desayuno, almuerzo y meriendas gratis todos los días." },
    { title: "Aceptamos Workforce Solutions", text: "La ayuda para el cuidado infantil se puede usar para el campamento." },
    { title: "Abierto a todas las familias", text: "Su hijo no tiene que estar inscrito con nosotros durante el año escolar." },
  ],
  reserveSpot: "Aparte un lugar para el verano",
  callForRates: `Llame al ${PHONE} para conocer los precios`,
  tripsTitle: "Campamento de verano con excursiones cada semana",
  tripsText: "Los niños salen a 2 excursiones cada semana. Hemos ido a Kemah, a parques de brincolines, a montar a caballo y al zoológico.",
  tripsListLabel: "Excursiones anteriores",
  fieldTrips: ["Kemah", "Brincolines", "Paseos a caballo", "El zoológico"],
  photoAlts: [
    "Niños del campamento de Brentwood con camisetas azules iguales en una carreta de heno durante una excursión a Oil Ranch",
    "Niño del campamento sonriendo mientras monta a caballo durante una excursión",
    "Niños del campamento con camisetas iguales y gorros de papel en una excursión a la fábrica de helados Blue Bell",
  ],
  roboticsTitle: "Campamento de verano STEM: 2 clases de robótica por semana",
  roboticsText:
    "Cada semana, los niños construyen, programan y prueban robots en 2 clases de robótica en nuestro salón de robótica y STEAM. El resto de la semana está lleno de diversión con un tema diferente:",
  campWeek: [
    "Semanas temáticas: el espacio, el océano, los dinosaurios, los superhéroes, la naturaleza y más",
    "Retos de STEAM relacionados con el tema de cada semana",
    "Juegos con agua y al aire libre en nuestros 3 patios de juegos",
    "Arte, manualidades y teatro",
    "Deportes y juegos en equipo",
    "Show de talentos para las familias al final del verano",
  ],
  roboticsLink: "Conozca nuestro programa de robótica y STEAM →",
  kiboAlt: "Robot KIBO y bloques de programación frente a carteles de los planetas en el salón de robótica de Brentwood",
  costTitle: "Campamento de verano a buen precio: llame para conocer los precios",
  costText:
    "El desayuno, el almuerzo y las meriendas están incluidos sin costo, y ofrecemos descuentos. Llámenos para conocer los precios semanales actuales y las promociones disponibles.",
  call: `Llame al ${PHONE}`,
  workforceTitle: "Aceptamos Workforce Solutions para el verano",
  workforceText:
    "Sí, la ayuda de Workforce Solutions para el cuidado infantil se puede usar para el campamento de verano en Brentwood. ¿Ya tiene la aprobación o apenas va a comenzar el trámite? Con gusto le guiamos paso a paso.",
  workforceLink: "Cómo funciona Workforce Solutions →",
  safetyTitle: "Diversión segura y supervisada",
  safetyText: "Brentwood tiene la calificación más alta de Texas Rising Star: 4 estrellas.",
  safety: [
    "Todo el personal certificado en RCP y primeros auxilios",
    "Conteo frecuente de niños y sistema de compañeros en cada excursión",
    "Reglas de seguridad para todos los juegos con agua",
    "Protector solar y descansos para tomar agua durante el día",
    "Cámaras de seguridad 4K y entrada con código en el centro",
    "Atención a las alergias en las comidas y planes de salud individuales",
  ],
  nearTitle: "Campamento de verano cerca de Jersey Village, Cypress y Copperfield",
  nearText:
    "Estamos en 7210 N. Eldridge Pkwy, en el noroeste de Houston, cerca de las familias de los códigos postales 77041, 77064, 77065 y 77095. Durante el año escolar, nuestro Varsity Club recoge a los niños en estas escuelas cercanas:",
  schoolsLabel: "Escuelas cercanas",
  hours: "Lunes a viernes, 6:30 a. m. – 6:00 p. m.",
  otherLangLink: "Click to view in English →",
  otherLangHref: "/programs/summer-camp/",
  otherLang: "en",
  faqLabel: "Preguntas comunes",
  faqTitle: "Preguntas frecuentes sobre el campamento de verano",
  faqs: [
    {
      question: "¿Cuándo empieza y termina el campamento de verano?",
      answer:
        "El campamento sigue el calendario de Cy-Fair ISD. Empieza cuando terminan las clases y dura hasta que comienza el nuevo año escolar. Llámenos al 713-466-9407 para conocer las fechas exactas de este año.",
    },
    { question: "¿Cuál es el horario del campamento?", answer: "De lunes a viernes, de 6:30 a. m. a 6:00 p. m., el mismo horario que el resto del año." },
    {
      question: "¿Para qué edades es el campamento?",
      answer:
        "El campamento es sobre todo para niños de primaria, de 5 a 12 años. Aceptamos niños de todas las edades, hasta los 12 años. Si su hijo es más pequeño, llámenos y con gusto vemos cuál es la mejor opción para su familia.",
    },
    {
      question: "¿Cuánto cuesta el campamento de verano?",
      answer: "Llámenos al 713-466-9407 para conocer los precios actuales. También ofrecemos descuentos; pregunte por ellos cuando llame.",
    },
    {
      question: "¿Aceptan Workforce Solutions para el campamento de verano?",
      answer: "Sí. La ayuda de Workforce Solutions para el cuidado infantil se puede usar para el campamento. Llámenos y con gusto le ayudamos a comenzar.",
    },
    {
      question: "¿Las comidas están incluidas?",
      answer: "Sí. El desayuno, el almuerzo y las meriendas son gratis todos los días. Si prefiere, también puede mandar la comida de su hijo.",
    },
    {
      question: "¿Cuántas excursiones hay?",
      answer:
        "Los niños van a 2 excursiones y toman 2 clases de robótica cada semana. Hemos ido a Kemah, a parques de brincolines, a montar a caballo y al zoológico.",
    },
    {
      question: "¿Mi hijo tiene que estar inscrito en Brentwood durante el año escolar?",
      answer: "No. El campamento de verano está abierto a todas las familias, aunque su hijo no asista a Brentwood durante el año escolar.",
    },
    {
      question: "¿Cuándo debo inscribir a mi hijo?",
      answer: "Lo antes posible, porque los lugares se llenan rápido. Llámenos al 713-466-9407 o programe una visita para apartar el lugar de su hijo.",
    },
  ],
  serviceName: "Campamento de verano",
  serviceDescription:
    "Campamento de verano de día completo en Houston, TX para niños de 5 a 12 años, con 2 excursiones y 2 clases de robótica cada semana, comidas gratis, y aceptamos Workforce Solutions.",
  serviceType: "Campamento de verano",
  ctaTitle: "Aparte el lugar de su hijo para el verano",
  ctaSubtitle: "Los lugares se llenan rápido. Programe una visita gratis o llame al 713-466-9407 para conocer los precios y los descuentos actuales.",
};

const schools = [
  "Hairgrove Elementary",
  "Lee Elementary",
  "Owens Elementary",
  "Copeland Elementary",
  "Metcalf Elementary",
  "Horne Elementary",
  "Harmony School of Achievement",
];

const provider = {
  "@type": "ChildCare",
  name: "Brentwood Children's Academy",
  telephone: "+1-713-466-9407",
  address: {
    "@type": "PostalAddress",
    streetAddress: "7210 N. Eldridge Pkwy",
    addressLocality: "Houston",
    addressRegion: "TX",
    postalCode: "77041",
    addressCountry: "US",
  },
};

const photoSrcs = [ranchImg, horseImg, icecreamImg];

const h2Class = "font-display font-bold text-3xl md:text-4xl text-foreground mb-4";
const textClass = "text-muted-foreground font-body text-lg leading-relaxed";
const btnPrimary =
  "inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold font-body text-sm hover:opacity-90 transition-all shadow-md";
const btnSecondary =
  "inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-full font-bold font-body text-sm hover:opacity-90 transition-all shadow-md";

const SummerCamp = () => {
  const { isEs, lp, pagePath } = useI18n();
  const t = isEs ? es : en;
  const quickFacts = t.quickFacts.map((fact, i) => ({ ...fact, icon: quickFactIcons[i] }));
  const photos = photoSrcs.map((src, i) => ({ src, alt: t.photoAlts[i] }));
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
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.serviceName,
    description: t.serviceDescription,
    provider,
    areaServed: ["Houston", "Jersey Village", "Cypress", "Copperfield"],
    serviceType: t.serviceType,
    audience: { "@type": "PeopleAudience", suggestedMinAge: 5, suggestedMaxAge: 12 },
  };
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={"Summer Camp 2027 in Houston | Brentwood Children's Academy"}
        description={t.seoDescription}
        path={pagePath("/programs/summer-camp")}
      />
      <JsonLd data={faqSchema} />
      <JsonLd data={serviceSchema} />
      <Navbar />
      <main>
        <PageHero
          badge={t.heroBadge}
          title={t.heroTitle}
          highlight={t.heroHighlight}
          subtitle={t.heroSubtitle}
          image={heroImg}
          imageAlt={t.heroImageAlt}
        />

        {/* Quick facts */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className={h2Class}>{t.glanceTitle}</h2>
              <p className={textClass}>{t.glanceText}</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
              {quickFacts.map((fact, i) => (
                <motion.div
                  key={fact.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card rounded-2xl p-6 border border-border"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <fact.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">{fact.title}</h3>
                  <p className="text-muted-foreground font-body leading-relaxed">{fact.text}</p>
                </motion.div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row justify-center gap-3 mt-10">
              <Link to={lp("/schedule-tour/")} className={btnSecondary}>
                {t.reserveSpot}
              </Link>
              <a href={`tel:${PHONE}`} className={btnPrimary}>
                <Phone className="w-4 h-4" /> {t.callForRates}
              </a>
            </div>
          </div>
        </section>

        {/* Field trips */}
        <section className="py-16 md:py-20 bg-green-light">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className={h2Class}>{t.tripsTitle}</h2>
              <p className={textClass}>{t.tripsText}</p>
            </div>
            <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-4 mb-8">
              {photos.map((photo, i) => (
                <motion.img
                  key={photo.src}
                  src={photo.src}
                  {...imageSize(photo.src)}
                  alt={photo.alt}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-lg"
                  loading="lazy"
                />
              ))}
            </div>
            <ul className="flex flex-wrap justify-center gap-2" aria-label={t.tripsListLabel}>
              {t.fieldTrips.map((trip) => (
                <li
                  key={trip}
                  className="inline-flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2 font-body font-semibold text-sm text-foreground"
                >
                  <Bus className="w-4 h-4 text-primary flex-shrink-0" />
                  {trip}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Robotics + camp week */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className={h2Class}>{t.roboticsTitle}</h2>
                <p className={`${textClass} mb-6`}>{t.roboticsText}</p>
                <ul className="space-y-3">
                  {t.campWeek.map((item) => (
                    <li key={item} className="flex items-start gap-3 font-body text-foreground">
                      <Sun className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to={lp("/robotics-steam/")} className="inline-flex items-center gap-1 text-primary font-body font-bold hover:underline mt-6">
                  {t.roboticsLink}
                </Link>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <img
                  src={kiboImg}
                  {...imageSize(kiboImg)}
                  alt={t.kiboAlt}
                  className="w-full h-72 md:h-96 object-cover rounded-2xl shadow-lg"
                  loading="lazy"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Cost + Workforce */}
        <section className="py-16 md:py-20 bg-green-light">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-8 border border-border"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <DollarSign className="w-6 h-6" />
                </div>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">{t.costTitle}</h2>
                <p className={`${textClass} mb-6`}>{t.costText}</p>
                <a href={`tel:${PHONE}`} className={btnPrimary}>
                  <Phone className="w-4 h-4" /> {t.call}
                </a>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-card rounded-2xl p-8 border border-border"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <HandHeart className="w-6 h-6" />
                </div>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">{t.workforceTitle}</h2>
                <p className={`${textClass} mb-6`}>{t.workforceText}</p>
                <Link to={lp("/affordable-daycare-workforce-solutions/")} className="inline-flex items-center gap-1 text-primary font-body font-bold hover:underline">
                  {t.workforceLink}
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Safety */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className={h2Class}>{t.safetyTitle}</h2>
              <p className={textClass}>{t.safetyText}</p>
            </div>
            <ul className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-3">
              {t.safety.map((item) => (
                <li key={item} className="flex items-start gap-3 bg-card rounded-2xl px-5 py-3 border border-border font-body text-foreground">
                  <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Near you */}
        <section className="py-16 md:py-20 bg-green-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto bg-card rounded-2xl p-8 md:p-10 border border-border">
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">
                {t.nearTitle}
              </h2>
              <p className={`${textClass} mb-4`}>{t.nearText}</p>
              <ul className="flex flex-wrap gap-2 mb-6" aria-label={t.schoolsLabel}>
                {schools.map((school) => (
                  <li
                    key={school}
                    className="inline-flex items-center gap-2 bg-background border border-border rounded-full px-4 py-2 font-body font-semibold text-sm text-foreground"
                  >
                    <School className="w-4 h-4 text-primary flex-shrink-0" />
                    {school}
                  </li>
                ))}
              </ul>
              <p className="flex items-center gap-2 text-muted-foreground font-body mb-2">
                <MapPin className="w-4 h-4 text-secondary flex-shrink-0" /> 7210 N. Eldridge Pkwy, Houston, TX 77041
              </p>
              <p className="flex items-center gap-2 text-muted-foreground font-body mb-6">
                <Clock className="w-4 h-4 text-secondary flex-shrink-0" /> {t.hours}
              </p>
              <Link to={t.otherLangHref} hrefLang={t.otherLang} lang={t.otherLang} className="inline-flex items-center gap-1 text-primary font-body font-bold hover:underline">
                {t.otherLangLink}
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="faqs" className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <SectionHeader label={t.faqLabel} title={t.faqTitle} subtitle="" />
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-3">
                {t.faqs.map((faq, i) => (
                  <AccordionItem
                    key={faq.question}
                    value={`faq-${i}`}
                    className="bg-card rounded-2xl border border-border px-6 data-[state=open]:shadow-md transition-shadow"
                  >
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

export default SummerCamp;
