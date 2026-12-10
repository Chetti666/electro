import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidad - VMElectric',
  description:
    'Política de privacidad y tratamiento de datos personales de VMElectric, actualizada el 1 de diciembre de 2026 conforme a la Ley N° 21.719 de Chile.',
  alternates: {
    canonical: 'https://www.vmelectric.cl/privacidad',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
