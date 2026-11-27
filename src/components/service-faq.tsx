import { HelpCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { jsonLdHtml } from '@/lib/schema';

/**
 * Una pregunta visible. La misma constante alimenta el acordeón y el JSON-LD:
 * así no puede publicarse en datos estructurados una respuesta que el visitante
 * no vea, ni al revés.
 */
export type ServiceFaqItem = {
  question: string;
  answer: string;
};

type ServiceFaqProps = {
  /** Sufijo de los ids del HTML; mantiene los `faq-ld-*` ya existentes. */
  id: string;
  title: string;
  description: string;
  faqs: ServiceFaqItem[];
};

/**
 * Sección de preguntas frecuentes de una página de servicio. Reutiliza el
 * acordeón del sitio (que ya usa forceMount y deja las respuestas en el HTML
 * aunque estén cerradas) y el mismo tratamiento visual de /soluciones.
 */
export function ServiceFaq({ id, title, description, faqs }: ServiceFaqProps) {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-20 md:py-28 bg-muted/30" aria-labelledby={`faq-${id}-heading`}>
      <div className="container mx-auto max-w-[800px] px-6">
        <div className="text-center mb-12">
          <HelpCircle className="h-12 w-12 text-accent mx-auto mb-4" />
          <h2 id={`faq-${id}-heading`} className="text-3xl md:text-4xl font-bold text-primary">
            {title}
          </h2>
          <p className="mt-4 text-muted-foreground">{description}</p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem value={`faq-${index}`} key={faq.question}>
              <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <script
        id={`faq-ld-${id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd) }}
      />
    </section>
  );
}
