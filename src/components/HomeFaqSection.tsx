import { Link } from "react-router-dom";
import SectionHeader from "@/components/SectionHeader";
import JsonLd from "@/components/JsonLd";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useI18n } from "@/lib/i18n";

type HomeFaq = {
  question: string;
  /** Plain-text answer, used for both display and FAQPage schema */
  answer: string;
  /** Optional link rendered after the answer (not included in schema) */
  extraLink?: { href: string; label: string };
};

// English text; the Spanish copy below keeps the same shape.
const en = {
  label: "Common questions",
  title: "Frequently Asked Questions",
  faqs: [
    {
      question: "Is there a daycare near me in Northwest Houston?",
      answer:
        "Yes. We're at 7210 N. Eldridge Pkwy, Houston, TX 77041, serving families in Houston, Jersey Village, Cypress and Copperfield.",
    },
    {
      question: "What ages do you accept?",
      answer: "We care for children from 6 weeks to 12 years old.",
    },
    {
      question: "Do you accept Workforce Solutions?",
      answer: "Yes, we're a proud Workforce Solutions childcare provider.",
      extraLink: { href: "/affordable-daycare-workforce-solutions/", label: "Learn more about Workforce Solutions" },
    },
    {
      question: "What are your hours?",
      answer: "Monday–Friday, 6:30 AM – 6:00 PM.",
    },
  ] as HomeFaq[],
};

// The first four mirror the English; the last three are Spanish-only questions
// built from facts already on the English site (bilingual staff, free meals, tours).
const es: typeof en = {
  label: "Preguntas comunes",
  title: "Preguntas frecuentes",
  faqs: [
    {
      question: "¿Hay una guardería cerca de mí en el noroeste de Houston?",
      answer:
        "Sí. Estamos en 7210 N. Eldridge Pkwy, Houston, TX 77041, y atendemos a familias de Houston, Jersey Village, Cypress y Copperfield.",
    },
    {
      question: "¿Qué edades aceptan?",
      answer: "Cuidamos a niños de 6 semanas a 12 años.",
    },
    {
      question: "¿Aceptan Workforce Solutions?",
      answer: "Sí, con orgullo somos proveedores de cuidado infantil de Workforce Solutions.",
      extraLink: { href: "/affordable-daycare-workforce-solutions/", label: "Más información sobre Workforce Solutions" },
    },
    {
      question: "¿Cuál es su horario?",
      answer: "De lunes a viernes, de 6:30 a. m. a 6:00 p. m.",
    },
    {
      question: "¿Hablan español en la guardería?",
      answer:
        "Sí. Nuestra directora y la mayoría de nuestro personal hablan español e inglés, así que puede llamarnos, visitarnos y hacer todas sus preguntas en español.",
    },
    {
      question: "¿Las comidas están incluidas?",
      answer:
        "Sí. El desayuno, el almuerzo y las meriendas son gratis todos los días. Si prefiere, también puede mandar la comida de su hijo desde casa.",
    },
    {
      question: "¿Puedo visitar la guardería antes de inscribir a mi hijo?",
      answer:
        "¡Claro que sí! Las visitas son gratis y sin compromiso, de lunes a viernes después de las 9:30 a. m., con cita.",
    },
  ],
};

const HomeFaqSection = () => {
  const { isEs, lp } = useI18n();
  const t = isEs ? es : en;
  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(isEs ? { inLanguage: "es" } : {}),
    mainEntity: t.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section id="faqs" className="py-20 md:py-28 bg-green-light">
      <JsonLd data={homeFaqSchema} />
      <div className="container mx-auto px-4">
        <SectionHeader label={t.label} title={t.title} />
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {t.faqs.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${i}`}
                className="bg-card rounded-2xl border border-border px-6 data-[state=open]:shadow-md transition-shadow"
              >
                <AccordionTrigger className="font-body font-bold text-foreground text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-body leading-relaxed">
                  {faq.answer}
                  {faq.extraLink && (
                    <>
                      {" "}
                      <Link to={lp(faq.extraLink.href)} className="text-primary font-bold hover:underline">
                        {faq.extraLink.label}
                      </Link>
                    </>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default HomeFaqSection;
