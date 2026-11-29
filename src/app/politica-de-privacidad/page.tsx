import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/breadcrumb';
import { pageSocial } from '@/lib/site';
import { POLITICA_VALIDADA } from '@/lib/politica-privacidad';

// Política de privacidad y cookies exigida por la Ley 21.719 (vigente desde el
// 1 de diciembre de 2026).
//
// Reglas de este archivo:
//   - No se inventa ni un dato. Todo lo que aparece aquí se puede comprobar en
//     el código: el formulario (src/app/actions.ts), la medición
//     (src/lib/analytics.ts y src/lib/consent.ts) y el hosted (Vercel).
//   - Lo que depende del cliente y no se puede verificar en el repositorio va
//     marcado con <Pendiente />, que en pantalla muestra «[VALIDAR] …». Al
//     confirmarlo hay que borrar la marca y escribir el dato real; la página no
//     debería publicarse con marcas visibles.
//   - Nada de promesas genéricas («cumplimos los más altos estándares»): solo
//     lo que el sitio hace de verdad.

const DESCRIPTION =
  'Qué datos personales tratamos, para qué, cuánto tiempo los guardamos, con quién los compartimos y cómo ejercer tus derechos según la Ley 21.719.';

export const metadata: Metadata = {
  title: 'Política de privacidad y cookies',
  description: DESCRIPTION,
  alternates: {
    canonical: '/politica-de-privacidad',
  },
  // Mientras queden marcas [VALIDAR] el documento no se indexa: una política a
  // medias en Google es peor que una que no aparece. El vínculo desde el banner
  // y el pie sigue funcionando (`follow: true`), así que la página se puede
  // leer y revisar sin entrar en el índice.
  robots: POLITICA_VALIDADA ? undefined : { index: false, follow: true },
  ...pageSocial('Política de privacidad y cookies', DESCRIPTION, '/politica-de-privacidad'),
};

const breadcrumbItems = [
  { label: 'Inicio', href: '/' },
  { label: 'Política de privacidad', href: '/politica-de-privacidad' },
];

/** Última revisión del documento. Actualizar a mano con cada cambio real. */
const ACTUALIZADO = '29 de noviembre de 2026';

/**
 * Marca de dato pendiente de confirmar por el cliente. Se renderiza como
 * «[VALIDAR] …»: si esta página llegara a producción con marcas visibles es
 * porque falta información que no se puede deducir del código.
 */
function Pendiente({ children }: { children: React.ReactNode }) {
  return (
    <span className="mx-0.5 inline-block rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 align-baseline text-xs font-semibold text-amber-900">
      [VALIDAR] {children}
    </span>
  );
}

function Seccion({
  id,
  titulo,
  children,
}: {
  id: string;
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-border pt-8">
      <h2 id={id} className="text-xl font-semibold text-primary sm:text-2xl">
        {titulo}
      </h2>
      <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">{children}</div>
    </section>
  );
}

