# Plan: llevar VMElectric a Android (Google Play)

> Estado: F0 (spike técnico) ejecutado · Fecha: 2026-11-25
> Objetivo: publicar en Google Play las calculadoras y los generadores de informes,
> con opción futura de publicidad y membresía "sin anuncios".

---

## 1. Diagnóstico del proyecto

La parte que se quiere portar **ya es 100 % client-side**:

- `src/app/calculadoras/*` (6 herramientas) y `src/app/informes/*` (5 generadores) son `'use client'`.
- Los cálculos viven en `src/lib/electrical.ts`; los PDF se generan en el dispositivo con jsPDF + jspdf-autotable.
- Ya existen `public/manifest.json`, iconos 192/512 + maskable, `viewport-fit=cover`, `Header`/`BottomNav` pensados para móvil.
- Persistencia local existente: `src/hooks/usePersistentState.ts`, `useCalculationHistory.ts` (claves `vmelectric:calc:*`, 25 entradas).

### Bloqueos / deuda para Android

| Punto | Archivo | Impacto |
|---|---|---|
| Descarga de PDF con `doc.save()` / `window.print()` | `src/app/informes/*` | En WebView Android falla o abre en blanco → exportar con Filesystem + Share |
| Guardado de informes exige login + `/api/reports` | `src/lib/report-client.ts`, `src/hooks/useReportSaver.ts` | Sin backend no se guarda → adaptador local (IndexedDB) |
| Registro de cálculos vía `/api/calculations` | `src/hooks/useCalculationRecorder.ts` | Se descarta o se guarda local (hoy ya ignora errores) |
| Sesión por cookie base64 httpOnly | `src/lib/auth.ts`, `src/middleware.ts` | Incompatible con el origen `https://localhost` de Capacitor → token si hay nube |
| Worker de pdf.js desde unpkg | `src/components/SampleDocumentsViewer.tsx:77` | Sin red no abre los ejemplos → empaquetar worker |
| PDFs de ejemplo de 15 MB | `public/samples/` | Inflan el APK → excluir o recomprimir |
| Fotos con `<input type="file" capture>` | `informe-fotografico/page.tsx` | En WebView funciona a medias → plugin Camera |
| Google Drive con `process.env.GOOGLE_API_KEY` en cliente | `src/app/informes/informe-resistividad/SevReport.tsx:61` | Ya está roto en web; en app se oculta o se mueve a backend |
| `/donar` con Flow | `src/app/donar/*` | No puede existir dentro de la app (política de pagos de Google Play) |
| `next/image` con `layout="fill"` / `objectFit` | `informe-fotografico/page.tsx` | Requiere `images.unoptimized` en export estático |

---

## 2. Decisión de arquitectura

| Opción | Esfuerzo | Offline | AdMob | Play Billing | Riesgo Play |
|---|---|---|---|---|---|
| **A. TWA (Bubblewrap)** | 3–5 días | Solo con Service Worker (no existe hoy) | No (AdSense en apps está prohibido) | No nativo | Bajo, pero la app es "el sitio en una pestaña" |
| **B. Capacitor + export estático de herramientas** ✅ | 4–8 semanas | Sí, real | Sí | Sí | Bajo si hay funciones nativas/offline |
| **C. Rewrite React Native / Expo** | 3–5 meses | Sí | Sí | Sí | Bajo, pero reescribir los informes HTML→PDF es caro |

**Recomendación: B.**

- A no sirve porque se quieren anuncios (AdMob exige SDK nativo) y membresía (Play Billing exige Google Play).
- C descarta el trabajo de PDF/HTML que ya funciona.

### Arquitectura propuesta

```
┌─────────────── Android (AAB) ───────────────┐
│ Capacitor 7 (WebView https://localhost)     │
│  ├ Next.js static export (solo herramientas)│
│  ├ AdMob (banner / interstitial)            │
│  ├ Play Billing → RevenueCat (entitlement)  │
│  ├ Filesystem/Share (PDF) · Camera · SQLite │
│  └ Entitlement cacheado (offline)           │
└─────────────────────────────────────────────┘
        (opcional v2) sync → API Next + Prisma
```

