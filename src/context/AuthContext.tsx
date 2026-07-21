import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import { tokenStorage } from '../services/tokenStorage'
import { logger } from '../utils/logger'

type AuthContextType = {
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (token: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext =
  createContext<AuthContextType | null>(null)

type AuthProviderProps = {
  children: ReactNode
}

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const [token, setToken] =
    useState<string | null>(null)
  const [isLoading, setIsLoading] =
    useState(true)

  const loadToken = async () => {
    try {
      const storedToken =
        await tokenStorage.getToken()

      setToken(storedToken)
    } catch (error) {
      logger.error(
        '[AuthContext] Error loading token',
        error,
      )
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadToken()
  }, [])

  const login = async (
    newToken: string,
  ) => {
    try {
      await tokenStorage.saveToken(
        newToken,
      )

      setToken(newToken)
    } catch (error) {
      logger.error(
        '[AuthContext] Error saving token',
        error,
      )

      throw error
    }
  }

  const logout = async () => {
    try {
      await tokenStorage.removeToken()

      setToken(null)
    } catch (error) {
      logger.error(
        '[AuthContext] Error removing token',
        error,
      )

      throw error
    }
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated:
          token !== null,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context =
    useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider',
    )
  }

  return context
}