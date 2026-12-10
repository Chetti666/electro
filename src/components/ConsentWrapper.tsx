'use client';

import Link from 'next/link';
import { Cookie, Lock, ShieldCheck } from 'lucide-react';
import { PRIVACY_POLICY_DATE, PRIVACY_POLICY_PATH } from '@/lib/consent';

interface ConsentWrapperProps {
  accepted: boolean;
  onAcceptedChange: (value: boolean) => void;
  analyticsCookies: boolean;
  onAnalyticsCookiesChange: (value: boolean) => void;
}

/**
 * Bloque de consentimiento para la vista de registro: envuelve la aceptación
 * obligatoria de la política de privacidad (Ley 21.719) y la autorización
 * opcional de cookies analíticas.
 */
export default function ConsentWrapper({
  accepted,
  onAcceptedChange,
  analyticsCookies,
  onAnalyticsCookiesChange,
}: ConsentWrapperProps) {
  return (
    <section
      aria-labelledby="consent-title"
      className="rounded-xl p-4 space-y-3"
      style={{
        background: 'rgba(37, 99, 235, 0.06)',
        border: '1px solid rgba(59, 130, 246, 0.28)',
      }}
    >
      <div className="flex items-center gap-2">
        <ShieldCheck
          className="w-4 h-4 shrink-0"
          style={{ color: 'var(--primary-light)' }}
          aria-hidden="true"
        />
        <h2
          id="consent-title"
          className="text-sm font-semibold"
          style={{
            fontFamily: 'var(--font-rajdhani)',
            letterSpacing: '0.5px',
            color: 'var(--foreground)',
          }}
        >
          Privacidad y cookies
        </h2>
      </div>

      <label
        htmlFor="signupPrivacy"
        className="flex items-start gap-2.5 text-sm leading-relaxed"
        style={{ color: 'var(--foreground-muted)' }}
      >
        <input
          id="signupPrivacy"
          type="checkbox"
          checked={accepted}
          onChange={(event) => onAcceptedChange(event.target.checked)}
          className="mt-1 shrink-0"
          style={{ accentColor: 'var(--primary)' }}
          aria-describedby="signupPrivacyHelp"
          required
        />
        <span>
          He leído y acepto la{' '}
          <Link
            href={PRIVACY_POLICY_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: 'var(--primary-light)' }}
          >
            Política de Privacidad
          </Link>{' '}
          (versión del {PRIVACY_POLICY_DATE}) y autorizo el tratamiento de mis
          datos personales para crear y administrar mi cuenta, conforme a la
          Ley N° 21.719.
        </span>
      </label>

      <label
        htmlFor="signupAnalyticsCookies"
        className="flex items-start gap-2.5 text-sm leading-relaxed"
        style={{ color: 'var(--foreground-muted)' }}
      >
        <input
          id="signupAnalyticsCookies"
          type="checkbox"
          checked={analyticsCookies}
          onChange={(event) => onAnalyticsCookiesChange(event.target.checked)}
          className="mt-1 shrink-0"
          style={{ accentColor: 'var(--primary)' }}
        />
        <span>
          <span className="inline-flex items-center gap-1.5">
            <Cookie className="w-3.5 h-3.5" aria-hidden="true" />
            Opcional:
          </span>{' '}
          autorizo cookies analíticas (Google Analytics) para mejorar las
          herramientas.
        </span>
      </label>

      <p
        id="signupPrivacyHelp"
        className="text-xs leading-relaxed flex items-start gap-1.5"
        style={{ color: 'var(--foreground-dim)' }}
      >
        <Lock className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
        <span>
          Tus datos se usan para prestar el servicio, no se venden a terceros y
          puedes ejercer tus derechos de acceso, rectificación, supresión,
          oposición y portabilidad escribiendo a vmelectric2025@gmail.com.
        </span>
      </p>

      <details className="text-xs" style={{ color: 'var(--foreground-dim)' }}>
        <summary
          className="cursor-pointer select-none font-medium"
          style={{ color: 'var(--foreground-muted)' }}
        >
          ¿Qué datos tratamos y por qué?
        </summary>
        <ul className="mt-2 space-y-1 list-disc pl-4 leading-relaxed">
          <li>Nombre o empresa, email y contraseña cifrada, para tu cuenta.</li>
          <li>
            Cálculos e informes que guardes, para mostrarlos en tu panel y
            permitir su descarga.
          </li>
          <li>
            Registro técnico de visitas (ruta consultada) para medir el uso de
            las herramientas.
          </li>
          <li>
            Datos de donaciones procesados por Flow (monto y estado); no
            almacenamos datos de tarjetas.
          </li>
        </ul>
        <p id="signupCookiesHelp" className="mt-2">
          Las cookies necesarias permiten mantener la sesión iniciada y no
          requieren autorización. Las analíticas son opcionales y puedes
          cambiarlas cuando quieras desde «Preferencias de cookies» en el pie de
          página.{' '}
          <Link
            href={`${PRIVACY_POLICY_PATH}#cookies`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: 'var(--primary-light)' }}
          >
            Ver detalle
          </Link>
          .
        </p>
      </details>
    </section>
  );
}
