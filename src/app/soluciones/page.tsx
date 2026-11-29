import { Metadata } from 'next';
import Image from 'next/image';
import { Card } from "@/components/ui/card"
import { ShieldCheck, HeartPulse, Building, Microscope, Wrench, FileText, Handshake, Users, TestTube, Briefcase, Calculator, HandCoins, Check, Library, Bot, Code, MessageSquare, Computer, HardDrive, TrendingUp, UsersRound, Lightbulb, BarChart4, LayoutPanelLeft, HelpCircle, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from '@/components/breadcrumb';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { WhatsappCta } from '@/components/ui/whatsapp-cta';
import { SolucionesTabs } from '@/components/soluciones-tabs';
import { pageSocial } from '@/lib/site';
import { jsonLdHtml, organizationRef, websiteRef } from '@/lib/schema';
import { BIENESTAR, RIOHS_CON_SIGLA } from '@/lib/services-bienestar';

const TITLE = 'Soluciones: Bienestar, Legal y Tecnología';
const DESCRIPTION =
  'Explora nuestros servicios en seguridad laboral, gestión legal, tecnología y desarrollo de cultura organizacional en Chile.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: {
      canonical: '/soluciones',
    },
    ...pageSocial(TITLE, DESCRIPTION, '/soluciones'),
};

const bienestarServicios = [
    { icon: ShieldCheck, title: BIENESTAR.prevencion, description: "Análisis y estrategias para minimizar accidentes.", href: "/soluciones/bienestar-seguridad" },
    { icon: Users, title: BIENESTAR.evaluaciones, description: "Estudio ergonómico y psicosocial de cada rol.", href: "/soluciones/bienestar-seguridad" },
    { icon: HeartPulse, title: BIENESTAR.saludMental, description: "Programas de bienestar y manejo del estrés.", href: "/soluciones/bienestar-seguridad" },
    { icon: Handshake, title: BIENESTAR.bienestar, description: "Fomento de un clima laboral positivo y resolución de conflictos.", href: "/soluciones/bienestar-seguridad" },
    { icon: FileText, title: BIENESTAR.protocolos, description: "Adaptación a normativas de seguridad laboral.", href: "/soluciones/bienestar-seguridad" },
    { icon: Microscope, title: BIENESTAR.ambientes, description: "Medición de agentes como ruido, sílice, gases.", href: "/soluciones/bienestar-seguridad" },
    { icon: TestTube, title: "Muestreo de Asbestos", description: "Identificación y manejo seguro de materiales con asbesto.", href: "/soluciones/bienestar-seguridad" },
    { icon: Check, title: BIENESTAR.auditorias, description: "Revisión de cumplimiento y estándares.", href: "/soluciones/bienestar-seguridad" },
    { icon: Library, title: BIENESTAR.sistemas, description: "Preparación y actualización de normativas ISO.", href: "/soluciones/bienestar-seguridad" },
    { icon: FileText, title: RIOHS_CON_SIGLA, description: "Elaboración del reglamento interno de la empresa.", href: "/soluciones/bienestar-seguridad" },
    { icon: HeartPulse, title: BIENESTAR.vigilancia, description: "Exámenes preventivos y de seguimiento a trabajadores.", href: "/soluciones/bienestar-seguridad" },
];

const gestionServicios = [
    { icon: Users, title: "Análisis de Puestos de Trabajo", description: "Definición de roles, responsabilidades y competencias.", href: "/soluciones/gestion-legal" },
    { icon: Briefcase, title: "Redacción y Control de Contratos", description: "Gestión de contratos, anexos y documentación laboral.", href: "/soluciones/gestion-legal" },
    { icon: Calculator, title: "Cálculo de Remuneraciones", description: "Procesamiento de sueldos y salarios de forma precisa.", href: "/soluciones/gestion-legal" },
    { icon: HandCoins, title: "Pago de Cotizaciones Previsionales", description: "Gestión de pagos a AFP, Fonasa e Isapres.", href: "/soluciones/gestion-legal" },
    { icon: FileText, title: "Cálculo y Confección de Finiquitos", description: "Procesos de término de relación laboral en regla.", href: "/soluciones/gestion-legal" },
    { icon: Check, title: "Control Documental", description: "Organización y digitalización de documentos laborales.", href: "/soluciones/gestion-legal" },
    { icon: HandCoins, title: "Análisis de Remuneraciones", description: "Estudios de competitividad salarial.", href: "/soluciones/gestion-legal" },
    { icon: Calculator, title: "Impuestos Mensuales y Anuales", description: "Declaración y pago de impuestos de la empresa.", href: "/soluciones/gestion-legal" },
    { icon: Library, title: "Emisión de Informes", description: "Reportes de gestión para la toma de decisiones.", href: "/soluciones/gestion-legal" },
    { icon: Building, title: "Administración de Edificios y Condominios", description: "Gestión integral de comunidades.", href: "/soluciones/gestion-legal" },
];

