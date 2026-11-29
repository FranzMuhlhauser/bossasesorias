import { PlaceHolderImages } from '@/lib/placeholder-images';
import { getPublishedHref } from '@/lib/blog-posts';

/**
 * Noticias para la portada (Home) — SEPARADAS del blog.
 *
 * La usan solo la sección "Perspectivas y Actualidad" de la home.
 * Cada noticia TIENE QUE linkar a un servicio de BOSS (serviceLink).
 * Opcionalmente puede linkar a un artículo del blog (blogLink).
 *
 * Para publicar una noticia nueva:
 *   1. Añádela a este array.
 *   2. Si necesita imagen nueva, agrégala a placeholder-images.json.
 *   3. La home la muestra automáticamente (máx. 4).
 *
 * `sourceUrl` y `sourceName` se muestran en la tarjeta como «Fuente: …», para
 * que cualquiera pueda comprobar el dato original: es la señal de confianza que
 * leen Google y los motores de respuesta (GEO/AEO). Son las URLs de la noticia
 * original, no las de Google News (esas venían recortadas y devuelven 400).
 */

export type HomeNews = {
  id: string;
  title: string;
  summary: string;
  /** id dentro de PlaceHolderImages (los archivos de imagen del proyecto). */
  imageId: string;
  /** URL de la noticia original, la que se enlaza como fuente. */
  sourceUrl: string;
  /** Medio que publicó la noticia, tal como se muestra: «CNN Chile». */
  sourceName: string;
  /** Si existe artículo en el blog, su href (ej: /blog/ley-40-horas). */
  blogLink?: string;
  /** Servicio BOSS que ayuda con este tema (OBLIGATORIO). */
  serviceLink: {
    /** href del servicio (ej: /soluciones/gestion-legal) */
    href: string;
  };
  /** Fecha de la noticia (ISO). */
  date: string;
  /** Cuándo se publicó en BOSS (ISO). */
  publishedAt: string;
};

/** Las 4 noticias actuales para la home. */
export const homeNews: HomeNews[] = [
  {
    id: 'ley-karin-sodexo',
    title: 'Ley Karin: tribunal confirma multa de 60 UTM a Sodexo por no derivar una denuncia',
    summary:
      'El Juzgado de Letras del Trabajo de Iquique mantuvo la sanción: el empleador no puede filtrar una denuncia de acoso, debe remitirla a la Inspección en 3 días.',
    imageId: 'news-2',
    sourceUrl:
      'https://www.cnnchile.com/pais/ley-karin-justicia-mantiene-multa-de-mas-de-4-millones-contra-sodexo-por-no-remitir-denuncia-de-acoso-laboral-contra-gerente',
    sourceName: 'CNN Chile',
    blogLink: '/blog/ley-karin',
    serviceLink: {
      href: '/soluciones/bienestar-seguridad',
    },
    date: '2026-11-18',
    publishedAt: '2026-11-18T10:00:00Z',
  },
  {
    id: 'ciberseguridad-compliance',
    title: 'Solo el 20% de las empresas chilenas tiene políticas formales de ciberseguridad',
    summary:
      'El primer Indicador de Compliance Empresarial de la CCS y Defontana midió la brecha: a casi el 60% de las empresas le falta un encargado de compliance.',
    imageId: 'news-3',
    sourceUrl:
      'https://portalerp.com/cl/articulo/solo-el-20-de-las-empresas-chilenas-cuenta-con-politicas-formales-de-ciberseguridad',
    sourceName: 'Portal ERP',
    blogLink: '/blog/ciberseguridad-chile',
    serviceLink: {
      href: '/soluciones/tecnologia',
    },
    date: '2026-11-18',
    publishedAt: '2026-11-18T10:00:00Z',
  },
  {
    id: 'ley-40-horas-2028',
    title: 'Ley 40 horas: la última rebaja llega en abril de 2028 y no alcanza a todos',
    summary:
      'La jornada baja de 42 a 40 horas el 26 de abril de 2028. Quedan fuera gerentes y quienes trabajan sin fiscalización inmediata (artículo 22).',
    imageId: 'news-1',
    sourceUrl:
      'https://elpais.com/chile/2026-11-10/ley-de-40-horas-en-chile-cuando-es-la-proxima-reduccion-en-la-jornada-laboral-y-que-trabajadores-quedan-excluidos.html',
    sourceName: 'EL PAÍS',
    blogLink: '/blog/ley-40-horas',
    serviceLink: {
      href: '/soluciones/gestion-legal',
    },
    date: '2026-11-10',
    publishedAt: '2026-11-10T10:00:00Z',
  },
  {
    id: 'ia-accidentes-apec',
    title: 'Chile lleva a APEC la IA como herramienta para prevenir accidentes laborales',
    summary:
      'La Subsecretaría de Previsión Social expuso en China Taipéi cómo la analítica y los sensores permiten anticipar riesgos antes de que ocurra el accidente.',
    imageId: 'news-4',
    sourceUrl:
      'https://previsionsocial.gob.cl/chile-participa-en-encuentro-apec-sobre-uso-de-inteligencia-artificial-para-prevenir-accidentes-laborales',
    sourceName: 'Subsecretaría de Previsión Social',
    blogLink: getPublishedHref('ia-prevencion-accidentes-laborales'),
    serviceLink: {
      href: '/soluciones/bienestar-seguridad',
    },
    date: '2026-11-06',
    publishedAt: '2026-11-06T10:00:00Z',
  },
];

/** Las mismas noticias con la imagen ya resuelta, listas para pintar. */
export const homeNewsWithImage = homeNews.map((news) => ({
  ...news,
  image: PlaceHolderImages.find((img) => img.id === news.imageId),
}));
