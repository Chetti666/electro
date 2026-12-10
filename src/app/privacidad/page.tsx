import Link from 'next/link';
import {
  ArrowLeft,
  Cookie,
  Lock,
  Mail,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { PRIVACY_POLICY_DATE, PRIVACY_POLICY_VERSION } from '@/lib/consent';
import CookieSettingsButton from '@/components/CookieSettingsButton';

const CONTACT_EMAIL = 'vmelectric2025@gmail.com';

const cookieRows = [
  {
    name: 'session_token',
    type: 'Propia · Necesaria',
    purpose: 'Mantiene tu sesión iniciada y protege el acceso al panel.',
    duration: '30 días',
  },
  {
    name: 'vmelectric:cookies:v1',
    type: 'Propia · Necesaria (localStorage)',
    purpose: 'Guarda tus preferencias de cookies para no volver a preguntarte.',
    duration: 'Hasta borrar los datos del navegador',
  },
  {
    name: 'vmelectric:privacidad:v1',
    type: 'Propia · Necesaria (localStorage)',
    purpose: 'Registra la versión de esta política que aceptaste y cuándo.',
    duration: 'Hasta borrar los datos del navegador',
  },
  {
    name: 'vmelectric:calc:*',
    type: 'Propia · Funcional (localStorage)',
    purpose: 'Conservan el formulario y el historial local de cálculos.',
    duration: 'Hasta 25 cálculos por herramienta',
  },
  {
    name: 'vmelectric:guia:*',
    type: 'Propia · Funcional (localStorage)',
    purpose: 'Recuerdan qué guías rápidas ya viste en cada calculadora.',
    duration: 'Hasta borrar los datos del navegador',
  },
  {
    name: '_ga, _ga_*',
    type: 'Tercero · Analítica (Google LLC)',
    purpose:
      'Mide páginas visitadas y uso de las calculadoras con Google Analytics 4. Solo se activa si autorizas cookies analíticas.',
    duration: 'Hasta 2 años',
  },
];

function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="rounded-xl p-6 scroll-mt-28"
      style={{
        background: 'var(--card-bg)',
        border: '1px solid var(--card-border)',
      }}
    >
      <h2
        className="text-xl md:text-2xl font-bold mb-4"
        style={{
          fontFamily: 'var(--font-rajdhani)',
          letterSpacing: '0.5px',
          color: 'var(--foreground)',
        }}
      >
        {title}
      </h2>
      <div
        className="space-y-3 text-sm leading-relaxed"
        style={{ color: 'var(--foreground-muted)' }}
      >
        {children}
      </div>
    </section>
  );
}