const tecnologiaServicios = [
    { icon: Code, title: "Creación de Páginas Web a Medida", description: "Diseño y desarrollo de sitios web corporativos y e-commerce.", href: "/soluciones/tecnologia" },
    { icon: Bot, title: "Desarrollo de Aplicaciones Personalizadas", description: "Soluciones móviles y de escritorio para tus procesos.", href: "/soluciones/tecnologia" },
    { icon: Bot, title: "Integración de Soluciones con IA", description: "Automatización de tareas y análisis de datos con IA.", href: "/soluciones/tecnologia" },
    { icon: MessageSquare, title: "Community Manager", description: "Gestión de redes sociales y comunicación digital.", href: "/soluciones/tecnologia" },
    { icon: Computer, title: "Soporte Técnico Online y Remoto", description: "Asistencia para equipos y sistemas de tu empresa.", href: "/soluciones/tecnologia" },
    { icon: Wrench, title: "Formateo y Optimización de Equipos", description: "Mantenimiento para mejorar el rendimiento.", href: "/soluciones/tecnologia" },
    { icon: HardDrive, title: "Recuperación de Datos y Respaldos", description: "Soluciones para proteger y recuperar información crítica.", href: "/soluciones/tecnologia" },
];

const culturaServicios = [
    { icon: TrendingUp, title: "Diagnóstico de Clima y Cultura", description: "Análisis profundo del estado emocional y valórico de la empresa.", href: "/soluciones/capacitaciones" },
    { icon: UsersRound, title: "Plan de Transformación Cultural", description: "Alineación de comportamientos con los objetivos del negocio.", href: "/soluciones/capacitaciones" },
    { icon: Lightbulb, title: "Gestión del Cambio Organizacional", description: "Acompañamiento en procesos de transición y evolución.", href: "/soluciones/capacitaciones" },
    { icon: BarChart4, title: "Evaluación de Desempeño 360°", description: "Medición integral del impacto de cada colaborador.", href: "/soluciones/capacitaciones" },
    { icon: LayoutPanelLeft, title: "Diseño de Estructuras Eficientes", description: "Optimización de jerarquías y flujo de trabajo.", href: "/soluciones/capacitaciones" },
    { icon: Handshake, title: "Coaching Directivo y Liderazgo", description: "Desarrollo de habilidades críticas para la alta gerencia.", href: "/soluciones/capacitaciones" },
];

// Fuente única de las FAQ: alimenta a la vez el acordeón visible y el JSON-LD
// FAQPage, de modo que el texto que lee una persona y el que indexa un motor
// (o un asistente de IA) no puedan divergir.
const faqsSoluciones = [
    {
        question: '¿Cuál es la diferencia entre Bienestar Laboral y Cultura Organizacional?',
        answer: 'Bienestar Laboral se enfoca en seguridad física, salud ocupacional y cumplimiento normativo. Cultura Organizacional trabaja el clima laboral, liderazgo y desarrollo de talento. Ambas áreas se complementan para fortalecer tu empresa.',
    },
    {
        question: '¿Ofrecen servicios para empresas de todos los tamaños?',
        answer: 'Sí, desde pequeñas y medianas empresas hasta grandes corporaciones. Adaptamos cada solución al tamaño, industria y necesidades específicas de tu organización, con alcance nacional.',
    },
    {
        question: '¿Qué incluye una asesoría en gestión legal y administrativa?',
        answer: 'Incluye análisis de contratos, cálculo de remuneraciones, finiquitos, control documental, declaración de impuestos y administración de edificios. Te ayudamos a cumplir la normativa laboral chilena vigente.',
    },
    {
        question: '¿Cómo sé qué solución tecnológica necesita mi empresa?',
        answer: 'Realizamos un diagnóstico digital gratuito para evaluar tu infraestructura, identificar brechas de seguridad y productividad, y recomendarte la solución más adecuada: web, app, IA o ciberseguridad.',
    },
];

const breadcrumbItems = [
  { label: 'Inicio', href: '/' },
  { label: 'Soluciones', href: '/soluciones' },
];

// Enlace directo a la página de cada servicio. Las pestañas agrupan tarjetas
// que llevan a estas páginas, pero la cuarta solo se alcanzaba desde la pestaña
// de Cultura, así que no se veía como un servicio más. Esta fila deja las
// cuatro páginas al mismo nivel sin tocar el comportamiento de las pestañas
// (que siguen montadas y con sus anclas).
const paginasServicio = [
  { href: '/soluciones/bienestar-seguridad', label: 'Bienestar y Seguridad' },
  { href: '/soluciones/gestion-legal', label: 'Gestión Legal y Administrativa' },
  { href: '/soluciones/tecnologia', label: 'Soluciones Tecnológicas' },
  { href: '/soluciones/capacitaciones', label: 'Cultura y Desarrollo' },
];

