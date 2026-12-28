import { useEffect, useState } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import { queryClient } from './src/api/queryClient'
import { SlowServerNotice } from './src/components/SlowServerNotice'
import { AuthProvider } from './src/context/AuthContext'
import { FeedbackProvider } from './src/context/FeedbackContext'
import { restoreLanguage } from './src/i18n'
import { RootNavigator } from './src/navigation/RootNavigator'

export default function App() {
  const [languageReady, setLanguageReady] = useState(false)

  useEffect(() => {
    void restoreLanguage().finally(() => setLanguageReady(true))
  }, [])

  if (!languageReady) return null

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <QueryClientProvider client={queryClient}>
        <FeedbackProvider>
          <AuthProvider>
            <RootNavigator />
            <SlowServerNotice />
          </AuthProvider>
        </FeedbackProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  )
}
