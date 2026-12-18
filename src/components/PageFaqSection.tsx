import SectionHeader from "@/components/SectionHeader";
import JsonLd from "@/components/JsonLd";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export interface PageFaq {
  question: string;
  answer: string;
}

interface PageFaqSectionProps {
  id: string;
  label: string;
  title: string;
  faqs: PageFaq[];
  className?: string;
}

/** A page's question section plus its FAQPage code (answers stay in the prerendered HTML). */
const PageFaqSection = ({ id, label, title, faqs, className = "bg-green-light" }: PageFaqSectionProps) => (
  <section className={`py-16 md:py-20 ${className}`}>
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      }}
    />
    <div className="container mx-auto px-4">
      <SectionHeader label={label} title={title} subtitle="" />
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={faq.question} value={`${id}-${i}`} className="bg-card rounded-2xl border border-border px-6 data-[state=open]:shadow-md transition-shadow">
              <AccordionTrigger className="font-body font-bold text-foreground text-left hover:no-underline">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-body leading-relaxed">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);

export default PageFaqSection;
