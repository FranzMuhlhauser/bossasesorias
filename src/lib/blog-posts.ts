import { PlaceHolderImages } from '@/lib/placeholder-images';

/**
 * Fuente única de los artículos del blog.
 *
 * La usan tres sitios:
 *   1. La portada, en la sección "Perspectivas y Actualidad".
 *   2. El índice /blog (antes no existía: daba 404).
 *   3. El feed RSS (/rss.xml).
 *
 * Antes la lista estaba escrita a mano dentro de page.tsx. Para publicar un
 * artículo nuevo ahora basta con añadirlo aquí: aparece en los tres sitios.
 *
 * NOTA: las fechas coinciden con las que ya muestran las páginas de cada
 * artículo (15 de agosto de 2026) y con su `datePublished`.
 */
export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  /** Fecha de publicación en ISO, para el feed RSS. */
  date: string;
  /**
   * Fecha ISO (YYYY-MM-DD) de la última revisión REAL del artículo.
   * Alimenta `dateModified`; si no existe, se usa `date`. No la rellenes con la
   * fecha de publicación: repetir ambas dice "nunca se ha revisado".
   */
  updated?: string;
  /** La misma fecha como se muestra al visitante. */
  dateLabel: string;
  /** id dentro de PlaceHolderImages (los archivos de imagen del proyecto). */
  imageId: string;
  readMinutes: number;
  /**
   * BORRADOR. Mientras sea `true`:
   *   - la página existe (para que el cliente la revise), pero lleva `noindex`;
   *   - queda fuera del sitemap, de /blog, del RSS y de llms.txt, porque todos
   *     leen `publishedPosts` y no `blogPosts`;
   *   - la tarjeta de la portada no enlaza al artículo.
   *
   * PARA PUBLICARLO: cambia `draft: true` por `draft: false` (o borra la
   * propiedad), confirma antes la fecha con el cliente y crea una imagen propia
   * (hoy reutiliza la de la Ley de 40 Horas). No hay que tocar nada más: la
   * tarjeta de la portada y el ItemList de datos estructurados de la home usan
   * `getPublishedHref()`, así que empiezan a apuntar a /blog/fiscalizaciones-dt
   * en el mismo cambio, y el sitemap, /blog, el RSS y llms.txt lo incluyen
   * automáticamente en el siguiente build.
   */
  draft?: boolean;
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'ley-40-horas',
    title: 'Ley de 40 Horas en Chile 2026: Cómo Implementar las 42 Horas',
    summary:
      'Guía completa sobre la Ley 21.561: plazos, requisitos, impacto en ' +
      'remuneraciones y cómo preparar tu empresa para la reducción a 42 horas semanales.',
    date: '2026-08-15',
    dateLabel: '15 agosto 2026',
    imageId: 'news-1',
    readMinutes: 10,
  },
  {
    slug: 'ley-karin',
    title: 'Ley Karin: Obligaciones para Empresas en Chile',
    summary:
      'Todo lo que necesitas saber sobre la Ley 21.643: protocolos de salud ' +
      'mental, prevención de acoso laboral y obligaciones para empresas chilenas.',
    date: '2026-08-15',
    dateLabel: '15 agosto 2026',
    imageId: 'news-2',
    readMinutes: 9,
  },
  {
    slug: 'ciberseguridad-chile',
    title: 'Ciberseguridad en Chile 2026: Ley Marco y Obligaciones',
    summary:
      'La Ley 21.663 obliga a implementar planes de seguridad y reportar ' +
      'incidentes. Conoce cómo proteger tu empresa de ataques ransomware.',
    date: '2026-08-15',
    dateLabel: '15 agosto 2026',
    imageId: 'news-3',
    readMinutes: 8,
  },
  {
    slug: 'ia-cultura-organizacional',
    title: 'IA y Cultura Organizacional: Cómo Transformar tu Empresa',
    // El resumen anterior prometía «casos de éxito en Chile» que el artículo
    // no trae (habla de sectores, sin nombrar empresas). La tarjeta de /blog,
    // el RSS y el JSON-LD lo repiten, así que el texto se ajusta a lo que la
    // página sí entrega.
    summary:
      'Cómo integrar inteligencia artificial en la cultura de tu empresa: qué ' +
      'cambia en los roles, cómo reducir la resistencia del equipo y qué medir.',
    date: '2026-08-15',
    dateLabel: '15 agosto 2026',
    imageId: 'news-4',
    readMinutes: 7,
  },
  {
    slug: 'multas-registro-jornada',
    title: 'Registrar mal la jornada: la multa laboral más frecuente en Chile',
    summary:
      'El 44% de las multas ejecutoriadas de la DT desde 2021 es por fallas en el ' +
      'registro de asistencia. Qué revisa la fiscalización y cómo auditarse a tiempo.',
    date: '2026-11-29',
    dateLabel: '29 noviembre 2026',
    imageId: 'news-multas-40-horas',
    readMinutes: 8,
  },
  {
    slug: 'ceal-sm-suseso',
    title: 'CEAL-SM: el cuestionario de SUSESO que evalúa la salud mental',
    summary:
      'El protocolo de riesgos psicosociales exige medir con el CEAL-SM. Qué mide, ' +
      'quién debe aplicarlo y cómo convertir los resultados en un plan exigible.',
    date: '2026-11-29',
    dateLabel: '29 noviembre 2026',
    imageId: 'news-ceal-sm',
    readMinutes: 9,
  },
  {
    slug: 'circular-suseso-mineria',
    title: 'Circular de SUSESO para faenas mineras: qué se exigirá',
    summary:
      'La propuesta de circular exige localización en minas subterráneas, dos vías '
      + 'alternativas de comunicación y planes de asistencia técnica permanentes.',
    date: '2026-11-29',
    dateLabel: '29 noviembre 2026',
    imageId: 'news-circular-mineria',
    readMinutes: 7,
  },
  {
    slug: 'ia-prevencion-accidentes-laborales',
    title: 'IA para prevenir accidentes laborales: qué llevó Chile a APEC',
    summary:
      'Chile expuso en APEC el uso de analítica y sensores para anticipar riesgos. ' +
      'Qué tecnologías se están probando y cómo pilotarlas en una pyme.',
    date: '2026-11-29',
    dateLabel: '29 noviembre 2026',
    imageId: 'news-ia-accidentes',
    readMinutes: 8,
  },
  {
    slug: 'fiscalizaciones-dt',
    title: 'Fiscalizaciones de la Dirección del Trabajo: qué revisa y cómo prepararse',
    // 191 → 138 caracteres: el resumen se usa como <meta description>, y con
    // 191 se habría cortado en los resultados al publicar el borrador. Se cae
    // «qué revisa y cómo prepararse» del cierre (ya está en el título) y se
    // conservan los dos datos que sostienen la página: la visita sin aviso y
    // las materias que se revisan. Sin datos nuevos.
    summary:
      'La Dirección del Trabajo puede visitar tu empresa sin aviso previo y revisar ' +
      'contratos, jornada y seguridad. Qué revisa y cómo prepararse.',
    // TODO(cliente): fecha provisional hasta que el cliente confirme la de
    // publicación. Mientras el artículo sea borrador no se usa en el sitemap
    // ni en el RSS, y su JSON-LD no declara datePublished.
    date: '2026-11-27',
    dateLabel: 'Fecha por confirmar',
    // TODO(imagen): reutiliza la foto de la Ley de 40 Horas. Falta una imagen
    // propia de fiscalizaciones para la cabecera y para el recorte social
    // 1200×630 (hoy se usa /images/og/news-40-hrs.jpg).
    imageId: 'news-1',
    readMinutes: 9,
    draft: true,
  },
];

