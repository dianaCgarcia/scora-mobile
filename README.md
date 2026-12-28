# Scora Mobile

App móvil de Scora: colecciones personalizables, compartidas y evaluables. Hecha con Expo SDK 54, React Native y TypeScript.

## Configuración

1. Levantar [scora-backend](https://github.com/dianaCgarcia/scora-backend).
2. Instalar las dependencias con `npm install`.
3. Iniciar la app con `npm start` y abrirla con Expo Go (SDK 54), con un emulador o en el navegador (tecla `w`). El teléfono tiene que estar en la misma red wifi que la computadora.

La app busca el backend en la misma computadora que corre `npm start`, en el puerto 3000. Si está en otro lugar, o se usa `--tunnel`, hay que copiar `.env.example` como `.env.local`, poner ahí la dirección y volver a correr `npm start`. Las versiones publicadas necesitan siempre `EXPO_PUBLIC_API_URL`.

En el navegador (`npm run web`), el backend tiene que incluir `http://localhost:8081` en `CORS_ORIGINS`. La versión web es solo para desarrollo.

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
