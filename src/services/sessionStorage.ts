import type { User } from '../types/models'
import { storage } from './storage'

const TOKEN_KEY = 'auth_token'
const USER_KEY = 'auth_user'

export const sessionStorage = {
  async load(): Promise<{ token: string | null; user: User | null }> {
    const [token, user] = await Promise.all([
      storage.get(TOKEN_KEY),
      storage.get(USER_KEY),
    ])

    return { token, user: user ? (JSON.parse(user) as User) : null }
  },

  async save(token: string, user: User): Promise<void> {
    await storage.set(TOKEN_KEY, token)
    await storage.set(USER_KEY, JSON.stringify(user))
  },

  async clear(): Promise<void> {
    await storage.remove(TOKEN_KEY)
    await storage.remove(USER_KEY)
  },
}
