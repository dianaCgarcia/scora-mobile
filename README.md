# Scora Mobile

App móvil de Scora: colecciones personalizables, compartidas y evaluables. Hecha con Expo SDK 58, React Native y TypeScript.

## Configuración

1. Levantar [scora-backend](https://github.com/dianaCgarcia/scora-backend).
2. Instalar las dependencias con `npm install` (Node 22.13 o más nuevo).
3. Iniciar la app con `npm start` y abrirla con Expo Go (SDK 58), con un emulador o en el navegador (tecla `w`). El teléfono tiene que estar en la misma red wifi que la computadora.

La app busca el backend en la misma computadora que corre `npm start`, en el puerto 3000. Si está en otro lugar, o se usa `--tunnel`, hay que copiar `.env.example` como `.env.local`, poner ahí la dirección y volver a correr `npm start`. Las versiones publicadas necesitan siempre `EXPO_PUBLIC_API_URL`.

En el navegador (`npm run web`), el backend tiene que incluir `http://localhost:8081` en `CORS_ORIGINS`. La versión web es solo para desarrollo.

## APK de prueba (Android)

Hace falta el SDK de Android (plataforma 37 y NDK 27.1) y Java 17. En Linux o macOS:

```bash
npx expo prebuild -p android
cd android
EXPO_PUBLIC_API_URL=https://scora-backend-aonu.onrender.com/api ./gradlew :app:assembleRelease -PreactNativeArchitectures=armeabi-v7a,arm64-v8a
```

El APK queda en `android/app/build/outputs/apk/release/`. La dirección del backend se graba al compilar. Si cambia, hay que agregar `:app:createBundleReleaseJsAndAssets --rerun` antes de `:app:assembleRelease`, porque Gradle no la detecta. Antes de cada versión nueva hay que subir `android.versionCode` en `app.json`.

Se firma con la clave de prueba de la plantilla de Expo, que es pública: sirve para repartirlo entre conocidos, no para publicarlo en Google Play. Antes de compilar conviene correr `npx expo-doctor`: dos versiones de un mismo módulo nativo hacen que el APK se cierre al abrir, aunque en Expo Go funcione. `prebuild` cambia los scripts `android` e `ios` de `package.json`; ese cambio no se sube.

## Estructura

```text
src/
├── api/          Cliente HTTP, rutas, errores y configuración de TanStack Query
├── components/   Componentes de interfaz
│   └── dynamic/  Campos y evaluaciones que dependen de cada colección
├── context/      Sesión y avisos (mensajes y confirmaciones)
├── hooks/        Consultas y cambios de datos
├── i18n/         Textos en español e inglés
├── navigation/   Pantallas públicas y privadas
├── screens/      Pantallas
├── services/     Llamadas a la API, imágenes y almacenamiento local
├── theme/        Colores, tipografía y espaciado
├── types/        Modelos y DTOs
└── utils/
```

`npx tsc --noEmit` revisa los tipos, incluidas las claves de los textos.