export default function PoliticaDePrivacidadPage() {
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <article className="bg-background py-16 md:py-24">
        <div className="container mx-auto max-w-[820px] px-6">
          <header>
            <h1 className="text-3xl font-bold text-primary md:text-4xl">
              Política de privacidad y cookies
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Última actualización: {ACTUALIZADO}
            </p>
            <div className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              <strong className="font-semibold">Documento pendiente de cierre.</strong>{' '}
              Los datos que dependen de información que el cliente todavía no ha
              confirmado aparecen en el texto así:{' '}
              <Pendiente>lo que falta</Pendiente>. Mientras quede alguna marca, esta
              página se sirve con <code>noindex</code> y queda fuera del sitemap: se puede
              leer, pero Google no la guarda a medias.
            </div>
          </header>

          <div className="mt-10 space-y-8">
            <Seccion id="responsable" titulo="1. Quién es el responsable">
              <p>
                El responsable del tratamiento de tus datos es{' '}
                <strong className="text-foreground">BOSS ASESORÍAS</strong>, consultora
                de bienestar organizacional, salud ocupacional, gestión legal y
                tecnología, con atención remota en todo Chile y presencial en la Región
                de Valparaíso.
              </p>
              <p>
                <Pendiente>
                  razón social completa, RUT y domicilio comercial exacto
                </Pendiente>{' '}
                El sitio no publica la dirección exacta: se entrega al agendar una
                reunión. Si el domicilio de tratamiento debe aparecer aquí, hay que
                confirmarlo.
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>
                  Correo de contacto y de privacidad:{' '}
                  <a
                    href="mailto:contacto@bossasesorias.cl"
                    className="underline underline-offset-2 hover:text-accent"
                  >
                    contacto@bossasesorias.cl
                  </a>
                </li>
                <li>Teléfono: +56 9 9289 5726</li>
                <li>
                  <Pendiente>nombre y contacto del delegado de protección de datos</Pendiente>{' '}
                  La Ley 21.719 lo exige solo en ciertos casos; confirmar si aplica a esta
                  empresa.
                </li>
              </ul>
            </Seccion>

            <Seccion id="datos" titulo="2. Qué datos tratamos y de dónde salen">
              <p>
                <strong className="text-foreground">Formulario de contacto.</strong> Si
                escribes desde <Link href="/contacto" className="underline underline-offset-2 hover:text-accent">/contacto</Link>{' '}
                nos llegan el nombre, el correo electrónico, el teléfono (opcional) y el
                mensaje que escribes. El formulario no guarda nada en este sitio: la
                consulta se envía a Formspree, que la reenvía al correo de la empresa.
              </p>
              <p>
                <strong className="text-foreground">Medición de audiencia.</strong> Solo
                si aceptas las cookies, Google Analytics 4 registra las páginas que
                visitas, la duración de la visita, el tipo de dispositivo y navegador, el
                sitio desde el que llegaste y una ubicación aproximada. Ese registro se
                asocia a un identificador aleatorio guardado en tu navegador, no a tu
                nombre. Según Google, GA4 no almacena la dirección IP completa.
              </p>
              <p>
                <strong className="text-foreground">Enlaces a WhatsApp y correo.</strong>{' '}
                Los botones de WhatsApp y de correo abren servicios de terceros. Si los
                usas, el tratamiento de tus datos pasa a regirse por las políticas de
                WhatsApp (Meta) o de tu proveedor de correo.
              </p>
              <p>
                <strong className="text-foreground">No pedimos</strong> datos sensibles,
                datos financieros ni datos de salud de tus trabajadores en este sitio, y
                no hay cuentas de usuario, pagos ni boletín. Si nos escribes algo así en
                el mensaje del formulario, se tratará solo para responderte y no se
                reutilizará para otra finalidad. Las categorías especiales que aparezcan
                en una asesoría contratada se tratan fuera del sitio, bajo el contrato
                correspondiente.
              </p>
            </Seccion>

            <Seccion id="finalidad" titulo="3. Para qué usamos los datos y con qué base">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-foreground">Responder tu consulta</strong> y, si
                  lo pides, preparar una propuesta. Base: tu consentimiento al enviar el
                  formulario y la aplicación de medidas precontractuales a tu petición.
                </li>
                <li>
                  <strong className="text-foreground">Medir el uso del sitio</strong> para
                  saber qué contenidos se leen y mejorarlos. Base: tu consentimiento, que
                  puedes retirar en cualquier momento desde «Preferencias de cookies» en el
                  pie de página. Sin ese consentimiento no se carga ninguna herramienta de
                  medición ni se escribe ninguna cookie de Google.
                </li>
                <li>
                  <strong className="text-foreground">Mantener el sitio seguro y
                  operativo.</strong> Base: interés legítimo en prevenir abusos (por
                  ejemplo, el campo señuelo anti-spam del formulario).
                </li>
              </ul>
              <p>
                No usamos tus datos para publicidad, no hacemos perfilado comercial y no
                tomamos decisiones automatizadas que te afecten. Las señales de publicidad
                de Google (<code className="text-foreground">ad_storage</code>,{' '}
                <code className="text-foreground">ad_user_data</code>,{' '}
                <code className="text-foreground">ad_personalization</code>) permanecen
                denegadas incluso si aceptas la medición.
              </p>
            </Seccion>

            <Seccion id="cookies" titulo="4. Cookies y almacenamiento local">
              <p>
                No se instala ninguna cookie antes de que decidas. Al pulsar «Aceptar
                cookies» se cargan Google Analytics 4 y sus dos cookies; al pulsar
                «Rechazar» no se carga nada.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-sm">
                  <caption className="sr-only">
                    Cookies y almacenamiento que usa el sitio
                  </caption>
                  <thead>
                    <tr className="border-b border-border text-left text-foreground">
                      <th scope="col" className="py-2 pr-4 font-semibold">Nombre</th>
                      <th scope="col" className="py-2 pr-4 font-semibold">Para qué</th>
                      <th scope="col" className="py-2 pr-4 font-semibold">Duración</th>
                      <th scope="col" className="py-2 font-semibold">Cuándo</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border/60">
                      <td className="py-2 pr-4"><code>_ga</code></td>
                      <td className="py-2 pr-4">Distingue navegadores para contar visitas sin duplicarlas.</td>
                      <td className="py-2 pr-4">2 años</td>
                      <td className="py-2">Solo si aceptas</td>
                    </tr>
                    <tr className="border-b border-border/60">
                      <td className="py-2 pr-4"><code>_ga_BGV2NFRYG5</code></td>
                      <td className="py-2 pr-4">Mantiene el estado de la sesión de Analytics de este sitio.</td>
                      <td className="py-2 pr-4">2 años</td>
                      <td className="py-2">Solo si aceptas</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4"><code>boss-cookie-consent</code></td>
                      <td className="py-2 pr-4">
                        Guarda tu decisión para no volver a preguntarte en cada visita. Es
                        almacenamiento local del navegador, no una cookie de seguimiento, y
                        no se envía al servidor.
                      </td>
                      <td className="py-2 pr-4">Hasta que borres los datos del navegador</td>
                      <td className="py-2">Cuando eliges</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Si retiras el consentimiento, se borran en ese momento las cookies de
                Google que hubiera en tu navegador. Puedes cambiar de opinión tantas veces
                como quieras con «Preferencias de cookies», al pie de página.
              </p>
            </Seccion>

            <Seccion id="terceros" titulo="5. Con quién compartimos los datos">
              <p>
                No vendemos ni cedemos datos personales. Solo intervienen los proveedores
                necesarios para que el sitio funcione:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-foreground">Google Analytics 4</strong> (Google
                  LLC), solo con tu consentimiento, para la medición de audiencia. Google
                  es un proveedor con sede en Estados Unidos.
                </li>
                <li>
                  <strong className="text-foreground">Formspree</strong> (Formspree, Inc.),
                  para entregar por correo las consultas del formulario. Proveedor con sede
                  en Estados Unidos.
                </li>
                <li>
                  <strong className="text-foreground">Vercel</strong> (Vercel Inc.), que
                  aloja el sitio y registra datos técnicos de las peticiones (dirección IP,
                  fecha, página solicitada) en sus registros de servicio. Proveedor con
                  sede en Estados Unidos.
                </li>
              </ul>
              <p>
                <Pendiente>
                  contratos de encargo del tratamiento con cada proveedor y base de la
                  transferencia internacional (Ley 21.719, arts. 27 y siguientes)
                </Pendiente>{' '}
                Los tres son proveedores estándar del sitio, pero la empresa debe poder
                acreditar por escrito el instrumento que ampara cada transferencia.
              </p>
              <p>
                También podríamos entregar datos si una ley o una orden de un tribunal
                competente lo exige.
              </p>
            </Seccion>

            <Seccion id="conservacion" titulo="6. Cuánto tiempo los conservamos">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-foreground">Consultas del formulario:</strong>{' '}
                  <Pendiente>plazo de conservación de las consultas y del correo</Pendiente>{' '}
                  Hoy no hay un plazo definido por escrito; debe fijarse uno (por ejemplo,
                  el tiempo necesario para responder y, si no hay contratación, un máximo
                  de doce meses).
                </li>
                <li>
                  <strong className="text-foreground">Medición:</strong> las cookies de
                  Google duran 2 años desde tu última visita; si retiras el consentimiento
                  se borran de inmediato.
                </li>
                <li>
                  <strong className="text-foreground">Registros técnicos del hosting:</strong>{' '}
                  según los plazos de retención de Vercel, que no controlamos.
                </li>
                <li>
                  <strong className="text-foreground">Datos de clientes con contrato:</strong>{' '}
                  durante la relación y los plazos legales de conservación que
                  correspondan.
                </li>
              </ul>
            </Seccion>

            <Seccion id="derechos" titulo="7. Tus derechos">
              <p>
                La Ley 21.719 te reconoce, entre otros, los derechos de acceso,
                rectificación, supresión, oposición, portabilidad y bloqueo del
                tratamiento, y el derecho a retirar tu consentimiento en cualquier
                momento sin que ello afecte a la licitud del tratamiento anterior.
              </p>
              <p>
                Para ejercerlos, escríbenos a{' '}
                <a
                  href="mailto:contacto@bossasesorias.cl"
                  className="underline underline-offset-2 hover:text-accent"
                >
                  contacto@bossasesorias.cl
                </a>{' '}
                indicando qué derecho ejerces y los datos que permitan identificarte.{' '}
                <Pendiente>
                  plazo de respuesta y procedimiento interno de solicitudes
                </Pendiente>{' '}
                La ley fija plazos legales que la empresa debe confirmar y aplicar.
              </p>
              <p>
                Si consideras que no atendimos correctamente tu solicitud, puedes
                reclamar ante la Agencia de Protección de Datos Personales que crea la
                propia Ley 21.719.{' '}
                <Pendiente>fecha de entrada en funcionamiento de la Agencia</Pendiente>
              </p>
            </Seccion>

            <Seccion id="seguridad" titulo="8. Cómo protegemos los datos">
              <p>
                El sitio se sirve íntegramente por HTTPS y no mantiene una base de datos
                propia de visitantes: no hay cuentas ni almacenamiento de las consultas en
                este servidor. El formulario valida y limita la longitud de cada campo
                antes de enviar, y el servidor no registra en sus logs el nombre, el
                correo, el teléfono ni el mensaje de las consultas.
              </p>
              <p>
                Ningún sistema es infalible. Si ocurriera un incidente que afecte
                significativamente tus datos, se comunicaría a las personas afectadas y a
                la autoridad conforme a la ley.
              </p>
            </Seccion>

            <Seccion id="menores" titulo="9. Menores de edad">
              <p>
                El sitio está dirigido a empresas y personas adultas; no ofrece servicios a
                menores de edad ni recoge sus datos a sabiendas.{' '}
                <Pendiente>política aplicable si se detecta un dato de un menor</Pendiente>
              </p>
            </Seccion>

            <Seccion id="cambios" titulo="10. Cambios en esta política">
              <p>
                Si cambia el tratamiento —por ejemplo, al añadir una herramienta nueva— se
                actualizará esta página y la fecha del encabezado. Si el cambio obliga a
                pedir de nuevo el consentimiento, se pedirá antes de aplicar la nueva
                medición.
              </p>
              <p>
                Esta política se rige por la legislación chilena, en particular la Ley
                21.719 sobre protección de datos personales y la Ley 19.628 en lo que
                siga vigente.
              </p>
            </Seccion>
          </div>

          <footer className="mt-12 border-t border-border pt-8 text-sm text-muted-foreground">
            <p>
              ¿Dudas sobre tus datos? Escríbenos a{' '}
              <a
                href="mailto:contacto@bossasesorias.cl"
                className="underline underline-offset-2 hover:text-accent"
              >
                contacto@bossasesorias.cl
              </a>{' '}
              o vuelve a revisar tus preferencias con el botón «Preferencias de cookies» al
              pie de página.
            </p>
          </footer>
        </div>
      </article>
    </>
  );
}