/**
 * Fechas del JSON-LD de un artículo.
 *
 * `dateModified` solo se declara cuando hay una revisión real registrada en
 * `updated`. Antes caía en la de publicación, y con las dos fechas idénticas el
 * dato no aportaba nada: dos fechas iguales dicen «nunca se ha revisado». Si no
 * hay revisión, el campo se omite (JSON.stringify descarta `undefined`), que es
 * más honesto que repetir `datePublished`.
 */
export function getArticleDates(slug: string) {
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    throw new Error(`getArticleDates: no existe el artículo «${slug}»`);
  }
  // La hora es fija: las fechas de este blog son días, no marcas de tiempo.
  const time = 'T10:00:00Z';
  return {
    datePublished: `${post.date}${time}`,
    dateModified: post.updated ? `${post.updated}${time}` : undefined,
  };
}

/**
 * Artículos publicables: la única lista que deben usar el sitemap, /blog, el
 * RSS, llms.txt y cualquier listado. `blogPosts` incluye los borradores y solo
 * sirve para encontrarlos por slug.
 */
export const publishedPosts = blogPosts.filter((post) => !post.draft);

/** El artículo con ese slug, esté publicado o en borrador. */
export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

/**
 * URL del artículo solo si ya está publicado. Devuelve undefined en borrador,
 * así que quien la use (la tarjeta de la portada) no enlaza a un borrador y
 * empieza a enlazarlo en el momento en que se quite `draft`.
 */
export function getPublishedHref(slug: string): string | undefined {
  const post = getPost(slug);
  return post && !post.draft ? `/blog/${post.slug}` : undefined;
}

/** Los artículos publicados con la imagen ya resuelta, listos para pintar. */
export const blogPostsWithImage = publishedPosts.map((post) => ({
  ...post,
  href: `/blog/${post.slug}`,
  image: PlaceHolderImages.find((img) => img.id === post.imageId),
}));
