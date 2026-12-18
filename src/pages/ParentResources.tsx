import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MessageSquare, FileText, HelpCircle, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABlock from "@/components/CTABlock";
import SectionHeader from "@/components/SectionHeader";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import heroImg from "@/assets/difference-hero.webp";
import Seo from "@/components/Seo";
import JsonLd from "@/components/JsonLd";
import { useI18n } from "@/lib/i18n";

const resourceStyles = [
  { icon: MessageSquare, color: "bg-primary/10 text-primary", link: "/testimonials/" },
  { icon: FileText, color: "bg-accent/20 text-accent-foreground", link: "/contact/" },
  { icon: HelpCircle, color: "bg-coral/10 text-coral", link: "/parent-resources/#faqs" },
];

type Faq = { question: string; answer: string };

// English text; the Spanish copy below keeps the same shape.
const en = {
  seoDescription: "Helpful resources for Houston families: daily schedules, what to bring, enrollment steps, parent communication tools and answers to childcare questions.",
  heroBadge: "📚 Resources",
  heroTitle: "Parent",
  heroHighlight: "Resources",
  heroSubtitle: "Helpful information, real testimonials, galleries, and answers to every question — everything you need as a Brentwood family.",
  resourcesLabel: "For families",
  resourcesTitle: "Helpful Resources",
  resourcesSubtitle: "Quick access to the information and resources you need most as a Brentwood family.",
  resources: [
    { title: "Parent Testimonials", description: "Real stories from families who trust Brentwood Children's Academy with their little ones." },
    { title: "Enrollment Information", description: "Everything you need to know about enrolling your child, from documents to start dates." },
    { title: "FAQs", description: "Quick answers to the questions we hear most from parents every day." },
  ],
  enrollLabel: "Getting started",
  enrollTitle: "Enrollment Information",
  enrollSubtitle: "Enrolling at Brentwood is simple. Here's what to expect and what you'll need.",
  steps: [
    { title: "Step 1: Schedule a Tour", desc: "Visit our academy, meet our team, see the classrooms, and ask any questions you have. Tours are free and no-pressure." },
    { title: "Step 2: Complete Enrollment Forms", desc: "We'll provide all required paperwork including health records, emergency contacts, authorization forms, and program agreements." },
    { title: "Step 3: Discuss Tuition & Aid", desc: "Our team will walk you through pricing, subsidy options (CCMS, Workforce Solutions), and sibling discounts during your tour." },
    { title: "Step 4: Welcome to Brentwood!", desc: "Once enrolled, we'll share your child's start date, daily schedule, what to bring, and introduce you to their teacher." },
  ],
  faqLabel: "Common questions",
  faqTitle: "Frequently Asked Questions",
  faqSubtitle: "Honest, detailed answers to the questions parents ask us most.",
  faqs: [
    { question: "What are your hours of operation?", answer: "Our Houston location is open Monday through Friday, 6:30 AM to 6:00 PM. We are closed on weekends and major holidays." },
    { question: "What ages do you accept?", answer: "We accept children from 6 weeks through 12 years of age. Programs include Infant & Toddler, Preschool, Pre-Kindergarten, School Age / Varsity Club, and Summer Camp." },
    { question: "Which schools do you pick up from?", answer: "Our School Age / Varsity Club picks up from Hairgrove, Lee, Owens, Copeland, Metcalf and Horne Elementary (Cy-Fair ISD) and Harmony School of Achievement on Keith Harrow. Don't see your school? Call us at 713-466-9407." },
    { question: "Do you accept subsidies?", answer: "Yes! We accept CCMS (Child Care Management Services) and Workforce Solutions subsidies. Our team actively helps guide families through the application process." },
    { question: "What curriculum do you use?", answer: "We use the Frog Street research-based curriculum, which is aligned with Texas state standards and the Texas Rising Star framework. It covers literacy, math, science, social studies, and social-emotional development." },
    { question: "What is your TRS rating?", answer: "Brentwood Children's Academy holds a Texas Rising Star 4-Star rating — the highest achievable — and is a member of the Center of Excellence (CoE), reflecting our sustained commitment to quality." },
    { question: "What is your teacher-to-child ratio?", answer: "We maintain ratios that meet or exceed Texas state requirements for every age group. Our small class sizes ensure every child receives personalized attention, care, and learning support." },
    { question: "Is there a waiting list?", answer: "Availability varies by age group. We recommend scheduling a tour and asking about current openings as early as possible. Early registration is especially encouraged for summer camp." },
    { question: "What should my child bring on the first day?", answer: "We provide a detailed checklist during enrollment. Typically you'll need a change of clothes, diapers/pull-ups if applicable, a comfort item, and completed enrollment forms. We'll walk you through everything." },
    { question: "Do you provide meals and snacks?", answer: "Yes! Breakfast, lunch and snacks are provided free every day. Parents are also welcome to send any food they like, and we accommodate allergies and dietary restrictions with advance notice." },
    { question: "Do you offer bilingual care?", answer: "Yes — Se Habla Español. We have bilingual staff to ensure Spanish-speaking families feel fully welcomed, informed, and at home." },
    { question: "How do you handle emergencies?", answer: "All staff are CPR and First Aid certified. We have comprehensive emergency action plans, conduct regular drills, and maintain immediate communication with parents during any incident." },
    { question: "Are you a Christian daycare?", answer: "We're a Christian-values daycare. We teach kindness, gratitude and respect, and children say a short prayer before meals. Children of all faiths and backgrounds are welcome. Ask us on your tour about what that looks like day to day." },
    { question: "Can I tour before enrolling?", answer: "Absolutely — and we strongly encourage it! Tours are free, no-pressure, and available Monday through Friday, after 9:30 AM by appointment. Walk-ins are welcome when scheduling allows." },
  ] as Faq[],
  ctaTitle: "Ready to Get Started?",
  ctaSubtitle: "Schedule a tour, call us, or send a message — we're here to make this easy for your family.",
};

