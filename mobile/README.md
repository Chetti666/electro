# VMElectric · app Android (Capacitor)

Shell Android que reutiliza las calculadoras e informes del sitio. El plan completo
está en [`../PLAN_ANDROID_PLAY.md`](../PLAN_ANDROID_PLAY.md).

## Requisitos

- Node.js 20+ (probado con 25).
- JDK 21.
- Android SDK con plataforma 36 y build-tools 36.
- `ANDROID_HOME` configurado, o `android/local.properties` con:

  ```properties
  sdk.dir=C:/Users/TU_USUARIO/AppData/Local/Android/Sdk
  ```

## Comandos

```bash
# 1. Export estático (siempre desde la raíz del repo)
cd mobile && npm run build

# 2. Copiar el export al proyecto nativo
npx cap sync android

# 3. Compilar APK debug
cd android && ./gradlew assembleDebug
# → android/app/build/outputs/apk/debug/app-debug.apk

# 4. Abrir en Android Studio
npx cap open android
```

## Estructura

- `app/` — layout móvil + páginas que reexportan `src/app/...` (no duplicar lógica).
- `app/globals.css` — importa el CSS compartido, escanea `src/` y fuerza el tema oscuro.
- `out/` — export estático (generado, ignorado por git).
- `android/` — proyecto nativo generado por Capacitor.

## Estado (F0)

Validado en emulador Android 16 / Chrome 134: arranque, estilos, navegación cliente,
cálculo de sección y render del generador de presupuesto.

Pendiente para F1/F2:

1. Mínimo de WebView (Chromium 111) con aviso de actualización.
2. Rutas con `/` no resuelven a `ruta/index.html` en Capacitor; requiere reescritura nativa.
3. Exportar PDF con `Filesystem` + `Share` (hoy `doc.save()` no escribe archivo).
4. Barras del sistema / safe area.
