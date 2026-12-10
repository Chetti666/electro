import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "../../src/app/fonts/inter-latin-var.woff2",
  variable: "--font-inter",
  weight: "300 800",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const rajdhani = localFont({
  src: [
    {
      path: "../../src/app/fonts/rajdhani-latin-300.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../src/app/fonts/rajdhani-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../src/app/fonts/rajdhani-latin-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../src/app/fonts/rajdhani-latin-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../src/app/fonts/rajdhani-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-rajdhani",
  display: "swap",
  fallback: ["sans-serif"],
});

export const metadata: Metadata = {
  title: "VMElectric",
  description:
    "Calculadoras eléctricas e informes técnicos para profesionales, sin conexión.",
  applicationName: "VMElectric",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b1121",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${inter.variable} ${rajdhani.variable} antialiased min-h-screen flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