- **Mismo repo**, carpeta nueva `mobile/`: un Next mínimo (`output: 'export'`, `images.unoptimized: true`, `trailingSlash: true`) que **reexporta** las páginas existentes (`export { default } from '@/app/...'`) con alias a `../src`.
  - Así no se duplican calculadoras: solo se reescribe el *layout* y la capa de almacenamiento.
  - Riesgo a validar en F0: resolución de alias y `turbopack.root` al importar fuera de `mobile/`.
- **v1 sin login**: informes guardados en el dispositivo + exportar/compartir.
  - Elimina el problema de cookies, el blog server-side y el panel.
  - Hace la revisión de Play mucho más simple: app offline con cámara, PDF y compras nativas (no "webview only").
- Blog, contacto y panel: se abren en navegador externo (permitido) o se omiten.
- La web sigue igual, con Flow; **la app no menciona ni enlaza el checkout web** (política de pagos).

---

## 3. Plan por fases

### F0 · Spike de viabilidad (3–5 días) — *go/no-go*

- Montar `mobile/` con export estático y verificar que reexportar 2 páginas compila con Turbopack (`turbopack.root`, alias `@/`).
- APK debug en un teléfono: 1 calculadora offline + 1 informe que genere PDF y lo comparta.
- Decidir: ¿se comparte código vía alias a `src/` o se extrae un paquete `shared/`?
  - Riesgo a 12 meses: deriva entre web y app.
- **Entregable**: APK debug funcional + decisión de estructura de código.

### F1 · Shell Android (1 semana)

- `npx cap add android`, package `cl.vmelectric.app`.
- Iconos y splash desde los 512 existentes; `@capacitor/status-bar`, `@capacitor/splash-screen`, `@capacitor/keyboard`.
- Safe areas, botón atrás (`@capacitor/app`), orientación `unspecified` (las tablas de sección lo necesitan).
- Keystore + Play App Signing; política de `versionCode`/`versionName`.
- Opcional: GitHub Actions para compilar AAB firmado.

**Criterio de aceptación**: APK firmado instalable, abre offline en < 3 s, sin barra de navegador.

### F2 · Portar herramientas (2–3 semanas)

- **Almacenamiento**: adaptador IndexedDB (`idb-keyval`) con las mismas firmas que `report-client.ts` → `useReportSaver` y `?reportId=` siguen funcionando.
- **Historial local**: mantener claves `vmelectric:calc:*` o migrar a `@capacitor/preferences`.
- **Exportar PDF**: `doc.output('arraybuffer')` → `Filesystem.writeFile` → `Share.share()`. Reemplazar el `window.print()` de orden-trabajo.
- **Cámara/galería**: `@capacitor/camera` (Photo Picker → sin permiso de almacenamiento).
- Empaquetar worker de pdf.js; excluir `public/samples` (15 MB) del bundle o recomprimir.
- Ajustar `next/image` (unoptimized) o reemplazar por `<img>`.
- QA offline: 6 calculadoras + 5 generadores, fotos grandes, poco espacio, rotación, teclado.

**Criterio de aceptación**: en modo avión, todas las herramientas calculan, generan PDF y lo comparten; los informes guardados persisten tras reiniciar y tras actualizar la app.

### F3 · Publicidad (1 semana + revisión de cuenta AdMob)

- Cuenta AdMob → app + unidades de anuncio; `APPLICATION_ID` en `AndroidManifest.xml`.
- UMP SDK para consentimiento; `npa` si se deniega.
- Banner en resultados; interstitial **después** de exportar PDF con tope (p. ej. 1 cada 3 min, nunca sobre un botón).
- Ocultar todo si `premium` está activo; IDs de prueba en desarrollo.
- Declarar "contiene anuncios" en Play Console; `app-ads.txt` en el dominio.

**Criterio de aceptación**: anuncios solo con consentimiento, con tope de frecuencia, y cero anuncios con entitlement activo.

### F4 · Membresía (1–2 semanas)

