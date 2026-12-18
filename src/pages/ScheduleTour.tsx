import type { ElementType } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Clock, MapPin, CheckCircle, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

import classroomWideImg from "@/assets/proven-curriculum.webp";
import classroomImg from "@/assets/preschool-classroom.webp";
import differenceHero from "@/assets/difference-hero.webp";
import Seo from "@/components/Seo";
import PageFaqSection from "@/components/PageFaqSection";
import { imageSize } from "@/lib/image-sizes";
import { useI18n } from "@/lib/i18n";

const trustStyles = [
  { icon: Star },
  { icon: CheckCircle },
  { icon: Phone, href: "tel:713-466-9407" },
  { icon: MapPin },
];

// English text; the Spanish copy below keeps the same shape.
const en = {
  seoDescription: "Book a free, no-pressure tour of our Houston, TX childcare center. Visit classrooms, meet teachers and see programs Monday through Friday after 9:30 AM.",
  heroBadge: "📅 Visit Us",
  heroTitle: "Schedule a",
  heroHighlight: "Tour",
  heroSubtitle: "Come see our classrooms, meet our teachers, and experience firsthand why families across Houston love Brentwood.",
  trust: [
    { label: "TRS Highest Rank Rated", sub: "Texas's Highest Rating" },
    { label: "No Pressure Tours", sub: "We're here to answer questions" },
    { label: "713-466-9407", sub: "Call anytime Mon–Fri" },
    { label: "Convenient Location", sub: "Houston / Eldridge Pkwy" },
  ],
  formTitle: "Request a Tour",
  formText: "Fill out the form below and our team will contact you within one business day to confirm your visit. Tours are free, friendly, and absolutely no-pressure.",
  formNote: "",
  classroomAlt: "Brentwood Children's Academy classroom",
  callTitle: "Prefer to Call?",
  phoneHours: "Mon–Fri, 6:30 AM – 6:00 PM",
  expectTitle: "What to Expect on Your Tour",
  expectItems: [
    "A warm, no-pressure welcome from our management team",
    "Walk through age-appropriate classrooms and outdoor play areas",
    "Learn about our Frog Street curriculum and daily routines",
    "Discuss tuition, financial aid, and available enrollment spots",
    "Meet our teachers and see our caring team in action",
    "Ask any and all questions — we love to share our story",
    "Receive a take-home enrollment packet with full program details",
  ],
  tourHoursTitle: "Tour Hours",
  tourHours: "Monday – Friday, after 9:30 AM",
  tourHoursNote: "Tours are available by appointment. Walk-ins are welcome when our schedule allows — call ahead for the best experience.",
  classroomWideAlt: "Children working at their tables in a Brentwood classroom",
  feelTitle: "You'll Feel It the Moment You Walk In",
  feelText: "Every family who tours Brentwood Children's Academy tells us the same thing — they felt welcomed, reassured, and excited about their child's future here. Come see for yourself. We can't wait to meet your family.",
  faqLabel: "Common questions",
  faqTitle: "Tour FAQs",
  faqs: [
    { question: "Do I need an appointment to tour?", answer: "We recommend booking ahead. Tours are available Monday to Friday after 9:30 AM, and walk-ins are welcome when our schedule allows. Call 713-466-9407 to book your visit." },
    { question: "Is there a cost for the tour?", answer: "No. Tours are completely free and no-pressure. Come meet us and take your time deciding." },
    { question: "Can I bring my child on the tour?", answer: "Of course. Your child is welcome to come along and see the classrooms and playgrounds." },
    { question: "Can the tour be in Spanish?", answer: "Yes. Our director and most of our staff speak English and Spanish, so you can tour and ask all your questions in Spanish." },
    { question: "Where are you located?", answer: "We're at 7210 N. Eldridge Pkwy, Houston, TX 77041, serving families in Houston, Jersey Village, Cypress and Copperfield." },
  ],
};

