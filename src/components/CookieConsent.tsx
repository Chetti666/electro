'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Cookie, Settings2, ShieldCheck } from 'lucide-react';
import {
  COOKIE_SETTINGS_EVENT,
  PRIVACY_POLICY_DATE,
  PRIVACY_POLICY_PATH,
  readCookiePreferences,
  saveCookiePreferences,
} from '@/lib/consent';

export default function CookieConsent() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = readCookiePreferences();
    if (stored) {
      setAnalytics(stored.analytics);
    } else {
      setIsOpen(true);
    }
  }, []);

  useEffect(() => {
    const handleOpenSettings = () => {
      const stored = readCookiePreferences();
      setAnalytics(stored?.analytics ?? false);
      setShowDetails(true);
      setIsOpen(true);
    };

    window.addEventListener(COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () =>
      window.removeEventListener(COOKIE_SETTINGS_EVENT, handleOpenSettings);
  }, []);

  // El registro tiene su propio bloque de consentimiento; el login se mantiene limpio.
  const hideOnRoute = pathname === '/signup' || pathname === '/login';

  if (!mounted || !isOpen || hideOnRoute) return null;

  const applyPreferences = (allowAnalytics: boolean) => {
    saveCookiePreferences(allowAnalytics);
    setAnalytics(allowAnalytics);
    setIsOpen(false);
    setShowDetails(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      className="fixed z-[70] left-4 right-4 bottom-20 md:bottom-6 mx-auto w-auto max-w-3xl rounded-2xl p-5 shadow-2xl"
      style={{
        background: 'var(--nav-bg)',
        backdropFilter: 'blur(16px)',
        border: '1px solid var(--card-border)',
        boxShadow: '0 24px 60px rgba(2, 6, 23, 0.55)',
      }}
    >
      <div className="flex items-start gap-3">
        <span
          className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl shrink-0"
          style={{
            background: 'rgba(37, 99, 235, 0.12)',
            border: '1px solid rgba(59, 130, 246, 0.35)',
            color: 'var(--primary-light)',
          }}
          aria-hidden="true"
        >
          <Cookie className="w-5 h-5" />
        </span>

        <div className="flex-1 min-w-0">
          <h2
            id="cookie-consent-title"
            className="text-base font-semibold"
            style={{
              fontFamily: 'var(--font-rajdhani)',
              letterSpacing: '0.5px',
              color: 'var(--foreground)',
            }}
          >
            Tu privacidad y las cookies
          </h2>
          <p
            id="cookie-consent-description"
            className="mt-1 text-sm leading-relaxed"
            style={{ color: 'var(--foreground-muted)' }}
          >
            Usamos cookies necesarias para que la plataforma funcione y, solo si
            lo autorizas, cookies analíticas (Google Analytics) para entender
            cómo se usan las herramientas. Puedes aceptar todas, rechazar las no
            esenciales o configurarlas. Revisa la{' '}
            <Link
              href={PRIVACY_POLICY_PATH}
              className="underline underline-offset-2"
              style={{ color: 'var(--primary-light)' }}
            >
              Política de Privacidad
            </Link>{' '}
            (actualizada el {PRIVACY_POLICY_DATE}, Ley 21.719).
          </p>
        </div>
      </div>

      {showDetails && (
        <div
          className="mt-4 space-y-3 rounded-xl p-4"
          style={{
            background: 'rgba(15, 23, 42, 0.7)',
            border: '1px solid var(--card-border)',
          }}
        >
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="w-5 h-5 mt-0.5 shrink-0"
              style={{ color: 'var(--success)' }}
              aria-hidden="true"
            />
            <div className="flex-1">
              <p className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
                Cookies necesarias
              </p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--foreground-dim)' }}>
                Mantienen la sesión iniciada y protegen el formulario de acceso.
                Sin ellas la plataforma no puede funcionar.
              </p>
            </div>
            <span
              className="badge shrink-0"
              style={{
                background: 'rgba(34, 197, 94, 0.12)',
                border: '1px solid rgba(34, 197, 94, 0.35)',
                color: 'var(--success)',
              }}
            >
              Siempre activas
            </span>
          </div>

          <div className="flex items-start gap-3">
            <BarChart3
              className="w-5 h-5 mt-0.5 shrink-0"
              style={{ color: 'var(--secondary)' }}
              aria-hidden="true"
            />
            <div className="flex-1">
              <p className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
                Cookies analíticas
              </p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--foreground-dim)' }}>
                Google Analytics 4 (G-K79465K2BD): páginas
                visitadas y uso de las calculadoras. No se usan para publicidad
                ni se venden a terceros.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={analytics}
              aria-label="Permitir cookies analíticas"
              onClick={() => setAnalytics((value) => !value)}
              className="relative shrink-0 w-11 h-6 rounded-full transition-colors duration-200"
              style={{
                background: analytics ? 'var(--primary)' : 'var(--card-border)',
                border: '1px solid var(--card-border)',
              }}
            >
              <span
                className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all duration-200"
                style={{ left: analytics ? '1.4rem' : '0.25rem' }}
              />
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:justify-end">
        <button
          type="button"
          onClick={() => setShowDetails((value) => !value)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-200"
          style={{
            color: 'var(--foreground-muted)',
            border: '1px solid var(--card-border)',
            background: 'transparent',
          }}
        >
          <Settings2 className="w-4 h-4" aria-hidden="true" />
          {showDetails ? 'Ocultar preferencias' : 'Preferencias'}
        </button>

        {showDetails ? (
          <button
            type="button"
            onClick={() => applyPreferences(analytics)}
            className="px-4 py-2.5 rounded-lg text-sm font-semibold transition-opacity duration-200 hover:opacity-90"
            style={{
              background: 'var(--primary)',
              border: '1px solid var(--primary)',
              color: '#fff',
            }}
          >
            Guardar preferencias
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => applyPreferences(false)}
              className="px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-200"
              style={{
                background: 'transparent',
                border: '1px solid var(--card-border)',
                color: 'var(--foreground)',
              }}
            >
              Solo necesarias
            </button>
            <button
              type="button"
              onClick={() => applyPreferences(true)}
              className="px-4 py-2.5 rounded-lg text-sm font-semibold transition-opacity duration-200 hover:opacity-90"
              style={{
                background: 'var(--primary)',
                border: '1px solid var(--primary)',
                color: '#fff',
              }}
            >
              Aceptar todas
            </button>
          </>
        )}
      </div>
    </div>
  );
}