- Productos en Play Console: suscripción mensual/anual + pago único "de por vida" (CLP; Play gestiona impuestos).
- **RevenueCat** (plugin oficial de Capacitor): entitlement `premium`, restore purchases, caché offline con periodo de gracia.
- Webhook al backend solo si se quiere unificar con cuentas web.
- Paywall no intrusivo en Ajustes y tras el 3.er informe; nunca en medio de un formulario.
- Botón "Restaurar compras" obligatorio.
- `/donar` (Flow) queda fuera de la app.

**Criterio de aceptación**: compra, restauración, cancelación y uso offline con entitlement cacheado funcionando con license testers.

### F5 · Preparación de tienda (1–2 semanas, en paralelo)

- Política de privacidad + términos (anuncios, analítica, compras, retención de datos).
- Data Safety, clasificación de contenido (IARC), público objetivo (+18 / profesionales), declaración de anuncios y compras.
- Capturas (teléfono + tablet), gráfico destacado 1024×500, icono 512×512, descripciones en español.
- **Cuenta personal nueva → 12 testers durante 14 días de test cerrado** antes de producción (organización con D-U-N-S no lo requiere).
- Target API vigente: previsiblemente **API 36 / Android 16** — confirmar al momento de subir.

### F6 · Lanzamiento (1 semana)

- Interno → cerrado → producción con rollout 10 % → 50 % → 100 %.
- Vigilar Android Vitals (ANR, crashes), reseñas y ruta de hotfix.

### F7 · Post-lanzamiento

- Firebase Crashlytics/Analytics (no GA4 web).
- A/B de precio, mediación de anuncios.
- iOS reutilizando Capacitor.

---

## 4. Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| Rechazo por "webview wrapper" | Offline real, cámara, PDF nativo, compras; sin barra de URL |
| Paywall con Flow dentro de la app → rechazo | Solo Play Billing; `/donar` fuera de la app |
| PDF no descarga en WebView | Share sheet + Filesystem desde el día 1 |
| Deriva web/app | Reexportar páginas + capa `storage` aislada |
| 15 MB de PDFs de ejemplo | No incluirlos o recomprimir |
| Pérdida de datos locales al desinstalar | Exportar/importar informe (JSON/PDF) y aviso claro |
| Drive con API key expuesta | Ocultar en app v1; mover a backend después |
| Cuenta personal sin testers | Reclutar 12 testers antes de F5 |
| **WebView antiguo (< Chromium 111)** | Tailwind v4 usa `@layer` y el navegador descarta todo el CSS. Detectar y pedir actualización de Android System WebView |
| **Rutas sin extensión en Capacitor** | Un reload/deep link a `/ruta/` cae en el `index.html` raíz (ver F0). Reescribir rutas en nativo o servir `ruta/index.html` |

---

## 5. Estimación

- **v1 sin compras** (F0–F2 + publicación): ~5–6 semanas.
- **v1 con anuncios + ambas membresías + revisión** (todo): ~7–9 semanas de trabajo, **~9–10 semanas de calendario** por el test cerrado obligatorio de 14 días de la cuenta personal.
- **Costos**: Play Console USD 25 (único), AdMob y RevenueCat gratis hasta umbral, sin infraestructura nueva.
- **Ruta crítica**: F0 → F2 → F4 → F5 (12 testers / 14 días) → F6. Los anuncios (F3) pueden ir en paralelo.

---

## 6. Decisiones tomadas (2026-11-25)

1. **Alcance v1**: solo calculadoras e informes **offline**. Sin cuenta, panel ni blog en la app.
2. **Membresía**: **ambas** — suscripción (mensual/anual) y pago único "de por vida" para quitar anuncios.
3. **Cuenta de desarrollador**: **personal** → el test cerrado con **12 testers / 14 días** es obligatorio antes de producción y entra en la ruta crítica.
4. **Arranque**: spike **F0** para validar el stack con 2 páginas en un APK real.

### Implicaciones

- No hay login en la app → los informes se guardan en el dispositivo; la sincronización en la nube queda para una v2.
- `DonationSupportCard` y cualquier enlace a `/donar` se ocultan en la app (Flow no puede vender dentro de Play).
- El blog, contacto y panel se abren en el navegador externo o se omiten.
- Los 12 testers hay que reclutarlos durante F2 (no al final), porque el cierre de 14 días corre en paralelo al desarrollo de F3/F4.
- Play Billing debe ofrecer los tres productos: `premium_monthly`, `premium_annual` y `premium_lifetime` (entitlement `premium` en RevenueCat).