type ServiceCard = {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
};

// Rejilla de tarjetas compartida por las cuatro secciones de las pestañas: el
// marcado vive en un solo sitio y cada panel solo aporta su lista.
function ServiceCards({ services }: { services: ServiceCard[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service, index) => (
        <Link key={index} href={service.href} className="h-full">
          <Card className="flex flex-col text-left p-6 border-l-4 border-accent h-full hover:shadow-md transition-shadow">
            <service.icon className="h-8 w-8 text-accent mb-4" />
            <h3 className="font-semibold text-lg text-foreground flex-grow">{service.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
          </Card>
        </Link>
      ))}
    </div>
  );
}

export default function SolucionesPage() {
  // La página reúne las cuatro líneas de servicio: se declara como
  // CollectionPage, enlazada por @id con el sitio y con la organización que
  // ya viven en el @graph del layout.
  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': 'https://www.bossasesorias.cl/soluciones#webpage',
    url: 'https://www.bossasesorias.cl/soluciones',
    name: 'Soluciones Estratégicas para Organizaciones',
    description: DESCRIPTION,
    inLanguage: 'es-CL',
    isPartOf: websiteRef,
    about: organizationRef,
    publisher: organizationRef,
  };

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <script
        id="soluciones-collection-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(collectionJsonLd) }}
      />
       <section className="relative flex items-center justify-center text-center text-white pt-32 pb-20 md:pt-40 md:pb-28">
        <Image
          src="/images/soluciones.webp"
          alt="Equipo trabajando en soluciones integrales"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="relative z-10 container mx-auto max-w-[1200px] px-6">
          <h1 className="text-4xl md:text-5xl font-bold">Soluciones Estratégicas para Organizaciones</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-white/90">
            Descubre servicios diseñados para fortalecer el ADN de tu empresa y proteger a tu equipo.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto max-w-[1200px] px-6">
          <SolucionesTabs
            panels={{
              bienestar: (
                <>
                  <div className="text-center mb-12">
                    <h2 className="text-3xl font-semibold text-primary">Bienestar Laboral & Seguridad</h2>
                    <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">Protegemos a las personas, reducimos riesgos y fortalecemos la cultura preventiva de tu empresa.</p>
                  </div>
                  <WhatsappCta />
                  <ServiceCards services={bienestarServicios} />
                </>
              ),
              gestion: (
                <>
                  <div className="text-center mb-12">
                    <h2 className="text-3xl font-semibold text-primary">Gestión Legal, Laboral & Administrativa</h2>
                    <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">Procesos claros, cumplimiento normativo y eficiencia operativa para tu organización.</p>
                  </div>
                  <WhatsappCta />
                  <ServiceCards services={gestionServicios} />
                </>
              ),
              tecnologia: (
                <>
                  <div className="text-center mb-12">
                    <h2 className="text-3xl font-semibold text-primary">Soluciones Tecnológicas Estratégicas</h2>
                    <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">Tecnología para proteger datos, mejorar productividad y asegurar la continuidad operativa de tu negocio.</p>
                  </div>
                  <WhatsappCta />
                  <ServiceCards services={tecnologiaServicios} />
                </>
              ),
              cultura: (
                <>
                  <div className="text-center mb-12">
                    <h2 className="text-3xl font-semibold text-primary">Cultura & Desarrollo Organizacional</h2>
                    <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">Alineamos el talento humano con el propósito de tu empresa para un crecimiento resiliente.</p>
                  </div>
                  <WhatsappCta />
                  <ServiceCards services={culturaServicios} />
                </>
              ),
            }}
          />

          <div className="mt-14 border-t border-border pt-8">
            <p className="text-sm font-semibold text-muted-foreground mb-4">
              Página de cada servicio
            </p>
            <div className="flex flex-wrap gap-3">
              {paginasServicio.map((pagina) => (
                <Button key={pagina.href} asChild variant="outline">
                  <Link href={pagina.href}>{pagina.label}</Link>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes (AEO/SEO) */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto max-w-[800px] px-6">
          <div className="text-center mb-12">
            <HelpCircle className="h-12 w-12 text-accent mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Preguntas Frecuentes sobre Soluciones</h2>
            <p className="mt-4 text-muted-foreground">Resolvemos tus dudas sobre nuestros servicios empresariales.</p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqsSoluciones.map((faq, index) => (
              <AccordionItem value={`faq-${index}`} key={index}>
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
      </section>

      <script
        id="soluciones-faq-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqsSoluciones.map((faq) => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
            }))
          })
        }}
      />
    </>
  );
}
