const apiUrl = process.env.EXPO_PUBLIC_API_URL

if (!apiUrl) {
  throw new Error('Falta EXPO_PUBLIC_API_URL. Ver "Configuración" en README.md')
}

export const env = { apiUrl }
