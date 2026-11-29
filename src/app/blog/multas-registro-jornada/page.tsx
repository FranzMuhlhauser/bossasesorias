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

const TITLE = 'Registrar mal la jornada: la multa más común';
const DESCRIPTION =
  'El 44% de las multas de la DT es por registrar mal la jornada. Qué revisa la fiscalización y una lista de verificación para auditar tu empresa.';

/**
 * Fuente de la noticia que origina el artículo. Se muestra en la página y se
 * declara en el JSON-LD (`isBasedOn`), para que el dato sea verificable.
 */
const SOURCE_URL =
  'https://chilepaisminero.com/registrar-mal-la-jornada-la-principal-causa-de-multas-laborales-en-chile/';
const SOURCE_NAME = 'Chile País Minero';
const SOURCE_DATE = '15 de noviembre de 2026';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/blog/multas-registro-jornada',
  },
  openGraph: {
    ...ogUrlFields('/blog/multas-registro-jornada'),
    title: 'Registrar mal la jornada: la multa laboral más frecuente en Chile',
    description: DESCRIPTION,
    type: 'article',
    publishedTime: '2026-11-29T10:00:00Z',
    authors: ['BOSS Asesorías'],
    images: [
      {
        url: absoluteUrl('/images/news-multas-40-horas.jpg'),
        width: 1392,
        height: 752,
        alt: 'Auditoría de registros de asistencia y planillas de jornada',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Registrar mal la jornada: la multa laboral más frecuente en Chile',
    description: DESCRIPTION,
    images: [
      {
        url: absoluteUrl('/images/news-multas-40-horas.jpg'),
        alt: 'Auditoría de registros de asistencia y planillas de jornada',
      },
    ],
  },
};

const breadcrumbItems = [
  { label: 'Inicio', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'Registro de jornada', href: '/blog/multas-registro-jornada' },
];

const faqs = [
  {
    question: '¿Cuál es la multa más frecuente que cursa la Dirección del Trabajo?',
    answer:
      'Según los datos citados por Chile País Minero, el 44% de las 49.478 multas ejecutoriadas entre 2021 y octubre de 2026 corresponde a fallas en el registro de asistencia. No es el impago de sueldos ni la jornada excesiva: es el registro.',
  },
  {
    question: '¿Basta con tener un sistema de control de asistencia para cumplir?',
    answer:
      'No. Cerca del 68% de esas multas no se cursó porque la empresa careciera de un sistema, sino porque lo llevaba de forma incorrecta: marcas incompletas, horas extras sin autorización escrita o bandas horarias que no coinciden con el contrato.',
  },
  {
    question: '¿Qué debe registrar el empleador?',
    answer:
      'La hora de entrada y salida, las horas extraordinarias y su autorización, la distribución de la jornada y el tiempo de colación. En teletrabajo, el registro debe existir igual y no puede usarse para controlar la conexión permanente.',
  },
  {
    question: '¿La multa se paga una sola vez por empresa?',
    answer:
      'No necesariamente: la sanción se aplica por infracción y puede repetirse por cada trabajador afectado. Por eso una falla sistemática de registro termina costando más que el sistema que la corregía.',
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
  headline: 'Registrar mal la jornada: la multa laboral más frecuente en Chile',
  description: DESCRIPTION,
  image: absoluteUrl('/images/news-multas-40-horas.jpg'),
  ...getArticleDates('multas-registro-jornada'),
  author: authorNode(getAuthor('multas-registro-jornada')),
  publisher: organizationRef,
  isBasedOn: SOURCE_URL,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.bossasesorias.cl/blog/multas-registro-jornada',
  },
  inLanguage: 'es-CL',
};

export default function MultasRegistroJornadaPage() {
  return (
    <>
      <script id="article-registro-jornada-json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(articleJsonLd) }} />
      <script id="faq-registro-jornada-json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd) }} />

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 text-white">
        <Image
          src="/images/news-multas-40-horas.jpg"
          alt="Auditoría de registros de asistencia y planillas de jornada"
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
          <h1 className="text-4xl md:text-5xl font-bold">Registrar mal la jornada: la multa laboral más frecuente en Chile</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            La Dirección del Trabajo sanciona más por cómo se registra la jornada que por pagar mal. Qué revisa y cómo auditarse antes de la visita.
          </p>
        </div>
      </section>

      <Breadcrumb items={breadcrumbItems} />

      <article className="py-16 md:py-20 bg-background">
        <div className="container mx-auto max-w-[800px] px-6">

          <div className="bg-accent/5 border-l-4 border-accent rounded-r-lg p-6 mb-10">
            <p className="text-lg font-medium text-foreground">
              <strong>En resumen:</strong> de las 49.478 multas ejecutoriadas por la Dirección del Trabajo entre 2021 y octubre de 2026, el 44% corresponde a fallas en el registro de asistencia. Y cerca del 68% de esos casos no ocurrió por falta de sistema, sino por usarlo mal. Tener control de asistencia no basta: tiene que coincidir con el contrato, con la jornada pactada y con las horas extras autorizadas.
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-foreground space-y-6">
            <h2 className="text-2xl font-bold text-primary">Qué dicen los datos de la Dirección del Trabajo</h2>
            <p>
              Cuando se habla de fiscalización laboral se suele pensar en sueldos impagos o despidos irregulares. Los números cuentan otra historia: la primera causa de multa en Chile es el registro de la jornada. De las 49.478 multas ejecutoriadas entre 2021 y octubre de 2026, el <strong>44%</strong> se cursó por fallas en el registro de asistencia, y dos de cada tres empresas sancionadas en ese período (14.582 de 22.363) acumulan al menos una multa por esta causa, según la columna de Boris Muñoz publicada por <em>Chile País Minero</em>.
            </p>
            <p>
              El dato más incómodo es el otro: cerca del <strong>68%</strong> de esas multas no se cursó porque la empresa no tuviera un sistema, sino porque lo llevaba de forma incorrecta. El problema no es la herramienta, es el procedimiento que la rodea.
            </p>

            <h2 className="text-2xl font-bold text-primary">Qué revisa la fiscalización en el registro</h2>
            <p>
              Una visita inspectiva no audita el software: compara lo que el registro dice con lo que el contrato y la ley permiten. Las revisiones habituales son:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Entrada y salida:</strong> que exista marca por cada día trabajado y que el total semanal no supere el límite vigente (42 horas desde abril de 2026).</li>
              <li><strong>Horas extraordinarias:</strong> que estén autorizadas por escrito, que se registren aparte y que se paguen con el recargo legal.</li>
              <li><strong>Distribución de la jornada:</strong> que las bandas horarias del registro coincidan con las del contrato o del reglamento interno.</li>
              <li><strong>Colación y pausas:</strong> que el tiempo de colación no se confunda con jornada efectiva ni se descuente sin respaldo.</li>
              <li><strong>Trabajo a distancia:</strong> que exista un registro propio para teletrabajo, sin convertirlo en control de disponibilidad permanente.</li>
              <li><strong>Trabajadores excluidos de jornada:</strong> que la exclusión del artículo 22 esté fundada, porque si no lo está esas horas también se deben.</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary">Los errores que más se repiten</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>Marcas corregidas a mano sin respaldo:</strong> el trabajador olvidó marcar y alguien completó el registro sin acta ni autorización.</li>
              <li><strong>Horas extras “compensadas” sin acuerdo:</strong> se descuentan como tiempo libre sin constancia escrita ni conformidad del trabajador.</li>
              <li><strong>Jornada pactada desactualizada:</strong> el contrato sigue diciendo 44 o 45 horas y el registro ya opera con 42.</li>
              <li><strong>Sistemas paralelos:</strong> planilla de asistencia, reloj control y remuneraciones con cifras distintas; la DT toma la que más favorece al trabajador.</li>
            </ol>

            <h2 className="text-2xl font-bold text-primary">Cómo auditarse antes de la fiscalización</h2>
            <p>
              Una revisión interna de medio día evita una multa que se repite por cada trabajador afectado. Esta es la lista mínima:
            </p>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Comparar el registro de los últimos tres meses contra los contratos vigentes.</li>
              <li>Verificar que cada hora extra tenga autorización escrita y pago con recargo.</li>
              <li>Revisar que la distribución de la jornada esté en el reglamento interno o en el anexo de contrato.</li>
              <li>Documentar cómo se corrigen los olvidos de marca y quién autoriza la corrección.</li>
              <li>Comprobar que la exclusión del artículo 22 esté fundada y actualizada.</li>
              <li>Dejar un responsable y una fecha de revisión trimestral.</li>
            </ol>

            <h2 className="text-2xl font-bold text-primary">Qué pasa si la DT encuentra la falla</h2>
            <p>
              La sanción es una multa en unidades tributarias por infracción, y su monto depende del tamaño de la empresa y de la gravedad. Cuando la falla es sistemática, la multa puede multiplicarse por el número de trabajadores afectados, y suele venir acompañada del pago retroactivo de las horas que no quedaron registradas. El costo de corregir el procedimiento es siempre menor.
            </p>
          </div>

          <div className="mt-12 bg-primary/5 rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold text-primary mb-4">¿Tu registro de jornada resistiría una fiscalización?</h3>
            <p className="text-muted-foreground mb-6">En BOSS Asesorías revisamos contratos, registro de asistencia y cálculo de remuneraciones, y dejamos el procedimiento documentado para la Dirección del Trabajo.</p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/soluciones/gestion-legal">Consultar por Gestión Legal →</Link>
            </Button>
          </div>

          <section className="mt-16">
            <h2 className="text-2xl font-bold text-primary mb-8">Preguntas Frecuentes sobre el registro de jornada</h2>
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
              «Registrar mal la jornada: la principal causa de multas laborales en Chile»
            </a>{' '}
            — {SOURCE_NAME}, {SOURCE_DATE}.
          </p>

          <div className="mt-12 border-t border-border pt-8">
            <h3 className="text-lg font-semibold text-primary mb-4">Artículos Relacionados</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link href="/blog/ley-40-horas" className="block p-4 rounded-lg border border-border hover:border-accent transition-colors">
                <span className="font-semibold text-foreground hover:text-accent">Ley de 40 Horas: plazos y cálculo →</span>
              </Link>
              <Link href="/blog/ley-karin" className="block p-4 rounded-lg border border-border hover:border-accent transition-colors">
                <span className="font-semibold text-foreground hover:text-accent">Ley Karin: obligaciones para empresas →</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
