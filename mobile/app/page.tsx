import Link from "next/link";

/**
 * Landing mínima del spike F0: solo enlaces a las dos páginas reutilizadas.
 * En F2 se reemplaza por la home móvil real.
 */
export default function MobileHome() {
  return (
    <main className="page-container py-10">
      <h1 className="section-title text-3xl">VMElectric · Android (F0)</h1>
      <p className="mt-2 text-[color:var(--foreground-muted)]">
        Spike de export estático con dos herramientas reutilizadas del sitio.
      </p>

      <div className="mt-8 grid gap-4">
        <Link href="/calculadoras/seccion/" className="card p-5">
          <h2 className="text-lg font-semibold">Calculadora de sección</h2>
          <p className="mt-1 text-sm text-[color:var(--foreground-muted)]">
            Calcula y guarda el resultado en el dispositivo.
          </p>
        </Link>

        <Link href="/informes/presupuesto/" className="card p-5">
          <h2 className="text-lg font-semibold">Generador de presupuesto</h2>
          <p className="mt-1 text-sm text-[color:var(--foreground-muted)]">
            Genera el PDF con jsPDF y descárgalo/comparte.
          </p>
        </Link>
      </div>
    </main>
  );
}
