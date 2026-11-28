// Título y descripción de la portada. Viven aquí —y no dentro de page.tsx— para
// que el layout pueda reutilizar exactamente los mismos textos en Open Graph y
// Twitter sin duplicar la cadena (era justo lo que desalineaba og/twitter con el
// <title> real).

import type { Metadata } from 'next';
import { absoluteUrl } from '@/lib/schema';

// TODO(cliente): la redacción final del título puede variar si el cliente lo
// pide. Mantener el límite de 60 caracteres para que Google no lo recorte en
// los resultados. Esta es la versión abreviada del título elegido por el
// cliente («…Consultoría de Bienestar Organizacional y Gestión en Salud
// Ocupacional», 87 caracteres).
export const HOME_TITLE = 'BOSS Asesorías: Salud Ocupacional y Bienestar Organizacional';

// Máximo 155 caracteres, por el mismo motivo.
export const HOME_DESCRIPTION =
  'Consultoría de bienestar organizacional y gestión en salud ocupacional. Evaluamos con evidencias para gestionar con eficacia. Viña del Mar y todo Chile.';

// El dominio y `absoluteUrl` ya viven en src/lib/schema.ts: aquí solo se
// reutilizan para construir las URLs sociales de cada página.

/** Nombre social del sitio (og:site_name). */
export const SITE_NAME = 'BOSS ASESORÍAS';

/**
 * Imagen social compartida del sitio (los archivos de convención
 * src/app/opengraph-image.png y src/app/twitter-image.png, 1200×630).
 *
 * El `alt` debe coincidir con src/app/opengraph-image.alt.txt y
 * src/app/twitter-image.alt.txt, que es el que Next aplica a la portada: si se
 * cambia uno, hay que cambiar los tres.
 *
 * Se declara aquí porque al sustituir el `openGraph` de la portada por el de la
 * página también se caían sus imágenes: sin este bloque las tarjetas sociales
 * de las páginas interiores salían sin imagen.
 */
export const SOCIAL_IMAGE_ALT =
  'BOSS Asesorías — salud ocupacional y bienestar organizacional para empresas en Chile';

export const SOCIAL_IMAGE = {
  url: absoluteUrl('/opengraph-image.png'),
  width: 1200,
  height: 630,
  alt: SOCIAL_IMAGE_ALT,
} as const;

/**
 * Campos comunes de `og:url` de una ruta. Los artículos del blog los usan
 * directamente porque su `openGraph` es de tipo `article` y lleva imagen propia.
 */
export function ogUrlFields(path: string) {
  return {
    url: absoluteUrl(path),
    siteName: SITE_NAME,
    locale: 'es_CL',
  } as const;
}

/**
 * Bloques `openGraph` y `twitter` de una página, a partir de su title y su
 * description. Next.js **no** fusiona en profundidad los metadatos del layout
 * con los de la página: si una página define `openGraph`, sustituye al de la
 * portada entero. Sin este helper cada página se quedaba con `og:url` de la
 * home y todas las tarjetas sociales apuntaban a la raíz.
 *
 * Uso: `...pageSocial(TITLE, DESCRIPTION, '/ruta')` dentro de `metadata`.
 * Los artículos del blog lo declaran a mano para poder añadir `type: 'article'`
 * y su imagen social propia.
 */
export function pageSocial(
  title: string,
  description: string,
  path: string,
): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      title,
      description,
      ...ogUrlFields(path),
      images: [SOCIAL_IMAGE],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: SOCIAL_IMAGE.url, alt: SOCIAL_IMAGE.alt }],
    },
  };
}
