'use client';

import { useEffect, useState } from 'react';
import { GoogleAnalytics } from '@next/third-parties/google';
import {
  COOKIE_CONSENT_EVENT,
  hasAnalyticsConsent,
} from '@/lib/consent';

/**
 * Carga GA4 solo después de que la persona autoriza las cookies analíticas.
 * Se monta en el cliente para evitar diferencias de hidratación.
 */
export default function ConsentAwareAnalytics({ gaId }: { gaId: string }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const sync = () => setEnabled(hasAnalyticsConsent());

    sync();
    window.addEventListener(COOKIE_CONSENT_EVENT, sync);
    window.addEventListener('storage', sync);

    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  if (!enabled) return null;

  return <GoogleAnalytics gaId={gaId} />;
}
