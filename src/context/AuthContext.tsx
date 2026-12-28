import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import { setAuthToken, setSessionExpiredHandler } from '../api/client'
import { queryClient } from '../api/queryClient'
import { authService } from '../services/authService'
import { sessionStorage } from '../services/sessionStorage'
import type { AuthResponse } from '../types/dtos'
import type { User } from '../types/models'
import { logger } from '../utils/logger'

type AuthContextType = {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  /** La sesión anterior terminó porque el token venció. */
  sessionExpired: boolean
  signIn: (session: AuthResponse) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [sessionExpired, setSessionExpired] = useState(false)

  const signOut = useCallback(async () => {
    setAuthToken(null)
    setUser(null)
    queryClient.clear()

    try {
      await sessionStorage.clear()
    } catch (error) {
      logger.error('[AuthContext] Error clearing session', error)
    }
  }, [])

  const signIn = useCallback(async ({ token, user }: AuthResponse) => {
    await sessionStorage.save(token, user)
    setAuthToken(token)
    setSessionExpired(false)
    setUser(user)
  }, [])

  useEffect(() => {
    setSessionExpiredHandler(() => {
      setSessionExpired(true)
      void signOut()
    })

    return () => setSessionExpiredHandler(null)
  }, [signOut])

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const stored = await sessionStorage.load()
        if (!stored.token) return

        setAuthToken(stored.token)
        if (stored.user) {
          setUser(stored.user)
          return
        }

        // Sesión guardada por una versión anterior, que solo guardaba el token.
        const me = await authService.me()
        await sessionStorage.save(stored.token, me)
        setUser(me)
      } catch (error) {
        setAuthToken(null)
        logger.error('[AuthContext] Error restoring session', error)
      } finally {
        setIsLoading(false)
      }
    }

    void restoreSession()
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        sessionExpired,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
