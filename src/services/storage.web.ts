// expo-secure-store no existe en web. Esta versión solo se usa con
// `npm run web`, para ver la app en el navegador durante el desarrollo.
export const storage = {
  get: async (key: string) => window.localStorage.getItem(key),
  set: async (key: string, value: string) =>
    window.localStorage.setItem(key, value),
  remove: async (key: string) => window.localStorage.removeItem(key),
}
