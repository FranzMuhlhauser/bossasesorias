import { Metadata } from 'next';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft } from 'lucide-react';
import { Breadcrumb } from '@/components/breadcrumb';
import { jsonLdHtml, organizationRef } from '@/lib/schema';
import { pageSocial } from '@/lib/site';

// Título de 34 caracteres (con la plantilla «%s | BOSS» da 41) y descripción de
// 131. Es el nombre real del servicio que la página publica: clima, cambio,
// liderazgo, desempeño y desarrollo de talento. No es el servicio de
// capacitaciones (cursos), que no tiene contenido propio en el sitio todavía.
//
// TODO(cliente): la URL /soluciones/capacitaciones no coincide con el contenido
// de la página, que es «Cultura y Desarrollo Organizacional». Decisión
// pendiente: cuando exista una página real de capacitaciones, moverla a una
// ruta acorde (/soluciones/cultura-desarrollo) con redirección permanente 308
// desde esta URL, actualizando sitemap, llms.txt, RSS, enlaces internos y el
// @id del Service. Mientras no haya catálogo de cursos, esta URL se conserva
// para no romper los enlaces existentes ni el posicionamiento.
const TITLE = 'Cultura y Desarrollo Organizacional';
const DESCRIPTION =
  'Diagnóstico de clima, gestión del cambio, coaching directivo y evaluación 360° para el desarrollo del talento en tu empresa.';
const H1 = TITLE;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/soluciones/capacitaciones',
  },
  ...pageSocial(TITLE, DESCRIPTION, '/soluciones/capacitaciones'),
};

const serviceImage = PlaceHolderImages.find(p => p.id === 'courses-training');

const servicios = [
  {
    title: "Diagnóstico de Clima y Cultura",
    content: "Realizamos un análisis exhaustivo de las percepciones, valores y comportamientos que definen a tu organización. Identificamos brechas críticas para diseñar planes de acción que mejoren el compromiso y la productividad."
  },
  {
    title: "Gestión del Cambio Organizacional",
    content: "Acompañamos a las empresas en procesos de transformación, asegurando que las personas se adapten y adopten nuevas formas de trabajo. Minimizamos la resistencia y potenciamos la resiliencia del equipo."
  },
  {
    title: "Coaching Directivo y Liderazgo Estratégico",
    content: "Desarrollamos las habilidades críticas de los líderes para que inspiren, guíen y logren resultados excepcionales. Fomentamos un liderazgo consciente y alineado con el propósito organizacional."
  },
  {
    title: "Evaluación de Desempeño 360°",
    content: "Implementamos sistemas de medición integral que permiten identificar el impacto real de cada colaborador. Facilitamos el feedback constructivo y el diseño de planes de carrera personalizados."
  },
  {
    title: "Diseño y Rediseño de Estructuras",
    content: "Evaluamos y optimizamos el organigrama y los flujos de trabajo para asegurar una operación ágil. Eliminamos silos y mejoramos la comunicación interna."
  },
  {
    title: "Programas de Desarrollo de Talento",
    content: "Diseñamos rutas de aprendizaje y crecimiento para que tu equipo alcance su máximo potencial. Nos enfocamos en las competencias clave que tu empresa necesita para el futuro."
  }
];

const breadcrumbItems = [
  { label: 'Inicio', href: '/' },
  { label: 'Soluciones', href: '/soluciones' },
  { label: 'Cultura y Desarrollo', href: '/soluciones/capacitaciones' },
];

export default function CulturaPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.bossasesorias.cl/soluciones/capacitaciones#service",
    "name": H1,
    "url": "https://www.bossasesorias.cl/soluciones/capacitaciones",
    "provider": organizationRef,
    "areaServed": {
      "@type": "Country",
      "name": "Chile"
    },
    "description": "Servicios de diagnóstico de clima laboral, gestión del cambio, coaching directivo, evaluación de desempeño y desarrollo de talento para empresas en Chile.",
    "serviceType": "Consultoría en Cultura y Desarrollo Organizacional"
  };

  // Sin HowTo: los pasos de este proceso no se publican como lista visible en
  // la página, y Google exige que los pasos de un HowTo estén en el HTML.
  // Declararlos sin mostrarlos era un dato estructurado sin respaldo.

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <script id="service-ld-cultura" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(serviceJsonLd) }} />
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 text-white">
        <Image
          src="/images/curso-capacitacion-tecnologia-digital.webp"
          alt="Liderazgo y cultura organizacional"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="relative z-10 container mx-auto max-w-[1200px] px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">{H1}</h1>
          {/* Antes repetía el cierre del párrafo de la portada («…potenciar el
              talento… resultados sostenibles»). Ahora describe el trabajo con
              clima, liderazgo y cultura, sin prometer cursos. */}
          <p className="mt-4 max-w-2xl mx-auto text-lg text-white">
            Acompañamos los cambios de tu organización: medimos el clima, desarrollamos a tus líderes y alineamos la cultura con los objetivos del negocio.
          </p>
        </div>
      </section>

       <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto max-w-[1200px] px-6">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-3">
              <h2 className="text-3xl font-semibold text-primary mb-6">Nuestras Intervenciones</h2>
               <Accordion type="single" collapsible className="w-full">
                {servicios.map((servicio, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="text-left hover:no-underline font-semibold text-lg">{servicio.title}</AccordionTrigger>
                    <AccordionContent className="prose max-w-none text-muted-foreground">
                      <p>{servicio.content}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="lg:col-span-2 order-first lg:order-last">
              <div className="sticky top-28">
                {serviceImage && (
                  <div className="mb-8">
                    <Image
                      src={serviceImage.imageUrl}
                      alt={serviceImage.description}
                      data-ai-hint={serviceImage.imageHint}
                      width={800}
                      height={600}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="rounded-lg shadow-xl object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
                {/* «El ADN de tu Éxito» repetía la metáfora del hero de
                    /soluciones; aquí el panel explica cómo se trabaja. */}
                <h3 className="text-2xl font-semibold text-primary mb-4">Equipos que crecen, organizaciones que cambian</h3>
                <p className="text-muted-foreground mb-6">
                  El desarrollo del talento se sostiene en tres cosas que trabajamos contigo: un clima medido, líderes que acompañan y estructuras que sostienen el cambio.
                </p>
                <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold transition-transform hover:scale-105">
                  <Link href="/contacto">Consultar Asesoría en Cultura</Link>
                </Button>
                 <Button asChild variant="outline" size="lg" className="w-full mt-4">
                  <Link href="/soluciones"><ArrowLeft className="mr-2 h-4 w-4" /> Volver a Soluciones</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