const es: typeof en = {
  seoDescription: "Recursos para familias de Houston: pasos de inscripción, qué traer, horario, ayuda de Workforce Solutions y respuestas a sus preguntas sobre la guardería.",
  heroBadge: "📚 Recursos",
  heroTitle: "Recursos",
  heroHighlight: "para padres",
  heroSubtitle: "Información útil, opiniones reales de padres, galerías de fotos y respuestas a todas sus preguntas: todo lo que necesita como familia Brentwood.",
  resourcesLabel: "Para las familias",
  resourcesTitle: "Recursos útiles",
  resourcesSubtitle: "Encuentre rápido la información que más necesita como familia Brentwood.",
  resources: [
    { title: "Opiniones de padres", description: "Historias reales de familias que confían el cuidado de sus pequeños a Brentwood Children's Academy." },
    { title: "Información de inscripción", description: "Todo lo que necesita saber para inscribir a su hijo, desde los documentos hasta la fecha de inicio." },
    { title: "Preguntas frecuentes", description: "Respuestas rápidas a las preguntas que más nos hacen los padres." },
  ],
  enrollLabel: "Para empezar",
  enrollTitle: "Información de inscripción",
  enrollSubtitle: "Inscribir a su hijo en Brentwood es fácil. Esto es lo que puede esperar y lo que va a necesitar.",
  steps: [
    { title: "Paso 1: Programe una visita", desc: "Conozca la guardería y a nuestro equipo, vea los salones y haga todas las preguntas que tenga. Las visitas son gratis y sin compromiso." },
    { title: "Paso 2: Llene los formularios de inscripción", desc: "Le damos todos los documentos necesarios, como el registro de salud, los contactos de emergencia, las autorizaciones y los acuerdos del programa." },
    { title: "Paso 3: Hablemos de costos y ayuda", desc: "Durante su visita, nuestro equipo le explica los precios, las opciones de subsidio (CCMS, Workforce Solutions) y el descuento para hermanos." },
    { title: "Paso 4: ¡Bienvenidos a Brentwood!", desc: "Cuando su hijo quede inscrito, le damos su fecha de inicio, el horario del día y la lista de qué traer, y le presentamos a sus maestros." },
  ],
  faqLabel: "Preguntas comunes",
  faqTitle: "Preguntas frecuentes",
  faqSubtitle: "Respuestas sinceras y completas a las preguntas que más nos hacen los padres.",
  faqs: [
    { question: "¿Cuál es su horario?", answer: "Nuestra guardería de Houston abre de lunes a viernes, de 6:30 a. m. a 6:00 p. m. Cerramos los fines de semana y los días festivos principales." },
    { question: "¿Qué edades aceptan?", answer: "Aceptamos niños de 6 semanas a 12 años. Los programas son: Bebés y niños pequeños, Preescolar, Pre-kínder, Edad escolar / Varsity Club y Campamento de verano." },
    { question: "¿De qué escuelas recogen a los niños?", answer: "Nuestro programa Edad escolar / Varsity Club recoge a los niños de las primarias Hairgrove, Lee, Owens, Copeland, Metcalf y Horne (Cy-Fair ISD) y de Harmony School of Achievement en Keith Harrow. ¿No ve su escuela? Llámenos al 713-466-9407." },
    { question: "¿Aceptan subsidios?", answer: "¡Sí! Aceptamos los subsidios de CCMS (Child Care Management Services) y Workforce Solutions. Nuestro equipo le orienta durante todo el proceso de solicitud." },
    { question: "¿Qué currículo usan?", answer: "Usamos el currículo Frog Street, basado en investigación y alineado con los estándares del estado de Texas y con Texas Rising Star. Abarca lectoescritura, matemáticas, ciencias, estudios sociales y desarrollo socioemocional." },
    { question: "¿Qué calificación de TRS tienen?", answer: "Brentwood Children's Academy tiene la calificación de 4 estrellas de Texas Rising Star, la más alta posible, y es miembro de Center of Excellence (CoE), como muestra de nuestro compromiso constante con la calidad." },
    { question: "¿Cuántos niños hay por maestro?", answer: "Mantenemos una proporción de maestros por niño igual o mejor que la que exige el estado de Texas para cada edad. Nuestros grupos pequeños permiten que cada niño reciba atención, cuidado y apoyo personal." },
    { question: "¿Tienen lista de espera?", answer: "La disponibilidad depende del grupo de edad. Le recomendamos programar una visita y preguntar por los cupos disponibles lo antes posible. Para el campamento de verano conviene inscribirse con tiempo." },
    { question: "¿Qué debe traer mi hijo el primer día?", answer: "Al inscribirse le damos una lista completa. Por lo general necesitará una muda de ropa, pañales o calzoncitos de entrenamiento, si los usa, un objeto que le dé seguridad y los formularios de inscripción llenos. Le explicamos todo paso a paso." },
    { question: "¿Dan comidas y meriendas?", answer: "¡Sí! El desayuno, el almuerzo y las meriendas son gratis todos los días. También puede mandar la comida que usted prefiera, y con aviso previo atendemos alergias y dietas especiales." },
    { question: "¿Tienen personal que hable español?", answer: "Sí, hablamos español. Tenemos personal bilingüe para que las familias hispanohablantes se sientan bienvenidas, informadas y como en casa." },
    { question: "¿Qué hacen en caso de emergencia?", answer: "Todo el personal está certificado en RCP y primeros auxilios. Tenemos planes de emergencia completos, hacemos simulacros con regularidad y avisamos a los padres de inmediato si ocurre cualquier incidente." },
    { question: "¿Es una guardería cristiana?", answer: "Somos una guardería con valores cristianos. Enseñamos amabilidad, gratitud y respeto, y los niños dicen una oración breve antes de comer. Recibimos con gusto a niños de todas las religiones y orígenes. En su visita puede preguntarnos cómo se vive esto en el día a día." },
    { question: "¿Puedo visitar la guardería antes de inscribir a mi hijo?", answer: "¡Claro que sí, y se lo recomendamos! Las visitas son gratis, sin compromiso, de lunes a viernes después de las 9:30 a. m. con cita. Si llega sin cita, le atendemos con gusto cuando el horario lo permita." },
    // Spanish-only questions (facts already on the site)
    { question: "¿Hay una guardería cerca de mí donde hablen español?", answer: "Si vive en el noroeste de Houston, estamos en 7210 N. Eldridge Pkwy, Houston, TX 77041. Nuestro personal habla español, así que puede hacer todas sus preguntas, visitarnos e inscribir a su hijo en su idioma. Llámenos al 713-466-9407." },
    { question: "¿CCMS y Workforce Solutions son lo mismo?", answer: "No, son dos programas distintos, y en Brentwood aceptamos los dos. Si no sabe cuál le corresponde, llámenos al 713-466-9407 y con gusto le orientamos." },
    { question: "¿Cuánto cuesta la guardería?", answer: "El precio depende de la edad de su hijo y del programa. Para darle el precio exacto, llámenos al 713-466-9407. No cobramos cuota de inscripción, no hay cargos ocultos y ofrecemos descuento para hermanos." },
  ],
  ctaTitle: "¿Quiere dar el primer paso?",
  ctaSubtitle: "Programe una visita, llámenos o envíenos un mensaje. Estamos aquí para hacerle todo más fácil a su familia.",
};

