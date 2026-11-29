// Datos estructurados de la marca en un único @graph, inyectado una sola vez
// desde src/app/layout.tsx. Las páginas ya no repiten objetos Organization:
// apuntan al nodo con organizationRef.

/** Dominio canónico del sitio, sin barra final. */
export const SITE_URL = 'https://www.bossasesorias.cl';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * Referencia al nodo de la empresa del grafo global.
 * Se usa en publisher, provider, author y mainEntity.
 */
export const organizationRef = { '@id': ORGANIZATION_ID } as const;

/**
 * Referencia al nodo del sitio del grafo global. Se usa en `isPartOf` de las
 * páginas para enlazarlas con el WebSite sin volver a declararlo.
 */
export const websiteRef = { '@id': WEBSITE_ID } as const;

/**
 * Nodo de la empresa. Todos los datos provienen de la información publicada en
 * /contacto y /empresa/por-que-boss; no añadir campos sin respaldo real.
 */
export const organizationNode = {
  '@type': ['Organization', 'LocalBusiness'],
  '@id': ORGANIZATION_ID,
  name: 'BOSS Asesorías',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/images/logo_boss.webp`,
  },
  // `image` con URL absoluta del logo que ya se usa en el sitio. Google pide
  // una imagen de la entidad para las fichas de empresa; es el mismo archivo
  // que declara `logo`, no una imagen nueva.
  image: `${SITE_URL}/images/logo_boss.webp`,
  // El eje de la consultora es la salud ocupacional y el bienestar
  // organizacional; la gestión legal y la tecnología son complementos.
  description:
    'Consultora integral en salud ocupacional y bienestar organizacional, con gestión legal y soluciones tecnológicas como complemento para empresas en Chile.',
  slogan: 'Bienestar • Organización • Salud • Seguridad',
  // Año de inicio de actividades confirmado por el cliente.
  foundingDate: '2017',
  telephone: '+56992895726',
  email: 'contacto@bossasesorias.cl',
  // Teléfono y correo son los que se publican en /contacto y en llms.txt. No
  // hay línea de atención distinta por departamento, así que se declara un
  // único ContactPoint genérico.
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+56992895726',
    email: 'contacto@bossasesorias.cl',
    contactType: 'customer service',
    availableLanguage: 'Spanish',
    areaServed: 'CL',
  },
  priceRange: '$$',
  // Solo ciudad, región y país: la dirección exacta se entrega únicamente a
  // clientes con cita previa, así que no se publica en los datos estructurados.
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Viña del Mar',
    addressRegion: 'Valparaíso',
    addressCountry: 'CL',
  },
  // El horario es el que se publica en /contacto («Lunes a viernes, 09:00 a
  // 18:00, hora de Chile») y en llms.txt. Si el cliente cambia la atención,
  // hay que actualizar los tres sitios a la vez.
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  areaServed: {
    '@type': 'Country',
    name: 'Chile',
  },
  sameAs: [
    'https://www.facebook.com/BossAsesorias',
    'https://www.instagram.com/boss_asesorias/',
    'https://www.linkedin.com/in/boss-asesorias-8b9786118/',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios de Consultoría Empresarial',
    itemListElement: [
      'Bienestar Laboral y Seguridad Ocupacional',
      'Gestión Legal y Administrativa',
      'Soluciones Tecnológicas',
      'Cultura y Desarrollo Organizacional',
    ].map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
};

/** Nodo del sitio, enlazado con la empresa como publisher. */
export const websiteNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: 'BOSS Asesorías',
  inLanguage: 'es-CL',
  publisher: organizationRef,
};

/** @graph completo que se inyecta una sola vez en el layout raíz. */
export function getSiteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [organizationNode, websiteNode],
  };
}

/**
 * Convierte una ruta del proyecto ('/images/x.webp') en URL absoluta.
 * Google y los asistentes de IA esperan `image` con esquema y dominio; una
 * ruta relativa les impide resolver el recurso desde el JSON-LD.
 */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

/**
 * Serializa para un <script type="application/ld+json">.
 * El escape de `<` impide que un texto con `</script>` cierre la etiqueta.
 */
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
