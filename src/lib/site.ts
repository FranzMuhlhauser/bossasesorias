// Título y descripción de la portada. Viven aquí —y no dentro de page.tsx— para
// que el layout pueda reutilizar exactamente los mismos textos en Open Graph y
// Twitter sin duplicar la cadena (era justo lo que desalineaba og/twitter con el
// <title> real).

// TODO(cliente): la redacción final del título puede variar si el cliente lo
// pide. Mantener el límite de 60 caracteres para que Google no lo recorte en
// los resultados. Esta es la versión abreviada del título elegido por el
// cliente («…Consultoría de Bienestar Organizacional y Gestión en Salud
// Ocupacional», 87 caracteres).
export const HOME_TITLE = 'BOSS Asesorías: Salud Ocupacional y Bienestar Organizacional';

// Máximo 155 caracteres, por el mismo motivo.
export const HOME_DESCRIPTION =
  'Consultoría de bienestar organizacional y gestión en salud ocupacional. Evaluamos con evidencias para gestionar con eficacia. Viña del Mar y todo Chile.';
