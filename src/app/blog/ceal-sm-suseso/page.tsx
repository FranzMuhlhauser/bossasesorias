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

const TITLE = 'CEAL-SM: evaluar la salud mental en el trabajo';
const DESCRIPTION =
  'El CEAL-SM/SUSESO es obligatorio para medir riesgos psicosociales: 88 preguntas, 12 dimensiones y un plan de acción que la autoridad fiscaliza.';

const SOURCE_URL = 'https://www.suseso.cl/606/w3-propertyvalue-614691.html';
const SOURCE_NAME = 'SUSESO';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/blog/ceal-sm-suseso',
  },
  openGraph: {
    ...ogUrlFields('/blog/ceal-sm-suseso'),
    title: 'CEAL-SM: el cuestionario de SUSESO que evalúa la salud mental',
    description: DESCRIPTION,
    type: 'article',
    publishedTime: '2026-11-29T10:00:00Z',
    authors: ['BOSS Asesorías'],
    images: [
      {
        url: absoluteUrl('/images/news-ceal-sm.jpg'),
        width: 1392,
        height: 752,
        alt: 'Equipo respondiendo el cuestionario de ambiente laboral y salud mental',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CEAL-SM: el cuestionario de SUSESO que evalúa la salud mental',
    description: DESCRIPTION,
    images: [
      {
        url: absoluteUrl('/images/news-ceal-sm.jpg'),
        alt: 'Equipo respondiendo el cuestionario de ambiente laboral y salud mental',
      },
    ],
  },
};

const breadcrumbItems = [
  { label: 'Inicio', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'CEAL-SM', href: '/blog/ceal-sm-suseso' },
];

const faqs = [
  {
    question: '¿Qué es el CEAL-SM de SUSESO?',
    answer:
      'Es el Cuestionario de Evaluación del Ambiente Laboral – Salud Mental. Reemplazó al SUSESO ISTAS 21 desde el 1 de enero de 2023 y es el instrumento oficial para identificar y medir los factores de riesgo psicosocial en el trabajo.',
  },
  {
    question: '¿Qué empresas deben aplicar el CEAL-SM?',
    answer:
      'Todas las empresas y organismos públicos o privados legal y formalmente constituidos, con independencia del rubro o del tamaño. El protocolo de vigilancia de riesgos psicosociales no distingue por número de trabajadores.',
  },
  {
    question: '¿Cuántas preguntas tiene y qué mide?',
    answer:
      'Tiene 88 preguntas. La primera parte recoge datos demográficos, de empleo y de salud; la segunda mide 12 dimensiones, entre ellas carga de trabajo, exigencias emocionales, liderazgo, compañerismo, equilibrio trabajo-vida y violencia y acoso.',
  },
  {
    question: '¿Quién fiscaliza que se aplique?',
    answer:
      'El Ministerio de Salud, a través de las SEREMI, y la Dirección del Trabajo. Cuando los resultados arrojan riesgo alto, el organismo administrador (mutualidad o ISL) debe prescribir medidas, y esas prescripciones son exigibles.',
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
  headline: 'CEAL-SM: el cuestionario de SUSESO que evalúa la salud mental',
  description: DESCRIPTION,
  image: absoluteUrl('/images/news-ceal-sm.jpg'),
  ...getArticleDates('ceal-sm-suseso'),
  author: authorNode(getAuthor('ceal-sm-suseso')),
  publisher: organizationRef,
  isBasedOn: SOURCE_URL,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.bossasesorias.cl/blog/ceal-sm-suseso',
  },
  inLanguage: 'es-CL',
};

export default function CealSmPage() {
  return (
    <>
      <script id="article-ceal-sm-json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(articleJsonLd) }} />
      <script id="faq-ceal-sm-json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd) }} />

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 text-white">
        <Image
          src="/images/news-ceal-sm.jpg"
          alt="Equipo respondiendo el cuestionario de ambiente laboral y salud mental"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="relative z-10 container mx-auto max-w-[800px] px-6">
          <div className="flex items-center gap-4 text-sm text-white/80 mb-4">
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> 29 noviembre 2026</span>
            <span className="flex items-center gap-1"><User className="h-4 w-4" /> BOSS Asesorías</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 9 min de lectura</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">CEAL-SM: el cuestionario de SUSESO que evalúa la salud mental</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            Qué mide, quién debe aplicarlo y cómo convertir los resultados en un plan de acción que la autoridad pueda fiscalizar.
          </p>
        </div>
      </section>

      <Breadcrumb items={breadcrumbItems} />

      <article className="py-16 md:py-20 bg-background">
        <div className="container mx-auto max-w-[800px] px-6">

          <div className="bg-accent/5 border-l-4 border-accent rounded-r-lg p-6 mb-10">
            <p className="text-lg font-medium text-foreground">
              <strong>En resumen:</strong> el CEAL-SM/SUSESO es el cuestionario oficial para medir los factores de riesgo psicosocial en el trabajo. Tiene 88 preguntas repartidas en 12 dimensiones y lo deben aplicar todas las empresas y organismos formalmente constituidos, sin importar el rubro ni el tamaño. No es una encuesta de clima: sus resultados se traducen en medidas que la mutualidad prescribe y que la autoridad fiscaliza.
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-foreground space-y-6">
            <h2 className="text-2xl font-bold text-primary">Qué es el CEAL-SM y a qué reemplazó</h2>
            <p>
              El Cuestionario de Evaluación del Ambiente Laboral – Salud Mental (CEAL-SM) es el instrumento de la Superintendencia de Seguridad Social para identificar y medir los factores de riesgo psicosocial en el trabajo. Está vigente desde el 1 de enero de 2023 y <strong>reemplazó al SUSESO ISTAS 21</strong>. El protocolo de vigilancia de riesgos psicosociales lo declara obligatorio, y el cuestionario solo se puede responder en línea, alojado en los servidores de SUSESO.
            </p>

            <h2 className="text-2xl font-bold text-primary">Qué mide: 12 dimensiones y 88 preguntas</h2>
            <p>
              La primera parte del cuestionario recoge datos demográficos (género, edad), de empleo (jornada, tipo de contrato, horas trabajadas, teletrabajo, satisfacción) y de salud (escala de salud mental, accidentes, dolor corporal, licencias médicas). La segunda parte mide los factores de riesgo en doce dimensiones:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Carga de trabajo y exigencias emocionales</li>
              <li>Desarrollo profesional, reconocimiento y claridad de rol</li>
              <li>Conflicto de rol y calidad del liderazgo</li>
              <li>Compañerismo e inseguridad sobre las condiciones de trabajo</li>
              <li>Equilibrio entre trabajo y vida privada</li>
              <li>Confianza y justicia organizacional</li>
              <li>Vulnerabilidad y violencia y acoso</li>
            </ul>
            <p>
              La dimensión de <strong>violencia y acoso</strong> es la que conecta este instrumento con la Ley Karin: permite detectar si en los últimos doce meses ocurrieron situaciones de acoso o violencia en el lugar de trabajo, y es la vía por la que la empresa puede anticiparse en lugar de reaccionar a una denuncia.
            </p>

            <h2 className="text-2xl font-bold text-primary">Quién debe aplicarlo</h2>
            <p>
              Todas las empresas, organismos públicos y privados que estén legal y formalmente constituidos, con independencia del rubro o sector. El protocolo no fija un umbral de trabajadores, así que la obligación alcanza también a empresas pequeñas. Para las unidades de menos de 10 trabajadores existe una pauta específica de evaluación de riesgo de acoso y violencia, porque no están obligadas a usar el CEAL-SM.
            </p>

            <h2 className="text-2xl font-bold text-primary">Cómo se aplica, paso a paso</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>Constituir el Comité de Aplicación</strong> con representación de la empresa y de los trabajadores.</li>
              <li><strong>Difundir y sensibilizar:</strong> explicar para qué sirve el cuestionario y garantizar que sea anónimo en el reporte.</li>
              <li><strong>Aplicar el CEAL-SM:</strong> el acceso se solicita al organismo administrador (mutualidad o ISL), que entrega el enlace al centro de trabajo.</li>
              <li><strong>Analizar resultados:</strong> se presentan en grupos de discusión con trabajadores, supervisores y directivos para diseñar las medidas.</li>
              <li><strong>Implementar el plan:</strong> cada medida con fecha y responsable.</li>
              <li><strong>Hacer seguimiento:</strong> verificar que las medidas se cumplieron y volver a medir cuando corresponda.</li>
            </ol>
            <p>
              Cuando una unidad arroja riesgo alto, el organismo administrador debe conducir los grupos de discusión, elaborar el informe y <strong>prescribir</strong> las intervenciones. Esa prescripción le da fuerza legal: deja de ser una recomendación y pasa a ser exigible.
            </p>

            <h2 className="text-2xl font-bold text-primary">Qué pasa si no se aplica</h2>
            <p>
              La fiscalización del protocolo corresponde al Ministerio de Salud, a través de las SEREMI, y a la Dirección del Trabajo. Una empresa sin evaluación psicosocial, o con una evaluación de papel sin plan de acción, queda expuesta a multas y, sobre todo, a que el riesgo se manifieste como licencia, rotación o una denuncia que no se pudo prevenir. Conviene tratar el CEAL-SM como lo que es: una medición con consecuencias operativas, no un trámite de fin de año.
            </p>
          </div>

          <div className="mt-12 bg-primary/5 rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold text-primary mb-4">¿Necesitas aplicar el CEAL-SM en tu empresa?</h3>
            <p className="text-muted-foreground mb-6">En BOSS Asesorías coordinamos la aplicación con tu mutualidad, analizamos los resultados y armamos el plan de acción con plazos y responsables.</p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/soluciones/bienestar-seguridad">Consultar por Bienestar Laboral →</Link>
            </Button>
          </div>

          <section className="mt-16">
            <h2 className="text-2xl font-bold text-primary mb-8">Preguntas Frecuentes sobre el CEAL-SM</h2>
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
              Cuestionario de evaluación del ambiente laboral – Salud Mental
            </a>{' '}
            — {SOURCE_NAME}.
          </p>

          <div className="mt-12 border-t border-border pt-8">
            <h3 className="text-lg font-semibold text-primary mb-4">Artículos Relacionados</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link href="/blog/ley-karin" className="block p-4 rounded-lg border border-border hover:border-accent transition-colors">
                <span className="font-semibold text-foreground hover:text-accent">Ley Karin: obligaciones para empresas →</span>
              </Link>
              <Link href="/blog/circular-suseso-mineria" className="block p-4 rounded-lg border border-border hover:border-accent transition-colors">
                <span className="font-semibold text-foreground hover:text-accent">Circular de SUSESO para minería →</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
