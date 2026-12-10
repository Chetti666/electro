import type { NextConfig } from "next";
import path from "node:path";

/**
 * App móvil: export estático que reutiliza las páginas de `src/`.
 * Se compila desde la raíz del repo (`npx next build mobile`) para que
 * Turbopack resuelva los imports que viven fuera de `mobile/`.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: path.resolve(process.cwd()),
  },
};

export default nextConfig;
