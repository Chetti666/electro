'use client';

import { Settings2 } from 'lucide-react';
import { openCookieSettings } from '@/lib/consent';

export default function CookieSettingsButton({
  label = 'Preferencias de cookies',
  className = '',
}: {
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className={`inline-flex items-center gap-2 text-sm font-semibold rounded-lg px-4 py-2.5 transition-colors duration-200 ${className}`}
      style={{
        background: 'transparent',
        border: '1px solid var(--card-border)',
        color: 'var(--foreground-muted)',
      }}
    >
      <Settings2 className="w-4 h-4" aria-hidden="true" />
      {label}
    </button>
  );
}
