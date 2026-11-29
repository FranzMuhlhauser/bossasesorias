import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumb } from '@/components/breadcrumb';
import { Calendar, User, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { absoluteUrl, jsonLdHtml, organizationRef } from '@/lib/schema';
import { getArticleDates } from '@/lib/blog-posts';
import { authorNode, getAuthor } from '@/lib/authors';
import { ogUrlFields } from '@/lib/site';

const TITLE = 'IA contra accidentes laborales: Chile en APEC';
const DESCRIPTION =
  'Chile expuso en APEC el uso de IA para prevenir accidentes laborales. Qué tecnologías se están probando y cómo pilotarlas en una pyme.';

const SOURCE_URL =
  'https://previsionsocial.gob.cl/chile-participa-en-encuentro-apec-sobre-uso-de-inteligencia-artificial-para-prevenir-accidentes-laborales';
const SOURCE_NAME = 'Subsecretaría de Previsión Social';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/blog/ia-prevencion-accidentes-laborales',
  },
  openGraph: {
    ...ogUrlFields('/blog/ia-prevencion-accidentes-laborales'),
    title: 'IA para prevenir accidentes laborales: qué llevó Chile a APEC',
    description: DESCRIPTION,
    type: 'article',
    publishedTime: '2026-11-29T10:00:00Z',
    authors: ['BOSS Asesorías'],
    images: [
      {
        url: absoluteUrl('/images/news-ia-accidentes.jpg'),
        width: 1392,
        height: 752,
        alt: 'Supervisor de seguridad revisando analítica de prevención en una bodega',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IA para prevenir accidentes laborales: qué llevó Chile a APEC',
    description: DESCRIPTION,
    images: [
      {
        url: absoluteUrl('/images/news-ia-accidentes.jpg'),
        alt: 'Supervisor de seguridad revisando analítica de prevención en una bodega',
      },
    ],
  },
};

const breadcrumbItems = [
  { label: 'Inicio', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'IA y accidentes laborales', href: '/blog/ia-prevencion-accidentes-laborales' },
];

const faqs = [
  {
    question: '¿Qué presentó Chile en APEC sobre inteligencia artificial?',
    answer:
      'La Subsecretaría de Previsión Social representó al Gobierno de Chile en un taller internacional realizado en China Taipéi, donde se abordó el uso de inteligencia artificial para prevenir accidentes laborales junto a autoridades y especialistas de distintas economías.',
  },
  {
    question: '¿La IA reemplaza las obligaciones de prevención de riesgos?',
    answer:
      'No. La IA es una herramienta de apoyo al sistema de gestión que exige la Ley 16.744 y el DS 44: la identificación de peligros, la evaluación de riesgos y las medidas de control siguen siendo responsabilidad del empleador.',
  },
  {
    question: '¿Sirve en una pyme o es solo para grandes faenas?',
    answer:
      'Sirve, pero el punto de partida no es comprar tecnología: es tener datos ordenados de accidentes, casi accidentes y ausentismo. Sin ese registro, ningún modelo puede anticipar nada.',
  },
  {
    question: '¿Por dónde se empieza un piloto?',
    answer:
      'Por un solo riesgo crítico y un área acotada, con una métrica clara (por ejemplo, uso de protección personal o incidentes en una línea de producción) y una revisión a los tres meses antes de escalar.',
  },
];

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

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'IA para prevenir accidentes laborales: qué llevó Chile a APEC',
  description: DESCRIPTION,
  image: absoluteUrl('/images/news-ia-accidentes.jpg'),
  ...getArticleDates('ia-prevencion-accidentes-laborales'),
  author: authorNode(getAuthor('ia-prevencion-accidentes-laborales')),
  publisher: organizationRef,
  isBasedOn: SOURCE_URL,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.bossasesorias.cl/blog/ia-prevencion-accidentes-laborales',
  },
  inLanguage: 'es-CL',
};