const ParentResources = () => {
  const { isEs, lp, pagePath } = useI18n();
  const t = isEs ? es : en;
  const resources = t.resources.map((r, i) => ({ ...r, ...resourceStyles[i] }));
  return (
    <div className="min-h-screen bg-background">
      <Seo title={"Parent Resources in Houston, TX | Brentwood Children's Academy"} description={t.seoDescription} path={pagePath("/parent-resources")} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          ...(isEs ? { inLanguage: "es" } : {}),
          mainEntity: t.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
      <Navbar />
      <main>
        <PageHero badge={t.heroBadge} title={t.heroTitle} highlight={t.heroHighlight} subtitle={t.heroSubtitle} image={heroImg} />

        {/* Resource Cards */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <SectionHeader label={t.resourcesLabel} title={t.resourcesTitle} subtitle={t.resourcesSubtitle} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {resources.map((resource, i) => (
                <motion.div key={resource.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <Link to={lp(resource.link)} className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow text-center block group">
                    <div className={`w-14 h-14 rounded-xl ${resource.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      <resource.icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-foreground mb-2">{resource.title}</h3>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed">{resource.description}</p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Enrollment Info */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <SectionHeader label={t.enrollLabel} title={t.enrollTitle} subtitle={t.enrollSubtitle} />
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {t.steps.map((step, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="bg-card rounded-2xl p-6 border border-border flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold font-body">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-foreground mb-1">{step.title}</h3>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="faqs" className="py-20 md:py-28 bg-green-light">
          <div className="container mx-auto px-4">
            <SectionHeader label={t.faqLabel} title={t.faqTitle} subtitle={t.faqSubtitle} />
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

        <CTABlock title={t.ctaTitle} subtitle={t.ctaSubtitle} />
      </main>
      <Footer />
    </div>
  );
};

export default ParentResources;