---

## 7. Resultados del spike F0 (ejecutado el 2026-11-25)

### Entorno verificado

- Android SDK 36 / 36.1 + build-tools 36 (instalado en `%LOCALAPPDATA%\Android\Sdk`).
- JDK 21, Gradle 8.14.3, Capacitor 8.6.3, Next.js 15.5.7, emulador Android 16 (Chrome 134).
- Proyecto creado en `mobile/`; el build web se ejecuta desde la raíz con `npx next build mobile --turbopack`.

### Qué se validó

- `mobile/` reexporta páginas de `src/` y el export estático genera `/`, `/calculadoras/seccion/` e `/informes/presupuesto/`.
- APK debug de **4,8 MB** compilado con `assembleDebug` e instalado en el emulador.
- La navegación cliente de Next (`pushState`) funciona: se abrió la calculadora de sección, se llenaron los campos y **calculó el resultado en mm²**.
- El generador de presupuesto renderiza con estilos y el botón de PDF se ejecuta.
- El tema oscuro determinista (`.dark` + `@custom-variant`) corrige los textos que usaban `dark:text-white`.

### Hallazgos que pasan a F1/F2

1. **WebView antiguo**: con Chrome 91 (imagen AOSP Android 12) todo el CSS de Tailwind v4 se descarta porque usa `@layer`. En Android 16/Chrome 134 se ve correcto. Hay que fijar un mínimo de WebView y mostrar un aviso con enlace a Play Store.
2. **Rutas sin extensión**: Capacitor sirve `/ruta/` como el `index.html` raíz. La navegación cliente funciona, pero un reload o deep link cae en la home; `/ruta/index.html` sí carga. Solución en F1: reescritura nativa de rutas o `shouldInterceptRequest`.
3. **Descarga de PDF**: `doc.save()` no deja archivo en `/sdcard/Download` dentro del WebView. Confirmado que F2 debe usar `Filesystem` + `Share`.
4. **Barras del sistema**: error cosmético de safe-area de Capacitor y barra de estado sin color/edge-to-edge. Resolver en F1 con `@capacitor/status-bar` y tema nativo.
5. **Primer tap prematuro**: en el emulador lento, tocar antes de hidratar provocaba una recarga completa a la home. En dispositivo real es <1 s, y la reescritura de rutas elimina el riesgo.

### Archivos creados

- `mobile/app/` (layout, globals, landing, reexports de las 2 páginas).
- `mobile/next.config.ts`, `mobile/tsconfig.json`, `mobile/capacitor.config.ts`, `mobile/package.json`.
- `mobile/android/` (proyecto nativo generado por Capacitor).
- `mobile/public/logo1.png` (sello de PDF).
- Ajustes en `tsconfig.json` y `eslint.config.mjs` de la raíz para excluir `mobile`.

### Decisión

**Go.** El stack Capacitor + export estático es viable; los 3 bloqueos reales (WebView mínimo, rutas, exportación de PDF) están identificados y tienen solución acotada.

---

## Anexo · Checklist de Google Play

- [ ] Cuenta de desarrollador verificada (identidad / D-U-N-S)
- [ ] Payment profile + información fiscal
- [ ] Keystore + Play App Signing
- [ ] `versionCode` incremental y AAB firmado
- [ ] Target API vigente (API 36)
- [ ] Política de privacidad publicada (URL)
- [ ] Data Safety completo
- [ ] Clasificación de contenido (IARC)
- [ ] Declaración de anuncios y de compras integradas
- [ ] Capturas, feature graphic, icono 512×512
- [ ] Ficha en español (título ≤ 30, desc. corta ≤ 80, desc. larga ≤ 4000)
- [ ] Test cerrado con 12 testers / 14 días (cuenta personal)
- [ ] License testers para Play Billing
- [ ] `app-ads.txt` para AdMob
- [ ] Instrucciones de acceso para revisores (no aplica en v1 sin login)
