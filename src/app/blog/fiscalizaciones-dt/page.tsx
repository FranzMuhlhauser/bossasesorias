import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/breadcrumb';
import { Calendar, User, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { absoluteUrl, jsonLdHtml, organizationRef } from '@/lib/schema';
import { getArticleDates, getPost, type BlogPost } from '@/lib/blog-posts';
import { ogUrlFields } from '@/lib/site';

/**
 * Artículo en BORRADOR (`draft: true` en src/lib/blog-posts.ts).
 *
 * Mientras siga en borrador: la página existe para que el cliente la revise,
 * pero lleva noindex y queda fuera del sitemap, de /blog, del RSS y de llms.txt.
 *
 * Además, en PRODUCCIÓN responde 404 real: Vercel define `VERCEL_ENV` y solo
 * vale 'production' en el despliegue de producción; en `next dev` (sin la
 * variable) y en las previews de Vercel ('preview') la página sigue visible con
 * noindex para que el cliente la revise. La comprobación ocurre al construir,
 * igual que el resto del sitio estático: al quitar `draft` y desplegar, el 404
 * desaparece en el mismo build.
 *
 * Para publicarlo, cambia el indicador en la ficha; aquí no hay que tocar nada.
 *
 * Todo dato normativo de este texto está citado en la sección «Fuentes». No
 * añadir montos, cifras ni estadísticas que no vengan de una de esas fuentes.
 */

const SLUG = 'fiscalizaciones-dt';

/** Ficha obligatoria: si falta, el build falla en vez de publicar una página vacía. */
function requirePost(slug: string): BlogPost {
  const found = getPost(slug);
  if (!found) {
    throw new Error(`No existe la ficha del blog para «${slug}»`);
  }
  return found;
}

const post = requirePost(SLUG);
const isDraft = post.draft === true;
/**
 * Producción = el despliegue de producción de Vercel. `next dev` no define la
 * variable y las previews la reciben como 'preview', así que en ambos casos el
 * borrador se puede abrir para revisión.
 */
const isProduction = process.env.VERCEL_ENV === 'production';

/**
 * Título del documento, distinto del título del artículo.
 *
 * `post.title` (73 caracteres) se queda para el H1, el JSON-LD y las tarjetas
 * sociales, donde no hay límite. Con la plantilla «%s | BOSS» daba 80 en el
 * <title> y Google lo cortaba antes de «cómo prepararse». Este da 59.
 */
const TITLE = 'Fiscalizaciones de la Dirección del Trabajo en Chile';

export const metadata: Metadata = {
  title: TITLE,
  description: post.summary,
  alternates: {
    canonical: `/blog/${SLUG}`,
  },
  // Un borrador se puede abrir por URL, pero no debe indexarse ni seguir sus
  // enlaces: el cliente todavía tiene que revisarlo.
  robots: isDraft
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    ...ogUrlFields(`/blog/${SLUG}`),
    title: post.title,
    description: post.summary,
    type: 'article',
    // TODO(imagen): falta una imagen propia de fiscalizaciones. Se reutiliza el
    // recorte 1200×630 de la Ley de 40 Horas.
    images: [
      {
        url: '/images/og/news-40-hrs.jpg',
        width: 1200,
        height: 630,
        alt: 'Fiscalizaciones de la Dirección del Trabajo en empresas chilenas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: post.title,
    description: post.summary,
    images: [
      {
        url: '/images/og/news-40-hrs.jpg',
        alt: 'Fiscalizaciones de la Dirección del Trabajo en empresas chilenas',
      },
    ],
  },
};

const breadcrumbItems = [
  { label: 'Inicio', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'Fiscalizaciones DT', href: `/blog/${SLUG}` },
];

const faqs = [
  {
    question: '¿Puede la Dirección del Trabajo llegar sin avisar?',
    answer:
      'Sí. El Manual del Procedimiento de Fiscalización reconoce a los inspectores la facultad de visitar los lugares de trabajo a cualquier hora, incluso fuera de su territorio jurisdiccional, y de exigir las facilidades necesarias para cumplir su función, como el acceso a dependencias y conversaciones privadas con trabajadores. Impedir u obstaculizar esa visita está sancionado con multa, que puede duplicarse en caso de reincidencia.',
  },
  {
    question: '¿Qué implica legalmente no cumplir?',
    answer:
      'La infracción se sanciona con multas en unidades tributarias mensuales (UTM) cuyo rango depende del tamaño de la empresa y de la gravedad de la conducta: el artículo 506 del Código del Trabajo fija los rangos y el 506 quáter la clasificación en leves, graves y gravísimas. Además de la multa, el incumplimiento puede dar lugar a acciones judiciales de los trabajadores y a requerimientos de la propia Inspección.',
  },
  {
    question: '¿Cuánto plazo tengo para corregir o reclamar?',
    answer:
      'Depende del camino. En micro y pequeñas empresas, si la infracción no pone en riesgo inminente la seguridad o la salud, el inspector puede conceder al menos cinco días hábiles para cumplir (artículo 506 bis). Corregir dentro de los quince días hábiles siguientes a la notificación permite una rebaja de al menos el 50 % de la multa, o del 80 % en micro y pequeña empresa (artículo 511). La multa se puede reclamar ante el Juzgado de Letras del Trabajo dentro de quince días hábiles (artículo 503).',
  },
  {
    question: '¿Qué necesita la empresa de su parte para estar preparada?',
    answer:
      'Documentación al día y una persona responsable. En concreto: contratos de trabajo y anexos con las menciones del artículo 10 del Código del Trabajo, registro de asistencia y de jornada, comprobantes de pago de remuneraciones y cotizaciones, protocolo de prevención de acoso y violencia vigente y difundido, comité paritario constituido y registrado cuando corresponda, y los instrumentos de gestión preventiva del Decreto Supremo 44. También el correo electrónico registrado en el sitio de la Dirección del Trabajo, porque por ahí llegan las notificaciones.',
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
  headline: post.title,
  description: post.summary,
  image: absoluteUrl('/images/news-40-hrs.webp'),
  // Un borrador no declara fechas: la de publicación la confirma el cliente.
  ...(isDraft ? {} : getArticleDates(SLUG)),
  // Sin autor persona: el artículo se atribuye a la organización, que es la
  // única con datos verificables hoy (ver src/lib/authors.ts).
  author: organizationRef,
  publisher: organizationRef,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': `https://www.bossasesorias.cl/blog/${SLUG}`,
  },
  inLanguage: 'es-CL',
};

const fuentes = [
  {
    label: 'Código del Trabajo, artículos 505 a 515 (fiscalización, sanciones y plazos)',
    href: 'https://www.bcn.cl/leychile/navegar?idNorma=207436&idParte=8512393',
  },
  {
    label: 'Manual del Procedimiento de Fiscalización de la Dirección del Trabajo (Res. Ex. 1.241/2021)',
    href: 'https://www.dt.gob.cl/portal/1626/articles-121755_recurso_1.pdf',
  },
  {
    label: 'Ley 16.744, artículo 66 (Comités Paritarios de Higiene y Seguridad)',
    href: 'https://www.suseso.gob.cl/612/w3-article-40608.html',
  },
  {
    label: 'Decreto Supremo 44 de 2024 (gestión preventiva de riesgos laborales)',
    href: 'https://www.dt.gob.cl/portal/1626/w3-article-127643.html',
  },
  {
    label: 'Ley 21.643 (Ley Karin), artículos 211-A a 211-E',
    href: 'https://www.bcn.cl/leychile/navegar?idNorma=1200096',
  },
  {
    label: 'Dirección del Trabajo: registro del comité paritario',
    href: 'https://www.dt.gob.cl/portal/1626/w3-article-100392.html',
  },
];

export default function FiscalizacionesDtPage() {
  // Un borrador no se publica: en producción la URL responde 404 real, no un
  // 200 con noindex (Google la seguía descubriendo por enlaces internos).
  if (isDraft && isProduction) {
    notFound();
  }

  return (
    <>
      <script id="article-fiscalizaciones-json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(articleJsonLd) }} />
      <script id="faq-fiscalizaciones-json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd) }} />

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 text-white">
        <Image
          src="/images/news-40-hrs.webp"
          alt="Equipo revisando documentación laboral antes de una fiscalización"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="relative z-10 container mx-auto max-w-[800px] px-6">
          <div className="flex items-center gap-4 text-sm text-white/80 mb-4">
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {post.dateLabel}</span>
            <span className="flex items-center gap-1"><User className="h-4 w-4" /> BOSS Asesorías</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {post.readMinutes} min de lectura</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">{post.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">{post.summary}</p>
        </div>
      </section>

      <Breadcrumb items={breadcrumbItems} />

      <article className="py-16 md:py-20 bg-background">
        <div className="container mx-auto max-w-[800px] px-6">

          <div className="bg-accent/5 border-l-4 border-accent rounded-r-lg p-6 mb-10">
            <p className="text-lg font-medium text-foreground">
              <strong>En resumen:</strong> la Dirección del Trabajo fiscaliza el
              cumplimiento de la legislación laboral, previsional y de seguridad
              y salud en el trabajo (artículo 505 del Código del Trabajo). Puede
              visitar el lugar de trabajo sin aviso, exigir documentación y
              cursar multas en UTM que dependen del tamaño de la empresa y de la
              gravedad de la infracción. La mejor preparación no es discutir la
              multa después: es tener contratos, registros y prevención al día
              antes de la visita.
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-foreground space-y-6">
            <h2 className="text-2xl font-bold text-primary">¿Qué puede hacer un inspector de la Dirección del Trabajo?</h2>
            <p>
              La fiscalización del cumplimiento de la legislación laboral
              corresponde a la Dirección del Trabajo (DT), sin perjuicio de las
              facultades de otros servicios públicos (artículo 505 del{' '}
              <a className="underline underline-offset-2 hover:text-accent" href="https://www.bcn.cl/leychile/navegar?idNorma=207436&idParte=8512393" target="_blank" rel="noopener noreferrer">
                Código del Trabajo
              </a>
              ). El procedimiento se rige por una resolución del jefe del
              servicio (artículo 505-A) y se detalla en el{' '}
              <a className="underline underline-offset-2 hover:text-accent" href="https://www.dt.gob.cl/portal/1626/articles-121755_recurso_1.pdf" target="_blank" rel="noopener noreferrer">
                Manual del Procedimiento de Fiscalización
              </a>
              .
            </p>
            <p>
              Ese manual reconoce a los inspectores la facultad de <strong>visitar
              los lugares de trabajo a cualquier hora</strong>, incluso fuera de su
              territorio jurisdiccional, y de exigir las facilidades necesarias:
              acceso a dependencias, revisión de documentos y conversaciones
              privadas con las personas trabajadoras. Si se obstaculiza o impide
              la visita, el fiscalizado se expone a una multa que puede
              duplicarse en caso de reincidencia.
            </p>
            <p>
              A esto se suman dos facultades electrónicas que muchas empresas
              pasan por alto: la DT puede acceder en línea a la documentación
              laboral y de seguridad social obligatoria (artículo 514) y cada
              empleador debe mantener <strong>registrado un correo electrónico</strong> en
              el sitio del servicio (artículo 515). Las notificaciones llegan por
              ese correo y se entienden practicadas al tercer día hábil desde su
              envío (artículo 508), aunque nadie las haya abierto.
            </p>

            <h2 className="text-2xl font-bold text-primary">¿Qué materias revisa en una fiscalización?</h2>

            <h3 className="text-xl font-semibold text-primary">Contratos, jornada y registros</h3>
            <p>
              El contrato debe constar por escrito y contener, como mínimo, las
              menciones del artículo 10 del Código del Trabajo. La jornada y sus
              límites están en el artículo 22, y el control de asistencia en el
              artículo 33. Un anexo sin firmar, un turno que no coincide con el
              registro o un trabajador sin contrato escrito son hallazgos
              habituales y verificables en la misma visita.
            </p>

            <h3 className="text-xl font-semibold text-primary">Seguridad y salud en el trabajo</h3>
            <p>
              En empresas o faenas con más de 25 personas debe funcionar un
              Comité Paritario de Higiene y Seguridad (
              <a className="underline underline-offset-2 hover:text-accent" href="https://www.suseso.gob.cl/612/w3-article-40608.html" target="_blank" rel="noopener noreferrer">
                artículo 66 de la Ley 16.744
              </a>
              ), y su constitución se registra en el sitio de la DT dentro de los
              quince días hábiles siguientes a la elección de los representantes.
              Desde el 1 de febrero de 2025 rige además el{' '}
              <a className="underline underline-offset-2 hover:text-accent" href="https://www.dt.gob.cl/portal/1626/w3-article-127643.html" target="_blank" rel="noopener noreferrer">
                Decreto Supremo 44
              </a>
              , que ordena instrumentos concretos de gestión preventiva: matriz
              de identificación de peligros y evaluación de riesgos, programa de
              trabajo, formación, participación de las personas trabajadoras y
              reglamentos internos.
            </p>

            <h3 className="text-xl font-semibold text-primary">Acoso laboral y violencia en el trabajo</h3>
            <p>
              La{' '}
              <a className="underline underline-offset-2 hover:text-accent" href="https://www.bcn.cl/leychile/navegar?idNorma=1200096" target="_blank" rel="noopener noreferrer">
                Ley 21.643 (Ley Karin)
              </a>{' '}
              exige un protocolo de prevención del acoso sexual, laboral y la
              violencia, elaborado y puesto a disposición a través del organismo
              administrador de la Ley 16.744 (artículo 211-A), vigente desde el 1
              de agosto de 2024. Si llega una denuncia, la empresa debe investigar
              o remitir los antecedentes a la Inspección en el plazo de tres días
              (artículo 211-C), y aplicar las medidas o sanciones dentro de los
              quince días siguientes a recibir el informe (artículo 211-E).
            </p>

            <h2 className="text-2xl font-bold text-primary">¿Qué consecuencias tiene una infracción?</h2>
            <p>
              El artículo 506 del Código del Trabajo fija las multas en UTM según
              el tamaño de la empresa: de 1 a 5 UTM para la microempresa, de 1 a
              10 para la pequeña, de 2 a 40 para la mediana y de 3 a 60 para la
              gran empresa. Como la UTM se actualiza cada mes, el monto en pesos
              cambia; lo que no cambia es el rango legal aplicable. Dentro de ese
              rango, el artículo 506 quáter ordena clasificar la infracción como
              leve, grave o gravísima según su naturaleza, los derechos
              afectados, el número de trabajadores y la conducta del empleador.
            </p>
            <p>
              Hay tres plazos que conviene conocer antes de que llegue la
              resolución de multa. Primero, en micro y pequeñas empresas el
              inspector puede conceder al menos cinco días hábiles para cumplir,
              cuando la infracción no pone en riesgo inminente la seguridad o la
              salud (artículo 506 bis). Segundo, corregir dentro de los quince
              días hábiles siguientes a la notificación permite una rebaja de al
              menos el 50 % de la multa, o del 80 % en micro y pequeña empresa
              (artículo 511). Tercero, la multa se reclama ante el Juzgado de
              Letras del Trabajo dentro de quince días hábiles (artículo 503); en
              micro y pequeña empresa existe además la posibilidad de sustituirla
              por un programa de asistencia al cumplimiento o por capacitación,
              solicitándolo dentro de treinta días (artículo 506 ter).
            </p>

            <h2 className="text-2xl font-bold text-primary">¿Cómo prepararse antes de una fiscalización?</h2>
            <p>
              La preparación se puede ordenar en cinco frentes, y todos son
              verificables en una sola visita:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Carpeta documental:</strong> contratos y anexos firmados, registro de asistencia y de jornada, comprobantes de pago de remuneraciones y cotizaciones, finiquitos.</li>
              <li><strong>Prevención:</strong> matriz de riesgos y programa de trabajo del DS 44, comité paritario constituido y registrado, reglamento interno vigente.</li>
              <li><strong>Protocolo Ley Karin:</strong> elaborado con el organismo administrador, entregado a cada persona y con la capacitación registrada.</li>
              <li><strong>Datos de contacto:</strong> correo electrónico actualizado en el sitio de la DT, porque es la vía legal de notificación.</li>
              <li><strong>Un responsable:</strong> una persona que centralice lo que se entrega al inspector y deje constancia de lo solicitado y de lo entregado.</li>
            </ul>
            <p>
              Este trabajo se hace mejor antes de la visita. En BOSS Asesorías
              revisamos contratos y registros desde{' '}
              <Link className="underline underline-offset-2 hover:text-accent" href="/soluciones/gestion-legal">
                gestión legal y administrativa
              </Link>
              , y la parte preventiva —comité paritario, DS 44, protocolo de
              acoso— desde{' '}
              <Link className="underline underline-offset-2 hover:text-accent" href="/soluciones/bienestar-seguridad">
                bienestar laboral y seguridad ocupacional
              </Link>
              . Si el problema es que jefaturas y equipos no conocen el protocolo,
              el trabajo es de{' '}
              <Link className="underline underline-offset-2 hover:text-accent" href="/soluciones/capacitaciones">
                cultura y desarrollo organizacional
              </Link>
              .
            </p>
          </div>

          <div className="mt-12 bg-primary/5 rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold text-primary mb-4">¿Quieres revisar tu cumplimiento antes de una visita?</h3>
            <p className="text-muted-foreground mb-6">
              Hacemos una revisión documental y preventiva, identificamos brechas
              y dejamos un plan de corrección con plazos.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/contacto">Solicitar una revisión →</Link>
            </Button>
          </div>

          <section className="mt-16">
            <h2 className="text-2xl font-bold text-primary mb-8">Preguntas frecuentes sobre fiscalizaciones de la DT</h2>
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

          {/* Fuentes: cada afirmación normativa del artículo apunta aquí. */}
          <section className="mt-16 border-t border-border pt-8">
            <h2 className="text-lg font-semibold text-primary mb-4">Fuentes oficiales</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
              {fuentes.map((fuente) => (
                <li key={fuente.href}>
                  <a className="underline underline-offset-2 hover:text-accent" href={fuente.href} target="_blank" rel="noopener noreferrer">
                    {fuente.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              Texto informativo, no asesoría legal para un caso concreto. La
              aplicación de cada norma depende de los hechos y del tamaño de la
              empresa.
            </p>
          </section>

          <div className="mt-16 border-t border-border pt-8">
            <h3 className="text-lg font-semibold text-primary mb-4">Artículos Relacionados</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link href="/blog/ley-karin" className="block p-4 rounded-lg border border-border hover:border-accent transition-colors">
                <span className="font-semibold text-foreground hover:text-accent">Ley Karin: Obligaciones para Empresas →</span>
              </Link>
              <Link href="/blog/ley-40-horas" className="block p-4 rounded-lg border border-border hover:border-accent transition-colors">
                <span className="font-semibold text-foreground hover:text-accent">Ley de 40 Horas: Guía Completa →</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
