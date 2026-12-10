import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BottomNav from '@/components/BottomNav';
import PageTransition from '@/components/PageTransition';
import CookieConsent from '@/components/CookieConsent';
import ConsentAwareAnalytics from '@/components/ConsentAwareAnalytics';
import RouteTracker from '@/components/RouteTracker';

// Fuentes servidas localmente (subset latin) para que el build no dependa
// de la red de Google Fonts. Ver scripts/download-fonts.mjs.
const inter = localFont({
  src: "./fonts/inter-latin-var.woff2",
  variable: "--font-inter",
  weight: "300 800",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const rajdhani = localFont({
  src: [
    { path: "./fonts/rajdhani-latin-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/rajdhani-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/rajdhani-latin-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/rajdhani-latin-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/rajdhani-latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-rajdhani",
  display: "swap",
  fallback: ["sans-serif"],
});

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'VMElectric',
  url: 'https://www.vmelectric.cl',
  logo: 'https://www.vmelectric.cl/icon-512.png',
  email: 'vmelectric2025@gmail.com',
  description:
    'Herramientas eléctricas online para profesionales: calculadoras de caída de tensión, sección de conductores, corriente y generadores de informes técnicos.',
  areaServed: ['CL', 'MX', 'PE'],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.vmelectric.cl'),
  title: "VMElectric - Herramientas Eléctricas Profesionales",
  description: "Plataforma integral para cálculos eléctricos, informes técnicos y herramientas normativas para profesionales de Chile, México, Perú y Latinoamérica.",
  keywords: ["RIC", "TE1", "PLIEGO", "SEC", "calculadora eléctrica", "informe eléctrico", "normativa chilena", "instalaciones eléctricas"],
  alternates: {
    canonical: 'https://www.vmelectric.cl',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'VMElectric',
  },
  openGraph: {
    title: "VMElectric - Herramientas Eléctricas Profesionales",
    description: "Calculadoras de sección, caída de tensión, informes SEV y más herramientas para electricistas de Chile, México, Perú y Latinoamérica.",
    url: "https://www.vmelectric.cl",
    siteName: "VMElectric",
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VMElectric - Herramientas Eléctricas Profesionales",
    description: "Calculadoras eléctricas, informes técnicos y normativa para electricistas de Chile, México, Perú y Latinoamérica.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <meta name="theme-color" content="#0b1121" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="application-name" content="VMElectric" />
      </head>
      <body
        className={`${inter.variable} ${rajdhani.variable} antialiased min-h-screen flex flex-col`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <RouteTracker />
        <Header />
        <main className="flex-grow pb-16 md:pb-0">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <Footer />
        <BottomNav />
        <CookieConsent />
      </body>
      <ConsentAwareAnalytics gaId="G-K79465K2BD" />
    </html>
  );
}