export default function PrivacidadPage() {
  return (
    <div className="page-container">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm transition-colors duration-200 hover:text-primary-light"
          style={{ color: 'var(--foreground-dim)' }}
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Volver al inicio
        </Link>

        <header className="space-y-4">
          <span
            className="inline-flex items-center gap-2 badge"
            style={{
              background: 'rgba(34, 197, 94, 0.12)',
              border: '1px solid rgba(34, 197, 94, 0.35)',
              color: 'var(--success)',
            }}
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            Vigente desde el {PRIVACY_POLICY_DATE}
          </span>

          <h1
            className="text-3xl md:text-4xl font-bold"
            style={{
              fontFamily: 'var(--font-rajdhani)',
              letterSpacing: '1px',
              color: 'var(--foreground)',
            }}
          >
            Política de Privacidad y Tratamiento de Datos Personales
          </h1>

          <p className="text-sm leading-relaxed" style={{ color: 'var(--foreground-muted)' }}>
            Versión {PRIVACY_POLICY_VERSION}. Esta política regula el tratamiento
            de datos personales que realiza VMElectric y aplica la Ley N° 21.719
            sobre protección de datos personales de Chile, publicada el 13 de
            diciembre de 2024 y vigente desde el 1 de diciembre de 2026.
          </p>
        </header>

        <Section title="1. Responsable del tratamiento">
          <p>
            El responsable de los datos personales es <strong>VMElectric</strong>,
            con domicilio en Santiago, Chile.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Correo de contacto y privacidad: {CONTACT_EMAIL}</li>
            <li>Teléfonos: +56 9 4038 1316 / +56 9 3303 8620</li>
          </ul>
        </Section>

        <Section title="2. Qué datos personales tratamos">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Datos de cuenta:</strong> nombre o razón social, correo
              electrónico, contraseña almacenada con hash bcrypt y fechas de
              creación y actualización.
            </li>
            <li>
              <strong>Actividad en la plataforma:</strong> cálculos guardados,
              informes generados, historial de cálculos y documentos que decidas
              almacenar en tu cuenta.
            </li>
            <li>
              <strong>Donaciones:</strong> monto, estado y número de orden
              entregados por Flow. No almacenamos números de tarjeta ni datos
              bancarios completos.
            </li>
            <li>
              <strong>Contacto:</strong> nombre, correo y mensaje cuando usas el
              formulario de contacto.
            </li>
            <li>
              <strong>Datos técnicos:</strong> cookie de sesión, rutas visitadas
              para medir el uso del sitio y registros de error del servidor.
            </li>
            <li>
              <strong>Imágenes y archivos:</strong> fotografías o documentos que
              subas para los informes o para el blog, almacenados como datos en
              la base de datos.
            </li>
          </ul>
          <p>
            No solicitamos datos sensibles (salud, origen étnico, opiniones
            políticas, datos biométricos) y te pedimos no incluirlos en los
            campos libres de la plataforma.
          </p>
        </Section>

        <Section title="3. Para qué usamos tus datos y base de licitud">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Crear y administrar tu cuenta</strong>, autenticarte y
              mostrarte tu historial: ejecución de la relación contractual.
            </li>
            <li>
              <strong>Generar, guardar y descargar cálculos e informes:</strong>{' '}
              ejecución del servicio que solicitas.
            </li>
            <li>
              <strong>Procesar donaciones y emitir el respaldo correspondiente:</strong>{' '}
              ejecución contractual y cumplimiento de obligaciones legales y
              tributarias.
            </li>
            <li>
              <strong>Responder consultas y solicitudes:</strong> tu
              consentimiento al enviar el formulario o interés legítimo en
              atender solicitudes.
            </li>
            <li>
              <strong>Medir el uso de las herramientas con Google Analytics:</strong>{' '}
              tu consentimiento, que puedes retirar en cualquier momento.
            </li>
            <li>
              <strong>Seguridad, prevención de abusos y mejora del servicio:</strong>{' '}
              interés legítimo, con datos agregados o disociados cuando sea
              posible.
            </li>
          </ul>
        </Section>

        <Section id="cookies" title="4. Cookies y tecnologías similares">
          <p>
            Usamos cookies y almacenamiento local del navegador. Las cookies
            necesarias permiten la sesión y la seguridad del sitio y no requieren
            autorización. Las cookies analíticas son opcionales y solo se activan
            si las autorizas en el aviso de cookies o en «Preferencias de
            cookies» del pie de página. No usamos cookies publicitarias.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse min-w-[560px]">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--card-border)' }}>
                  <th className="text-left py-2 pr-3 font-semibold" style={{ color: 'var(--foreground)' }}>
                    Nombre
                  </th>
                  <th className="text-left py-2 pr-3 font-semibold" style={{ color: 'var(--foreground)' }}>
                    Tipo
                  </th>
                  <th className="text-left py-2 pr-3 font-semibold" style={{ color: 'var(--foreground)' }}>
                    Finalidad
                  </th>
                  <th className="text-left py-2 font-semibold" style={{ color: 'var(--foreground)' }}>
                    Duración
                  </th>
                </tr>
              </thead>
              <tbody>
                {cookieRows.map((row) => (
                  <tr key={row.name} style={{ borderBottom: '1px solid var(--card-border)' }}>
                    <td className="py-2 pr-3 align-top font-mono text-[11px]">{row.name}</td>
                    <td className="py-2 pr-3 align-top">{row.type}</td>
                    <td className="py-2 pr-3 align-top">{row.purpose}</td>
                    <td className="py-2 align-top">{row.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Puedes eliminar las cookies y el almacenamiento local desde la
            configuración de tu navegador. Ten en cuenta que, si borras las
            cookies necesarias, se cerrará tu sesión y deberás iniciar sesión
            nuevamente.
          </p>
          <CookieSettingsButton label="Cambiar mis preferencias de cookies" />
        </Section>

        <Section title="5. Conservación de los datos">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Los datos de tu cuenta se conservan mientras la cuenta esté activa
              y hasta que solicites su eliminación.
            </li>
            <li>
              Los cálculos, informes y archivos se mantienen mientras no los
              borres desde tu panel o solicites la eliminación de la cuenta.
            </li>
            <li>
              Los registros de donaciones se conservan durante el plazo exigido
              por la normativa tributaria y contable.
            </li>
            <li>
              Las métricas de uso pueden conservarse de forma agregada o
              disociada, sin identificarte.
            </li>
          </ul>
        </Section>

        <Section title="6. Destinatarios y transferencias internacionales">
          <p>
            No vendemos ni arrendamos tus datos. Los compartimos únicamente con
            proveedores que prestan servicios necesarios para operar la
            plataforma:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Flow</strong>, para procesar donaciones y confirmar pagos.
            </li>
            <li>
              <strong>Google</strong> (Analytics, Drive y correo), solo con tu
              consentimiento para analítica o cuando tú decides subir un
              documento a tu Drive.
            </li>
            <li>
              <strong>Proveedores de hosting, base de datos y correo
              transaccional</strong>, que alojan la aplicación y envían
              notificaciones.
            </li>
            <li>
              <strong>Autoridades</strong>, cuando exista una obligación legal o
              una orden judicial.
            </li>
          </ul>
          <p>
            Algunos proveedores están ubicados fuera de Chile (por ejemplo,
            Estados Unidos). Estas transferencias se amparan en la ejecución del
            servicio, tu consentimiento o las garantías contractuales del
            proveedor, conforme al artículo 27 de la Ley N° 21.719.
          </p>
        </Section>

        <Section title="7. Tus derechos">
          <p>
            Como titular de los datos puedes ejercer, de forma gratuita, los
            siguientes derechos:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Acceso:</strong> conocer qué datos tratamos y de dónde los
              obtuvimos.
            </li>
            <li>
              <strong>Rectificación:</strong> corregir datos inexactos o
              incompletos.
            </li>
            <li>
              <strong>Supresión:</strong> pedir la eliminación de tus datos
              cuando ya no sean necesarios o retires tu consentimiento.
            </li>
            <li>
              <strong>Oposición:</strong> oponerte a tratamientos basados en
              interés legítimo o a decisiones individuales automatizadas.
            </li>
            <li>
              <strong>Portabilidad:</strong> recibir tus datos en un formato
              estructurado y de uso común.
            </li>
            <li>
              <strong>Revocación del consentimiento:</strong> retirar en
              cualquier momento la autorización de cookies analíticas desde
              «Preferencias de cookies».
            </li>
          </ul>
          <p>
            Para ejercerlos, escríbenos a {CONTACT_EMAIL} indicando tu nombre,
            el derecho que quieres ejercer y los antecedentes que permitan
            identificarte. Responderemos dentro del plazo legal. Si consideras
            que no atendimos tu solicitud correctamente, puedes reclamar ante la
            Agencia de Protección de Datos Personales de Chile.
          </p>
        </Section>

        <Section title="8. Seguridad de la información">
          <p>
            Aplicamos medidas técnicas y organizativas razonables: conexión
            cifrada mediante HTTPS, contraseñas almacenadas con bcrypt, cookie de
            sesión httpOnly y control de acceso por roles. Ningún sistema es
            completamente infalible, por lo que te recomendamos usar una
            contraseña única y no compartir tu sesión.
          </p>
        </Section>

        <Section title="9. Menores de edad">
          <p>
            La plataforma está dirigida a profesionales y personas mayores de
            edad. No recopilamos conscientemente datos de menores de 14 años. Si
            detectamos una cuenta en esa situación, la eliminaremos o pediremos
            la autorización de su representante legal.
          </p>
        </Section>

        <Section title="10. Cambios a esta política">
          <p>
            Podemos actualizar esta política para reflejar cambios legales o de
            funcionamiento. Publicaremos la nueva versión en esta misma página
            con su fecha de vigencia y, cuando el cambio sea sustancial, te
            avisaremos en el sitio o por correo. La versión vigente es la
            correspondiente al {PRIVACY_POLICY_DATE}.
          </p>
        </Section>

        <div
          className="rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          style={{
            background: 'rgba(37, 99, 235, 0.08)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
          }}
        >
          <div className="flex items-start gap-3">
            <Mail
              className="w-5 h-5 mt-0.5 shrink-0"
              style={{ color: 'var(--primary-light)' }}
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
                ¿Tienes dudas sobre tus datos?
              </p>
              <p className="text-sm" style={{ color: 'var(--foreground-muted)' }}>
                Escríbenos a {CONTACT_EMAIL} y te respondemos a la brevedad.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="btn btn-primary text-sm shrink-0"
            style={{ padding: '0.625rem 1.25rem' }}
          >
            Ir a contacto
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs" style={{ color: 'var(--foreground-dim)' }}>
          <span className="inline-flex items-center gap-1.5">
            <Scale className="w-4 h-4" aria-hidden="true" />
            Ley N° 21.719 · Chile
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Cookie className="w-4 h-4" aria-hidden="true" />
            <Link
              href="#cookies"
              className="underline underline-offset-2 hover:text-primary-light transition-colors duration-200"
            >
              Detalle de cookies
            </Link>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock className="w-4 h-4" aria-hidden="true" />
            Datos tratados con confidencialidad
          </span>
        </div>
      </div>
    </div>
  );
}