const es: typeof en = {
  seoDescription: "Programe una visita gratis y sin compromiso a nuestra guardería en Houston, TX. Conozca salones y maestros de lunes a viernes después de las 9:30 a. m.",
  heroBadge: "📅 Visítenos",
  heroTitle: "Programe una",
  heroHighlight: "visita",
  heroSubtitle: "Venga a conocer nuestros salones y a nuestros maestros, y vea con sus propios ojos por qué tantas familias de Houston quieren a Brentwood.",
  trust: [
    { label: "Calificación más alta de TRS", sub: "La más alta de Texas" },
    { label: "Visitas sin compromiso", sub: "Con gusto respondemos sus preguntas" },
    { label: "713-466-9407", sub: "Llame de lunes a viernes" },
    { label: "Ubicación conveniente", sub: "Houston / Eldridge Pkwy" },
  ],
  formTitle: "Solicite una visita",
  formText: "Llene el formulario y nuestro equipo se comunicará con usted en un día hábil para confirmar su visita. Las visitas son gratis, en un ambiente amigable y sin ningún compromiso.",
  formNote: "El formulario está en inglés. Si prefiere, llámenos al 713-466-9407 y le atendemos en español.",
  classroomAlt: "Salón de Brentwood Children's Academy",
  callTitle: "¿Prefiere llamar?",
  phoneHours: "Lunes a viernes, 6:30 a. m. – 6:00 p. m.",
  expectTitle: "Qué esperar en su visita",
  expectItems: [
    "Una bienvenida cálida y sin presión de parte de nuestra dirección",
    "Un recorrido por los salones de cada edad y las áreas de juego al aire libre",
    "Información sobre nuestro currículo Frog Street y la rutina diaria",
    "Una plática sobre la colegiatura, la ayuda financiera y los lugares disponibles",
    "Conocer a nuestros maestros y ver a nuestro equipo en acción",
    "Tiempo para todas sus preguntas: nos encanta contarle quiénes somos",
    "Un paquete de inscripción para llevar a casa con todos los detalles del programa",
  ],
  tourHoursTitle: "Horario de visitas",
  tourHours: "Lunes a viernes, después de las 9:30 a. m.",
  tourHoursNote: "Las visitas son con cita. Si llega sin cita, le atendemos con gusto cuando el horario lo permita; le recomendamos llamar antes.",
  classroomWideAlt: "Niños trabajando en sus mesas en un salón de Brentwood",
  feelTitle: "Lo sentirá desde que entre por la puerta",
  feelText: "Todas las familias que visitan Brentwood Children's Academy nos dicen lo mismo: se sintieron bienvenidas, tranquilas y emocionadas por el futuro de su hijo aquí. Venga a comprobarlo. Nos encantará conocer a su familia.",
  faqLabel: "Preguntas comunes",
  faqTitle: "Preguntas frecuentes sobre las visitas",
  faqs: [
    { question: "¿Necesito cita para visitar la guardería?", answer: "Le recomendamos hacer cita. Las visitas son de lunes a viernes después de las 9:30 a. m., y si llega sin cita, con gusto le atendemos cuando el horario lo permita. Llámenos al 713-466-9407 para programar su visita." },
    { question: "¿La visita tiene algún costo?", answer: "No. La visita es totalmente gratis y sin compromiso. Venga a conocernos y tome su decisión con calma." },
    { question: "¿Puedo llevar a mi hijo a la visita?", answer: "Claro que sí. Su hijo es bienvenido a acompañarle para conocer los salones y los patios de juego." },
    { question: "¿La visita puede ser en español?", answer: "Sí. Nuestra directora y la mayoría del personal hablan español e inglés, así que puede hacer la visita y todas sus preguntas en español." },
    { question: "¿Dónde están ubicados?", answer: "Estamos en 7210 N. Eldridge Pkwy, Houston, TX 77041, y atendemos a familias de Houston, Jersey Village, Cypress y Copperfield." },
  ],
};

