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

const TITLE = 'Circular de SUSESO para la minería: qué exige';
const DESCRIPTION =
  'La propuesta de circular de SUSESO exige localización en tiempo real en minas subterráneas y dos vías alternativas de comunicación en las faenas.';

const SOURCE_URL = 'https://www.suseso.cl/605/w3-article-794770.html';
const SOURCE_NAME = 'SUSESO';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/blog/circular-suseso-mineria',
  },
  openGraph: {
    ...ogUrlFields('/blog/circular-suseso-mineria'),
    title: 'Circular de SUSESO para faenas mineras: qué se exigirá',
    description: DESCRIPTION,
    type: 'article',
    publishedTime: '2026-11-29T10:00:00Z',
    authors: ['BOSS Asesorías'],
    images: [
      {
        url: absoluteUrl('/images/news-circular-mineria.jpg'),
        width: 1392,
        height: 752,
        alt: 'Charla de seguridad de trabajadores en una faena minera',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Circular de SUSESO para faenas mineras: qué se exigirá',
    description: DESCRIPTION,
    images: [
      {
        url: absoluteUrl('/images/news-circular-mineria.jpg'),
        alt: 'Charla de seguridad de trabajadores en una faena minera',
      },
    ],
  },
};

const breadcrumbItems = [
  { label: 'Inicio', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'Circular SUSESO minería', href: '/blog/circular-suseso-mineria' },
];

const faqs = [
  {
    question: '¿La circular de minería ya está vigente?',
    answer:
      'No. SUSESO publicó un proyecto de circular y lo mantuvo en consulta pública hasta el 27 de noviembre de 2026. Las exigencias descritas son la propuesta, no una obligación vigente todavía.',
  },
  {
    question: '¿A qué empresas alcanzaría?',
    answer:
      'A la pequeña, mediana y gran minería, incluyendo empresas principales, contratistas y subcontratistas. La asistencia técnica la deben entregar las mutualidades (ACHS, Mutual de Seguridad e IST), el ISL y las empresas con administración delegada.',
  },
  {
    question: '¿Qué exige sobre comunicaciones y localización?',
    answer:
      'Que cada faena tenga un mecanismo principal y al menos dos sistemas alternativos de comunicación, y que las empresas principales sin localización de personas en minas subterráneas implementen sistemas que permitan conocer su ubicación en tiempo real.',
  },
  {
    question: '¿Qué relación tiene con el artículo 184 bis del Código del Trabajo?',
    answer:
      'La propuesta busca verificar que las empresas informen del derecho a interrumpir las labores y, si es necesario, abandonar el lugar cuando exista un riesgo grave e inminente para la vida o la salud.',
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
  headline: 'Circular de SUSESO para faenas mineras: qué se exigirá',
  description: DESCRIPTION,
  image: absoluteUrl('/images/news-circular-mineria.jpg'),
  ...getArticleDates('circular-suseso-mineria'),
  author: authorNode(getAuthor('circular-suseso-mineria')),
  publisher: organizationRef,
  isBasedOn: SOURCE_URL,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.bossasesorias.cl/blog/circular-suseso-mineria',
  },
  inLanguage: 'es-CL',
};

export default function CircularSusesoMineriaPage() {
  return (
    <>
      <script id="article-circular-mineria-json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(articleJsonLd) }} />
      <script id="faq-circular-mineria-json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd) }} />

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 text-white">
        <Image
          src="/images/news-circular-mineria.jpg"
          alt="Charla de seguridad de trabajadores en una faena minera"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="relative z-10 container mx-auto max-w-[800px] px-6">
          <div className="flex items-center gap-4 text-sm text-white/80 mb-4">
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> 29 noviembre 2026</span>
            <span className="flex items-center gap-1"><User className="h-4 w-4" /> BOSS Asesorías</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 7 min de lectura</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">Circular de SUSESO para faenas mineras: qué se exigirá</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            Localización en minas subterráneas, dos vías alternativas de comunicación y planes permanentes de asistencia técnica: la propuesta que la industria debe empezar a preparar.
          </p>
        </div>
      </section>

      <Breadcrumb items={breadcrumbItems} />

      <article className="py-16 md:py-20 bg-background">
        <div className="container mx-auto max-w-[800px] px-6">

          <div className="bg-accent/5 border-l-4 border-accent rounded-r-lg p-6 mb-10">
            <p className="text-lg font-medium text-foreground">
              <strong>En resumen:</strong> SUSESO puso en consulta pública —hasta el 27 de noviembre de 2026— un proyecto de circular para fortalecer la seguridad en la minería. Exige sistemas de localización en tiempo real en minas subterráneas, un mecanismo principal y al menos dos sistemas alternativos de comunicación, protocolos frente a aludes y aluviones y un plan permanente de asistencia técnica que incluya a contratistas y subcontratistas. Es una propuesta: todavía no obliga.
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-foreground space-y-6">
            <h2 className="text-2xl font-bold text-primary">Qué propone la circular</h2>
            <p>
              El proyecto de circular de la Superintendencia de Seguridad Social busca dar continuidad y carácter permanente al plan de asistencia técnica para la minería que ya formaba parte del Plan Anual de Prevención de Accidentes del Trabajo y Enfermedades Profesionales 2026. Las medidas concretas que propone son:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Plan permanente de asistencia técnica</strong> en prevención de riesgos, a cargo de mutualidades (ACHS, Mutual de Seguridad e IST), el Instituto de Seguridad Laboral y las empresas con administración delegada.</li>
              <li><strong>Cobertura completa:</strong> pequeña, mediana y gran minería, incluidas las empresas principales y sus contratistas y subcontratistas.</li>
              <li><strong>Localización en minas subterráneas:</strong> las empresas principales que no tengan mecanismos para ubicar a sus trabajadores deberán implementar sistemas que permitan conocer su ubicación en tiempo real.</li>
              <li><strong>Comunicaciones redundantes:</strong> un mecanismo principal y al menos dos sistemas alternativos de comunicación por faena.</li>
              <li><strong>Riesgos climáticos:</strong> procedimientos de prevención y respuesta ante aludes y aluviones, con monitoreo en tiempo real de variables meteorológicas y de nieve.</li>
              <li><strong>Respuesta a accidentes graves y fatales:</strong> aviso inmediato a SUSESO de los accidentes fatales, seguimiento semanal de las investigaciones y reportes trimestrales con causas y medidas.</li>
              <li><strong>Derecho a interrumpir labores:</strong> verificación de que las empresas informan del derecho a detener el trabajo y abandonar el lugar ante un riesgo grave e inminente (artículo 184 bis del Código del Trabajo).</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary">Por qué importa aunque todavía no rija</h2>
            <p>
              Una circular en consulta es una señal de hacia dónde va la fiscalización. Las medidas que propone apuntan a los mismos puntos donde se concentran los accidentes graves en minería: trabajadores solos en sectores sin cobertura, fallas de comunicación en una emergencia y faenas que no monitorean el clima. Preparar esos tres frentes ahora evita una adecuación de emergencia cuando el texto entre en vigencia.
            </p>

            <h2 className="text-2xl font-bold text-primary">Cómo prepararse, según el tamaño de la faena</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>Revisar la matriz de riesgos</strong> y marcar los trabajos en solitario, las zonas sin señal y los turnos nocturnos.</li>
              <li><strong>Medir la cobertura real de comunicación</strong> en cada sector, no solo en la oficina de la faena.</li>
              <li><strong>Documentar el protocolo de emergencia</strong> con roles, alarmas y tiempos de respuesta.</li>
              <li><strong>Extender el estándar a contratistas:</strong> la propuesta los incluye expresamente, y son la población más expuesta.</li>
              <li><strong>Dejar registro de las capacitaciones</strong> y de las simulaciones de emergencia realizadas.</li>
            </ol>

            <h2 className="text-2xl font-bold text-primary">La relación con el sistema de gestión que ya existe</h2>
            <p>
              Estas exigencias no reemplazan el sistema de gestión de seguridad y salud ocupacional que la empresa ya debe mantener bajo la Ley 16.744 y el DS 44. Se suman a él como requisitos sectoriales: la identificación de peligros y la evaluación de riesgos siguen siendo la base, y la localización o las comunicaciones son medidas de control que deben quedar registradas en ese sistema.
            </p>
          </div>

          <div className="mt-12 bg-primary/5 rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold text-primary mb-4">¿Operas en minería o con contratistas del sector?</h3>
            <p className="text-muted-foreground mb-6">En BOSS Asesorías revisamos tu sistema de gestión, tus protocolos de emergencia y la documentación que exigiría esta circular.</p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/soluciones/bienestar-seguridad">Consultar por Seguridad Ocupacional →</Link>
            </Button>
          </div>

          <section className="mt-16">
            <h2 className="text-2xl font-bold text-primary mb-8">Preguntas Frecuentes sobre la circular minera</h2>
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
              «Proyecto de circular de Suseso propone nuevas medidas para prevenir accidentes en faenas mineras»
            </a>{' '}
            — {SOURCE_NAME}, 17 de noviembre de 2026.
          </p>

          <div className="mt-12 border-t border-border pt-8">
            <h3 className="text-lg font-semibold text-primary mb-4">Artículos Relacionados</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link href="/blog/ia-prevencion-accidentes-laborales" className="block p-4 rounded-lg border border-border hover:border-accent transition-colors">
                <span className="font-semibold text-foreground hover:text-accent">IA para prevenir accidentes →</span>
              </Link>
              <Link href="/blog/ceal-sm-suseso" className="block p-4 rounded-lg border border-border hover:border-accent transition-colors">
                <span className="font-semibold text-foreground hover:text-accent">CEAL-SM: salud mental en el trabajo →</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
