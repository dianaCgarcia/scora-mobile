import { useState } from 'react'

import { StyleSheet, Text, View } from 'react-native'

import { useNavigation } from '@react-navigation/native'
import type { RootNavigationProp } from '../types/navigation'

import { authService } from '../services/authService'
import { useAuth } from '../context/AuthContext'

import { useTranslation } from 'react-i18next'
import { colors, spacing, } from '../theme'

import { AppTextInput } from '../components/AppTextInput'
import { AppButton } from '../components/AppButton'
import { logger } from '../utils/logger'

export function LoginScreen() {
	const navigation = useNavigation<RootNavigationProp>()
  const { login } = useAuth()
  const { t } = useTranslation()

  const [credential, setCredential] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async () => {
    try {
      const response = await authService.login({
        credential,
        password,
      })
      await login(response.token)
      logger.info('[LoginScreen] Login successful',)
    } catch (error) {
      logger.error('[LoginScreen] Login failed', error)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SCORA</Text>

      <Text style={styles.subtitle}>
        {t('auth.title')}
      </Text>
      <View style={styles.form}>
        <AppTextInput
          placeholder={t('auth.credential')}
          value={credential}
          onChangeText={setCredential}
        />

        <AppTextInput
          placeholder={t('auth.password')}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <AppButton
          title={t('auth.login')}
          onPress={handleLogin}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#fff',
    marginTop: 12,
    fontSize: 18,
  },

  form: {
    width: '100%',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
})