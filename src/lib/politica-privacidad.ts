/**
 * Estado de la política de privacidad.
 *
 * Mientras falten datos que solo puede confirmar el cliente (razón social, RUT,
 * plazos de conservación, contratos de encargo…), la página:
 *   - responde con `noindex` para que Google no la guarde a medias, y
 *   - queda fuera de `sitemap.xml`.
 *
 * Esos pendientes no se muestran en la página; el listado vive en
 * `docs/registro-seo.md`.
 *
 * Cuando todos los datos estén confirmados y escritos en la página, poner esto
 * en `true`: la página pasa a indexable y entra al sitemap en el siguiente
 * build. No hay que tocar nada más.
 */
export const POLITICA_VALIDADA = false;
