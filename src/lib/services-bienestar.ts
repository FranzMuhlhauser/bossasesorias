/**
 * Nombres oficiales de los servicios de Bienestar y Seguridad.
 *
 * Fuente única: la usan la página /soluciones/bienestar-seguridad, las tarjetas
 * de /soluciones, la tarjeta de la portada y el selector de servicios del botón
 * flotante de WhatsApp. Si un nombre cambia, se cambia aquí y no en cada lista.
 *
 * El orden es el que publica la página de servicio.
 */
export const BIENESTAR = {
  prevencion: 'Asesoría en Prevención de Riesgos',
  evaluaciones: 'Evaluaciones de Puestos de Trabajo',
  saludMental: 'Protocolos de Salud Mental',
  bienestar: 'Bienestar Organizacional, Mediaciones y Negociación',
  protocolos: 'Implementación de Protocolos en Salud y Seguridad Laboral',
  ambientes: 'Evaluación de Ambientes de Trabajo (Ruido, Sílice, Gases, Solventes)',
  asbestos: 'Muestreo de Asbestos',
  auditorias: 'Auditorías en Salud y Seguridad Ocupacional',
  sistemas: 'Preparación y Actualización de Sistemas de Gestión',
  riohs: 'Confección de RIOHS',
  vigilancia: 'Vigilancia de la Salud',
} as const;

/**
 * «Confección de RIOHS» con la sigla desplegada. Es el mismo nombre oficial,
 * con el significado que se pide en la primera aparición de cada página, así
 * que todas las listas lo muestran igual.
 */
export const RIOHS_CON_SIGLA =
  'Confección de RIOHS (Reglamento Interno de Orden, Higiene y Seguridad)';

/** Los 11 servicios, en el orden de la página de servicio. */
export const BIENESTAR_SERVICIOS: readonly string[] = [
  BIENESTAR.prevencion,
  BIENESTAR.evaluaciones,
  BIENESTAR.saludMental,
  BIENESTAR.bienestar,
  BIENESTAR.protocolos,
  BIENESTAR.ambientes,
  BIENESTAR.asbestos,
  BIENESTAR.auditorias,
  BIENESTAR.sistemas,
  RIOHS_CON_SIGLA,
  BIENESTAR.vigilancia,
];

/**
 * Subconjunto que muestra la tarjeta de la portada: los mismos nombres y el
 * mismo orden, sin los servicios que esa tarjeta nunca listó.
 */
export const BIENESTAR_SERVICIOS_PORTADA: readonly string[] = [
  BIENESTAR.prevencion,
  BIENESTAR.evaluaciones,
  BIENESTAR.saludMental,
  BIENESTAR.ambientes,
  BIENESTAR.asbestos,
  BIENESTAR.auditorias,
  BIENESTAR.sistemas,
  BIENESTAR.vigilancia,
];