export default function IaPrevencionAccidentesPage() {
  return (
    <>
      <script id="article-ia-accidentes-json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(articleJsonLd) }} />
      <script id="faq-ia-accidentes-json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd) }} />

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 text-white">
        <Image
          src="/images/news-ia-accidentes.jpg"
          alt="Supervisor de seguridad revisando analítica de prevención en una bodega"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="relative z-10 container mx-auto max-w-[800px] px-6">
          <div className="flex items-center gap-4 text-sm text-white/80 mb-4">
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> 29 noviembre 2026</span>
            <span className="flex items-center gap-1"><User className="h-4 w-4" /> BOSS Asesorías</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 8 min de lectura</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">IA para prevenir accidentes laborales: qué llevó Chile a APEC</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            La prevención deja de ser un formulario anual y pasa a medirse con datos. Qué tecnologías se están discutiendo y cómo probarlas sin un presupuesto de gran minería.
          </p>
        </div>
      </section>

      <Breadcrumb items={breadcrumbItems} />

      <article className="py-16 md:py-20 bg-background">
        <div className="container mx-auto max-w-[800px] px-6">

          <div className="bg-accent/5 border-l-4 border-accent rounded-r-lg p-6 mb-10">
            <p className="text-lg font-medium text-foreground">
              <strong>En resumen:</strong> la Subsecretaría de Previsión Social representó a Chile en un taller de APEC realizado en China Taipéi sobre el uso de inteligencia artificial para prevenir accidentes laborales. La señal es clara: la prevención basada en datos empieza a ser el estándar que se discute entre reguladores. Para una empresa, el primer paso no es comprar un modelo, sino ordenar los datos de accidentes, casi accidentes y ausentismo que ya debería tener.
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-foreground space-y-6">
            <h2 className="text-2xl font-bold text-primary">Qué presentó Chile</h2>
            <p>
              En el encuentro participaron autoridades y especialistas de distintas economías de APEC, y Chile estuvo representado por la jefa de asesores de la Subsecretaría de Previsión Social, Macarena Pinto. El foco del taller fue cómo la inteligencia artificial puede anticipar accidentes antes de que ocurran, en línea con lo que la propia Subsecretaría ha planteado: transformar la investigación de los siniestros en medidas concretas de prevención y usar tecnología aplicada a ese fin.
            </p>

            <h2 className="text-2xl font-bold text-primary">Las tres familias de tecnología que se discuten</h2>
            <p>
              Más allá de los casos particulares, la conversación internacional sobre IA y seguridad laboral se concentra en tres frentes:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Visión computacional:</strong> cámaras que detectan si una persona entra a una zona restringida o no usa el equipo de protección personal, y avisan en el momento en que ocurre.</li>
              <li><strong>Sensores y dispositivos conectados:</strong> medición continua de gases, ruido, temperatura, vibración o fatiga, con alertas automáticas cuando un valor se sale del rango seguro.</li>
              <li><strong>Analítica predictiva:</strong> modelos que cruzan el historial de incidentes, turnos, ausentismo y condiciones del puesto para identificar qué combinación de factores precede a un accidente.</li>
            </ul>
            <p>
              Ninguna de las tres reemplaza el juicio de un prevencionista. Lo que hacen es pasar de la inspección puntual a la vigilancia continua, y de la estadística anual a la alerta del turno.
            </p>

            <h2 className="text-2xl font-bold text-primary">Por qué importa a una pyme</h2>
            <p>
              La tentación es pensar que esto es solo para faenas grandes. Sin embargo, la obligación de prevenir es la misma para cualquier empleador bajo la Ley 16.744, y el sistema de gestión del DS 44 exige identificar peligros, evaluar riesgos y verificar que las medidas funcionan. La IA no cambia esa obligación: cambia la velocidad con que se detecta que una medida dejó de funcionar.
            </p>

            <h2 className="text-2xl font-bold text-primary">Cómo pilotar sin gastar de más</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>Ordenar los datos primero.</strong> Sin registro de accidentes, casi accidentes y ausentismo, no hay nada que analizar.</li>
              <li><strong>Elegir un solo riesgo crítico</strong> —el que más días perdidos genera— y un área acotada.</li>
              <li><strong>Definir la métrica antes de empezar:</strong> qué número debe bajar y en cuánto tiempo.</li>
              <li><strong>Probar con lo que ya existe:</strong> muchas veces el primer piloto se hace con los datos del control de asistencia y de las inspecciones de seguridad.</li>
              <li><strong>Revisar a los tres meses</strong> y decidir con evidencia si se escala o se detiene.</li>
            </ol>

            <h2 className="text-2xl font-bold text-primary">El límite que no se puede cruzar</h2>
            <p>
              La misma tecnología que detecta un riesgo puede convertirse en vigilancia invasiva si se usa para controlar el desempeño o la conducta de las personas. La regla práctica: se mide el entorno y las condiciones de seguridad, no a la persona. Cualquier piloto que use datos personales debe pasar por una evaluación de tratamiento de datos y por la información previa a los trabajadores, en línea con la Ley 21.719 y con el principio de buena fe que rige el contrato de trabajo.
            </p>
          </div>

          <div className="mt-12 bg-primary/5 rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold text-primary mb-4">¿Quieres evaluar un piloto de prevención con datos?</h3>
            <p className="text-muted-foreground mb-6">En BOSS Asesorías revisamos tu sistema de gestión, ordenamos los registros de seguridad y definimos un piloto con métricas antes de invertir en tecnología.</p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/soluciones/bienestar-seguridad">Consultar por Seguridad Ocupacional →</Link>
            </Button>
          </div>

          <section className="mt-16">
            <h2 className="text-2xl font-bold text-primary mb-8">Preguntas Frecuentes sobre IA y prevención</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem value={`faq-${index}`} key={index}>
                  <AccordionTrigger className="text-left font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          <p className="mt-12 text-sm text-muted-foreground border-t border-border pt-6">
            <strong>Fuente:</strong>{' '}
            <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent transition-colors">
              «Chile participa en encuentro APEC sobre uso de inteligencia artificial para prevenir accidentes laborales»
            </a>{' '}
            — {SOURCE_NAME}, 6 de noviembre de 2026.
          </p>

          <div className="mt-12 border-t border-border pt-8">
            <h3 className="text-lg font-semibold text-primary mb-4">Artículos Relacionados</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link href="/blog/circular-suseso-mineria" className="block p-4 rounded-lg border border-border hover:border-accent transition-colors">
                <span className="font-semibold text-foreground hover:text-accent">Circular de SUSESO para minería →</span>
              </Link>
              <Link href="/blog/ia-cultura-organizacional" className="block p-4 rounded-lg border border-border hover:border-accent transition-colors">
                <span className="font-semibold text-foreground hover:text-accent">IA y cultura organizacional →</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
