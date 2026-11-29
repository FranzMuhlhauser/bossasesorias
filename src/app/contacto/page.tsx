import { Metadata } from 'next';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ContactForm } from '@/components/contact-form';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Breadcrumb } from '@/components/breadcrumb';
import { TrackedContactLink } from '@/components/tracked-contact-link';
import { jsonLdHtml, organizationRef, websiteRef, SITE_URL } from '@/lib/schema';
import { pageSocial } from '@/lib/site';
// Snippet reescrito: la página está en posición ~4,5 con 39 impresiones y cero
// clics. «Contacto |…» gastaba el título en una palabra que Google ya muestra
// en la URL, y la descripción se cortaba en 180 caracteres sin decir qué pasa
// al escribir. Ahora el título conserva «Asesoría … Viña del Mar» (la frase
// por la que compite) y la descripción dice cómo contactar y dónde se atiende.
// No promete plazos de respuesta: siguen pendientes de confirmar por el cliente.
const TITLE = 'Asesoría Empresarial en Viña del Mar: Contáctanos';
const DESCRIPTION =
  'Agenda una asesoría inicial por teléfono, correo o formulario. Atención remota en todo Chile y presencial en la Región de Valparaíso.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/contacto',
  },
  ...pageSocial(TITLE, DESCRIPTION, '/contacto'),
};

const breadcrumbItems = [
  { label: 'Inicio', href: '/' },
  { label: 'Contacto', href: '/contacto' },
];

export default function ContactPage() {
  const faqsContact = [
    {
      question: '¿Cómo comienza el trabajo con BOSS Asesorías?',
      answer: 'El trabajo parte con un diagnóstico de la situación de la empresa y un presupuesto de proyecto. Identificamos tus necesidades críticas en bienestar, legalidad y tecnología y trazamos una hoja de ruta para abordarlas.',
    },
    {
      question: '¿Puedo agendar una asesoría remota o presencial?',
      answer: 'Sí, ofrecemos asesorías remotas para todo Chile y presenciales en Viña del Mar y Valparaíso. La modalidad se define según la complejidad del proyecto.',
    },
    {
      question: '¿Qué información debo entregar antes de la asesoría?',
      answer: 'Solo datos básicos de tu organización, el servicio de interés y los desafíos principales. Con eso preparamos una propuesta personalizada y eficiente para tu empresa.',
    },
  ];

  const faqContactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqsContact.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  // ContactPage enlazado por @id con la organización y el sitio del @graph
  // del layout: no se repiten sus datos, solo se referencian.
  const contactPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${SITE_URL}/contacto#webpage`,
    url: `${SITE_URL}/contacto`,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: 'es-CL',
    isPartOf: websiteRef,
    about: organizationRef,
    mainEntity: organizationRef,
  };

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      {/* La empresa ya se declara una sola vez en el @graph del layout; aquí
          solo queda lo propio de esta página. */}
      <script
        id="contact-page-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(contactPageJsonLd) }}
      />
      <script
        id="contact-faq-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqContactJsonLd) }}
      />
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 text-white">
        <Image
          src="/images/datos-contacto-negocio-1.webp"
          alt="Contacto con equipo de BOSS Asesorías en Viña del Mar"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="relative z-10 container mx-auto max-w-[1200px] px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Contáctanos y Potencia tu Empresa</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-white/90">
            {/* TODO(cliente): confirmar el plazo real de primera respuesta
                («en menos de 24 horas» ya no es vigente). Solo entonces se
                vuelve a publicar una cifra concreta. */}
            Completa el formulario y te contactaremos a la brevedad.
          </p>
        </div>
      </section>

      <section id="contacto-form" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            <div className="space-y-8">
              <h2 className="text-3xl font-semibold text-primary">Información Directa</h2>
              <div className="space-y-6 text-foreground">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg">Oficina Central</h3>
                    <span className="text-muted-foreground">Dirección disponible al agendar una reunión.</span><br/>
                    <span className="text-muted-foreground">Atención remota a todo Chile y presencial en la Región de Valparaíso.</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-6 w-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Teléfono</h3>
                    <TrackedContactLink
                      href="tel:+56992895726"
                      event="phone_click"
                      location="contacto_ficha"
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      +56 9 9289 5726
                    </TrackedContactLink>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="h-6 w-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Email</h3>
                    <TrackedContactLink
                      href="mailto:contacto@bossasesorias.cl"
                      event="email_click"
                      location="contacto_ficha"
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      contacto@bossasesorias.cl
                    </TrackedContactLink>
                  </div>
                </div>
                {/* Horario visible: es el mismo que declara
                    openingHoursSpecification en el JSON-LD de la empresa. Sin
                    este texto, el dato estructurado no tenía respaldo en
                    ninguna página del sitio. */}
                <div className="flex items-center gap-4">
                  <Clock className="h-6 w-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Horario</h3>
                    <span className="text-muted-foreground">Lunes a viernes, 09:00 a 18:00 (hora de Chile).</span>
                  </div>
                </div>
              </div>
              
              <div className="pt-4">
              <Image
                  src="/images/contactoinicio.webp"
                  alt="Equipo de BOSS Asesorías listo para atenderte"
                  width={800}
                  height={600}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="rounded-lg shadow-xl object-cover"
                  loading="lazy"
              />
              </div>
            </div>

            <div className="space-y-8 lg:col-span-2">
              <section id="faq-contacto" className="rounded-3xl border border-border bg-surface p-8 shadow-lg">
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-primary">Preguntas frecuentes sobre asesorías</h2>
                  {faqsContact.map((faq, index) => (
                    <div key={index} className="border-t border-border pt-6 first:border-t-0">
                      <h3 className="text-lg font-semibold text-foreground">{faq.question}</h3>
                      <p className="mt-3 text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div>
              <Card className="p-6 md:p-8 shadow-lg bg-card">
                <CardHeader className="p-0 mb-6">
                  <CardTitle as="h2" className="text-2xl text-primary">
                    Envíanos un mensaje
                  </CardTitle>
                  <p className="text-muted-foreground pt-2">También puedes escribirnos directamente a: contacto@bossasesorias.cl</p>
                </CardHeader>
                <CardContent className="p-0">
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