const ScheduleTour = () => {
  const { isEs, pagePath } = useI18n();
  const t = isEs ? es : en;
  const trustItems = t.trust.map((item, i) => ({ ...item, ...trustStyles[i] }));
  return (
    <div className="min-h-screen bg-background">
      <Seo title={"Schedule a Childcare Tour in Houston, TX | Brentwood Children's Academy"} description={t.seoDescription} path={pagePath("/schedule-tour")} />
      <Navbar />
      <main>
        <PageHero
          badge={t.heroBadge}
          title={t.heroTitle}
          highlight={t.heroHighlight}
          subtitle={t.heroSubtitle}
          image={differenceHero}
        />

        {/* Trust bar */}
        <section className="py-10 bg-green-light border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-8 text-center">
              {trustItems.map((item) => {
                const Wrapper: ElementType =item.href ? "a" : "div";
                const wrapperProps = item.href ? { href: item.href } : {};
                return (
                  <Wrapper
                    key={item.label}
                    {...wrapperProps}
                    className={`flex items-center gap-3 ${item.href ? "hover:opacity-80 transition-opacity" : ""}`}
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="font-body font-bold text-foreground text-sm">{item.label}</p>
                      <p className="font-body text-muted-foreground text-xs">{item.sub}</p>
                    </div>
                  </Wrapper>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-14 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 max-w-6xl mx-auto">
              {/* Left - Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
              >
                <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2">
                  {t.formTitle}
                </h2>
                <p className="text-muted-foreground font-body mb-8">
                  {t.formText}
                </p>
                {isEs && (
                  <p className="text-foreground font-body font-semibold -mt-4 mb-6">{t.formNote}</p>
                )}
                <iframe
                  src="https://live.childcarecrm.com/forms/tour-booking/chooser?customerId=25a21cec8b8c9cd514198dbba85508ec&formId=b42a0ab3-0e2f-443b-ba55-bed7e2c55200"
                  title="Brentwood Children's Academy Tour Booking"
                  width="100%"
                  className="h-[600px] md:h-[900px]"
                  style={{ border: "none" }}
                  scrolling="yes"
                />
              </motion.div>

              {/* Right - Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                className="space-y-6"
              >
                <div className="rounded-2xl overflow-hidden h-52">
                  <img src={classroomImg} {...imageSize(classroomImg)} alt={t.classroomAlt} className="w-full h-full object-cover" />
                </div>

                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h3 className="font-display font-bold text-xl text-foreground mb-3">{t.callTitle}</h3>
                  <a href="tel:713-466-9407" className="flex items-center gap-3 text-foreground font-body text-lg hover:text-primary transition-colors">
                    <div className="w-12 h-12 rounded-full bg-secondary/10 text-secondary flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="font-bold block">713-466-9407</span>
                      <span className="text-muted-foreground text-sm">{t.phoneHours}</span>
                    </div>
                  </a>
                  <div className="mt-3 border-t border-border pt-3">
                    <a href="mailto:info@brentwoodchildrensacademy.com" className="flex items-center gap-3 text-foreground font-body hover:text-primary transition-colors">
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-semibold">info@brentwoodchildrensacademy.com</span>
                    </a>
                  </div>
                </div>

                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h3 className="font-display font-bold text-xl text-foreground mb-4">{t.expectTitle}</h3>
                  <div className="space-y-3">
                    {t.expectItems.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-foreground font-body text-sm">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h3 className="font-display font-bold text-xl text-foreground mb-4">{t.tourHoursTitle}</h3>
                  <div className="flex items-center gap-3 text-muted-foreground font-body mb-2">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{t.tourHours}</span>
                  </div>
                  <p className="text-muted-foreground font-body text-sm">
                    {t.tourHoursNote}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <PageFaqSection id="tour-faq" label={t.faqLabel} title={t.faqTitle} faqs={t.faqs} className="bg-background" />

        <section className="py-16 bg-green-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <img src={classroomWideImg} {...imageSize(classroomWideImg)} alt={t.classroomWideAlt} className="w-full h-64 md:h-80 object-cover object-bottom rounded-2xl mb-10" />
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">
                {t.feelTitle}
              </h2>
              <p className="text-muted-foreground font-body text-lg leading-relaxed max-w-2xl mx-auto">
                {t.feelText}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ScheduleTour;
