# Scora Mobile

App móvil de Scora: colecciones personalizables, compartidas y evaluables. Hecha con Expo SDK 54, React Native y TypeScript.

## Configuración

1. Levantar [scora-backend](https://github.com/dianaCgarcia/scora-backend).
2. Instalar las dependencias con `npm install`.
3. Indicar dónde está el backend. `.env` trae la dirección para el emulador de Android. Para cualquier otro caso, crear un archivo `.env.local`, que no se sube a git:

   | Dónde corre la app | `EXPO_PUBLIC_API_URL` |
   | --- | --- |
   | Emulador de Android | `http://10.0.2.2:3000/api` |
   | Simulador de iOS o navegador | `http://localhost:3000/api` |
   | Teléfono real, en la misma red wifi | `http://<IP de la computadora>:3000/api` |

4. Iniciar la app con `npm start` y abrirla con Expo Go (SDK 54) o con un emulador.

Después de cambiar un archivo `.env` hay que reiniciar `npm start`.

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
