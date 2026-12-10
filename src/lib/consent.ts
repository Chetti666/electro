/**
 * Consentimiento de cookies y aceptación de la política de privacidad.
 *
 * La política se rige por la Ley N° 21.719 sobre protección de datos
 * personales, publicada el 13/12/2024 y vigente desde el 01/12/2026.
 * Todo se guarda en el navegador (localStorage); no se envía al servidor.
 */

export const PRIVACY_POLICY_VERSION = '2026-12-01';
export const PRIVACY_POLICY_DATE = '1 de diciembre de 2026';
export const PRIVACY_POLICY_PATH = '/privacidad';

export const COOKIE_PREFERENCES_KEY = 'vmelectric:cookies:v1';
export const PRIVACY_ACCEPTANCE_KEY = 'vmelectric:privacidad:v1';

/** Evento para abrir el panel de preferencias desde cualquier parte del sitio. */
export const COOKIE_SETTINGS_EVENT = 'vmelectric:cookies:settings';
/** Evento que avisa que las preferencias cambiaron (lo escucha la analítica). */
export const COOKIE_CONSENT_EVENT = 'vmelectric:cookies:change';

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  updatedAt: string;
  policyVersion: typeof PRIVACY_POLICY_VERSION;
}

export interface PrivacyAcceptance {
  accepted: true;
  policyVersion: typeof PRIVACY_POLICY_VERSION;
  acceptedAt: string;
  cookiePreferences: CookiePreferences;
}

export function readCookiePreferences(): CookiePreferences | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(COOKIE_PREFERENCES_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (typeof parsed.analytics !== 'boolean') return null;

    return {
      necessary: true,
      analytics: parsed.analytics,
      updatedAt:
        typeof parsed.updatedAt === 'string'
          ? parsed.updatedAt
          : new Date().toISOString(),
      policyVersion: PRIVACY_POLICY_VERSION,
    };
  } catch {
    return null;
  }
}

export function saveCookiePreferences(
  analytics: boolean
): CookiePreferences {
  const preferences: CookiePreferences = {
    necessary: true,
    analytics,
    updatedAt: new Date().toISOString(),
    policyVersion: PRIVACY_POLICY_VERSION,
  };

  if (typeof window === 'undefined') return preferences;

  try {
    window.localStorage.setItem(
      COOKIE_PREFERENCES_KEY,
      JSON.stringify(preferences)
    );
  } catch {
    // Modo privado o almacenamiento bloqueado: la preferencia dura solo la sesión.
  }

  window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
  return preferences;
}

export function hasAnalyticsConsent(): boolean {
  return readCookiePreferences()?.analytics === true;
}

export function readPrivacyAcceptance(): PrivacyAcceptance | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(PRIVACY_ACCEPTANCE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<PrivacyAcceptance>;
    if (parsed.accepted !== true) return null;

    return parsed as PrivacyAcceptance;
  } catch {
    return null;
  }
}

export function savePrivacyAcceptance(
  cookiePreferences: CookiePreferences
): PrivacyAcceptance {
  const acceptance: PrivacyAcceptance = {
    accepted: true,
    policyVersion: PRIVACY_POLICY_VERSION,
    acceptedAt: new Date().toISOString(),
    cookiePreferences,
  };

  if (typeof window === 'undefined') return acceptance;

  try {
    window.localStorage.setItem(
      PRIVACY_ACCEPTANCE_KEY,
      JSON.stringify(acceptance)
    );
  } catch {
    // Sin almacenamiento disponible: la aceptación aplica a esta sesión.
  }

  return acceptance;
}

/** Abre el panel de preferencias de cookies en cualquier página. */
export function openCookieSettings() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
}
