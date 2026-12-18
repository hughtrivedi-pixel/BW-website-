import { motion } from "framer-motion";
import { DollarSign, FileText, Gift, Users, CheckCircle, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABlock from "@/components/CTABlock";
import SectionHeader from "@/components/SectionHeader";
import familiesImg from "@/assets/proven-curriculum.webp";
import differenceHero from "@/assets/difference-hero.webp";
import Seo from "@/components/Seo";
import JsonLd from "@/components/JsonLd";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { imageSize } from "@/lib/image-sizes";
import { useI18n } from "@/lib/i18n";

const cardStyles = [
  { icon: DollarSign, color: "bg-primary/10 text-primary" },
  { icon: FileText, color: "bg-secondary/10 text-secondary" },
  { icon: Users, color: "bg-accent/20 text-accent-foreground" },
  { icon: Gift, color: "bg-coral/10 text-coral" },
];

// English text; the Spanish copy below keeps the same shape.
const en = {
  seoDescription: "Clear childcare tuition rates for our Houston, TX academy, plus information on financial aid, subsidy assistance and what every weekly rate includes.",
  heroBadge: "💰 Tuition & Financial Aid",
  heroTitle: "Affordable Quality",
  heroHighlight: "Care",
  heroSubtitle: "We believe every family deserves access to exceptional childcare. Explore our flexible, transparent options — and let us help you find the best fit.",
  introLabel: "Investment in their future",
  introTitle: "Making Quality Care Accessible",
  introP1: "Quality early childhood education is one of the most valuable investments you can make in your child's future. At Brentwood Children's Academy, we've made it our mission to ensure financial barriers don't prevent any family from accessing exceptional care.",
  introP2: "From competitive transparent pricing to government subsidy programs, sibling discounts, and seasonal promotions — we offer multiple pathways to make Brentwood work for your family's budget. Our team is always happy to have a personal conversation about your situation.",
  callButton: "Call for Pricing",
  tourButton: "Schedule a Tour",
  introImageAlt: "Families at Brentwood Children's Academy",
  cardsLabel: "Financial options",
  cardsTitle: "Tuition Options & Financial Aid",
  cardsSubtitle: "We're committed to transparency. Here's everything you need to know about tuition and financial support at Brentwood.",
  tuitionCards: [
    {
      title: "Competitive, Transparent Rates",
      description: "We offer clear, straightforward pricing with absolutely no hidden fees. Our rates are designed to reflect the exceptional quality of care and education your child receives — while remaining accessible to the families we serve.",
      details: [
        "Age-appropriate pricing tiers for each program",
        "Weekly and monthly payment options available",
        "No registration fees, no hidden charges",
        "Transparent billing statements every billing cycle",
        "Competitive pricing compared to other TRS Highest Rank centers",
      ],
    },
    {
      title: "Subsidy Assistance",
      description: "We proudly accept CCMS (Child Care Management Services) and Workforce Solutions subsidies — and our team actively helps guide families through the application process from start to finish.",
      details: [
        "CCMS and Workforce Solutions child care scholarships accepted",
        "Our team guides you through the application process",
        "We work directly with subsidy programs on your behalf",
        "Bilingual support available for Spanish-speaking families",
      ],
    },
    {
      title: "Sibling Discounts",
      description: "Families with multiple children enrolled receive meaningful sibling discounts — because we believe quality early education should be accessible for every child in your family.",
      details: [
        "Generous discounts for second and additional enrolled children",
        "Discounts apply across all age programs",
        "Can be combined with subsidy programs",
        "Contact us directly for customized family rate details",
        "We work with families to find the most affordable option",
      ],
    },
    {
      title: "Current Promotions",
      description: "Take advantage of our latest enrollment offers. We regularly offer seasonal and referral incentives to make quality childcare even more accessible.",
      details: [
        "Current enrollment specials available — ask us for details",
        "Seasonal promotional rates for new family enrollments",
        "Referral bonus program for currently enrolled families",
        "Ask about limited-time summer camp enrollment discounts",
        "Follow us for updates on the latest offers and promotions",
      ],
    },
  ],
  subsidyLabel: "Government assistance",
  subsidyTitle: "Do You Qualify for a Subsidy?",
  subsidySubtitle: "Many families are eligible for childcare subsidies and don't know it. Our team can help you find out.",
  ccmsTitle: "CCMS — Child Care Management Services",
  ccmsText: "CCMS is a Texas-funded program that helps eligible low-to-moderate income families pay for childcare while parents work, attend school, or participate in job training. Brentwood Children's Academy is a proud CCMS-approved provider.",
  ccmsItems: ["Income-based eligibility", "Covers full or partial tuition", "Renewable with continued eligibility", "Our team assists with the application"],
  wsTitle: "Workforce Solutions",
  wsText: "Workforce Solutions provides childcare financial assistance for families who need support while working toward employment or education goals. We welcome Workforce Solutions recipients and will work directly with the program on your behalf.",
  wsItems: ["Available for working and job-seeking parents", "Supports parents in training or education", "We coordinate directly with your caseworker", "Bilingual support available"],
  wsLink: "Workforce Solutions families: see how we help →",
  faqLabel: "Common questions",
  faqTitle: "Tuition FAQs",
  faqs: [
    { question: "Do you offer sibling discounts?", answer: "Yes. Families with more than one child enrolled receive sibling discounts. Contact us for your family's rate." },
    { question: "Do you accept Workforce Solutions?", answer: "Yes. We're a proud Workforce Solutions childcare provider, and our team will help guide you through enrollment." },
  ],
  ctaTitle: "Questions About Tuition?",
  ctaSubtitle: "Our friendly team is ready to help you explore every option. Call or email us today for a personal conversation about pricing.",
};

const es: typeof en = {
  seoDescription: "Precios claros de colegiatura en nuestra guardería de Houston, TX, información sobre ayuda financiera y subsidios, y lo que incluye cada tarifa semanal.",
  heroBadge: "💰 Costos y ayuda",
  heroTitle: "Cuidado de calidad",
  heroHighlight: "a su alcance",
  heroSubtitle: "Creemos que toda familia merece un cuidado infantil excelente. Conozca nuestras opciones flexibles y claras, y déjenos ayudarle a encontrar la que mejor le convenga.",
  introLabel: "Una inversión en su futuro",
  introTitle: "Cuidado de calidad al alcance de su familia",
  introP1: "Una buena educación en los primeros años es una de las mejores inversiones que puede hacer en el futuro de su hijo. En Brentwood Children's Academy, nuestra misión es que el dinero no le impida a ninguna familia recibir un cuidado excelente.",
  introP2: "Precios competitivos y claros, programas de ayuda del gobierno, descuentos para hermanos y promociones de temporada: tenemos varias formas de hacer que Brentwood se ajuste al presupuesto de su familia. Con gusto platicamos con usted sobre su situación.",
  callButton: "Llame para conocer precios",
  tourButton: "Programe una visita",
  introImageAlt: "Familias en Brentwood Children's Academy",
  cardsLabel: "Opciones de pago",
  cardsTitle: "Colegiatura y ayuda financiera",
  cardsSubtitle: "Creemos en la transparencia. Aquí tiene todo lo que necesita saber sobre la colegiatura y la ayuda financiera en Brentwood.",
  tuitionCards: [
    {
      title: "Precios competitivos y claros",
      description: "Nuestros precios son claros y sencillos, sin ningún cargo oculto. Reflejan la excelente calidad del cuidado y la educación que recibe su hijo, y al mismo tiempo están al alcance de las familias a las que servimos.",
      details: [
        "Precios según la edad para cada programa",
        "Opciones de pago semanal y mensual",
        "Sin cuota de inscripción ni cargos ocultos",
        "Estados de cuenta claros en cada periodo de pago",
        "Precios competitivos frente a otros centros con la calificación más alta de TRS",
      ],
    },
    {
      title: "Ayuda para el cuidado infantil",
      description: "Aceptamos con orgullo los subsidios de CCMS (Child Care Management Services) y Workforce Solutions, y nuestro equipo le acompaña en todo el proceso de solicitud, de principio a fin.",
      details: [
        "Aceptamos las becas de cuidado infantil de CCMS y Workforce Solutions",
        "Nuestro equipo le guía en el proceso de solicitud",
        "Nos comunicamos directamente con los programas de subsidio en su nombre",
        "Le atendemos en español",
      ],
    },
    {
      title: "Descuentos para hermanos",
      description: "Las familias con más de un hijo inscrito reciben un buen descuento para hermanos, porque creemos que una buena educación temprana debe estar al alcance de todos sus hijos.",
      details: [
        "Descuentos generosos para el segundo hijo inscrito y los demás",
        "Los descuentos son válidos en todos los programas",
        "Se pueden combinar con los programas de subsidio",
        "Contáctenos para conocer la tarifa para su familia",
        "Trabajamos con cada familia para encontrar la opción más económica",
      ],
    },
    {
      title: "Promociones actuales",
      description: "Aproveche nuestras ofertas de inscripción más recientes. Con frecuencia tenemos promociones de temporada y recompensas por recomendar a otras familias, para que el cuidado infantil de calidad esté aún más a su alcance.",
      details: [
        "Ofertas de inscripción vigentes: pregúntenos los detalles",
        "Precios promocionales de temporada para familias nuevas",
        "Recompensas para las familias inscritas que nos recomienden",
        "Pregunte por los descuentos por tiempo limitado para el campamento de verano",
        "Síganos para enterarse de las ofertas y promociones más recientes",
      ],
    },
  ],
  subsidyLabel: "Ayuda del gobierno",
  subsidyTitle: "¿Califica para un subsidio?",
  subsidySubtitle: "Muchas familias califican para un subsidio de cuidado infantil y no lo saben. Nuestro equipo puede ayudarle a averiguarlo.",
  ccmsTitle: "CCMS — Child Care Management Services",
  ccmsText: "CCMS es un programa financiado por el estado de Texas que ayuda a pagar el cuidado infantil a familias de ingresos bajos y moderados que califican, mientras los padres trabajan, estudian o reciben capacitación laboral. Brentwood Children's Academy es un proveedor aprobado por CCMS.",
  ccmsItems: ["Requisitos según los ingresos", "Cubre toda o parte de la colegiatura", "Se puede renovar si sigue calificando", "Nuestro equipo le ayuda con la solicitud"],
  wsTitle: "Workforce Solutions",
  wsText: "Workforce Solutions ofrece ayuda financiera para el cuidado infantil a familias que necesitan apoyo mientras trabajan, buscan empleo o estudian. Recibimos con gusto a las familias de Workforce Solutions y nos comunicamos directamente con el programa en su nombre.",
  wsItems: ["Para padres que trabajan o buscan empleo", "Apoyo para padres que estudian o reciben capacitación", "Coordinamos directamente con la persona que lleva su caso", "Le atendemos en español"],
  wsLink: "Familias de Workforce Solutions: vea cómo les ayudamos →",
  faqLabel: "Preguntas comunes",
  faqTitle: "Preguntas frecuentes sobre la colegiatura",
  faqs: [
    { question: "¿Ofrecen descuento para hermanos?", answer: "Sí. Las familias con más de un hijo inscrito reciben descuento para hermanos. Contáctenos para conocer la tarifa para su familia." },
    { question: "¿Aceptan Workforce Solutions?", answer: "Sí. Aceptamos con orgullo la ayuda de Workforce Solutions, y nuestro equipo le acompaña en todo el proceso de inscripción." },
  ],
  ctaTitle: "¿Tiene preguntas sobre la colegiatura?",
  ctaSubtitle: "Con gusto le ayudamos a ver todas sus opciones. Llámenos o escríbanos hoy y platicamos sobre los precios.",
};

const Tuition = () => {
  const { isEs, lp, pagePath } = useI18n();
  const t = isEs ? es : en;
  const tuitionFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(isEs ? { inLanguage: "es" } : {}),
    mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  const tuitionCards = t.tuitionCards.map((card, i) => ({ ...card, ...cardStyles[i] }));
  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={tuitionFaqSchema} />
      <Seo title={"Childcare Tuition & Financial Aid in Houston, TX | Brentwood Children's Academy"} description={t.seoDescription} path={pagePath("/tuition")} />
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
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <SectionHeader
                    label={t.introLabel}
                    title={t.introTitle}
                    subtitle=""
                  />
                  <p className="text-muted-foreground font-body text-lg leading-relaxed -mt-10 mb-5">
                    {t.introP1}
                  </p>
                  <p className="text-muted-foreground font-body leading-relaxed mb-6">
                    {t.introP2}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="tel:713-466-9407"
                      className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold font-body text-sm hover:opacity-90 transition-all shadow-md"
                    >
                      <Phone className="w-4 h-4" /> {t.callButton}
                    </a>
                    <Link
                      to={lp("/schedule-tour/")}
                      className="flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-full font-bold font-body text-sm hover:opacity-90 transition-all shadow-md"
                    >
                      {t.tourButton}
                    </Link>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="rounded-2xl overflow-hidden h-72 md:h-80"
                >
                  <img src={familiesImg} {...imageSize(familiesImg)} alt={t.introImageAlt} className="w-full h-full object-cover" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Cards */}
        <section className="py-16 md:py-20 bg-green-light">
          <div className="container mx-auto px-4">
            <SectionHeader
              label={t.cardsLabel}
              title={t.cardsTitle}
              subtitle={t.cardsSubtitle}
            />
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {tuitionCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow"
                >
                  <div className={`w-14 h-14 rounded-xl ${card.color} flex items-center justify-center mb-5`}>
                    <card.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground mb-2">{card.title}</h3>
                  <p className="text-muted-foreground font-body leading-relaxed mb-5">{card.description}</p>
                  <ul className="space-y-2.5">
                    {card.details.map((detail, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-foreground font-body text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CCMS detail */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <SectionHeader
                label={t.subsidyLabel}
                title={t.subsidyTitle}
                subtitle={t.subsidySubtitle}
              />
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-card rounded-2xl p-8 border border-border"
                >
                  <h3 className="font-display font-bold text-xl text-foreground mb-3">{t.ccmsTitle}</h3>
                  <p className="text-muted-foreground font-body leading-relaxed mb-5">
                    {t.ccmsText}
                  </p>
                  <ul className="space-y-2">
                    {t.ccmsItems.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-foreground font-body text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />{item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="bg-card rounded-2xl p-8 border border-border"
                >
                  <h3 className="font-display font-bold text-xl text-foreground mb-3">{t.wsTitle}</h3>
                  <p className="text-muted-foreground font-body leading-relaxed mb-5">
                    {t.wsText}
                  </p>
                  <ul className="space-y-2">
                    {t.wsItems.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-foreground font-body text-sm">
                        <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" />{item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
              <div className="text-center mt-10">
                <Link
                  to={lp("/affordable-daycare-workforce-solutions/")}
                  className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-full font-bold font-body text-sm hover:opacity-90 transition-all shadow-md"
                >
                  {t.wsLink}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Tuition FAQ */}
        <section className="py-16 md:py-20 bg-green-light">
          <div className="container mx-auto px-4">
            <SectionHeader label={t.faqLabel} title={t.faqTitle} subtitle="" />
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-3">
                {t.faqs.map((faq, i) => (
                  <AccordionItem key={faq.question} value={`tuition-faq-${i}`} className="bg-card rounded-2xl border border-border px-6 data-[state=open]:shadow-md transition-shadow">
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

export default Tuition;
