import { useRef, useState } from 'react'
import { StyleSheet, View, type TextInputInstance } from 'react-native'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { getErrorKey } from '../../api/errors'
import { AppButton } from '../../components/AppButton'
import { AppScreen } from '../../components/AppScreen'
import { AppText } from '../../components/AppText'
import { AppTextInput } from '../../components/AppTextInput'
import { Banner } from '../../components/Banner'
import { LanguageSelector } from '../../components/LanguageSelector'
import { PasswordStrength } from '../../components/PasswordStrength'
import { ScreenHeader } from '../../components/ScreenHeader'
import { useAuth } from '../../context/AuthContext'
import { authService } from '../../services/authService'
import { colors, spacing } from '../../theme'
import type { AuthScreenProps } from '../../types/navigation'
import { isEmail, MIN_PASSWORD_LENGTH } from '../../utils/validation'

export function RegisterScreen({ navigation }: AuthScreenProps<'Register'>) {
  const { t, i18n } = useTranslation()
  const { signIn } = useAuth()
  const emailRef = useRef<TextInputInstance>(null)
  const passwordRef = useRef<TextInputInstance>(null)

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showErrors, setShowErrors] = useState(false)

  const register = useMutation({
    mutationFn: async () =>
      signIn(
        await authService.register({
          username: username.trim(),
          email: email.trim(),
          password,
          language: i18n.language === 'es' ? 'ES' : 'EN',
        }),
      ),
  })

  const usernameError = !username.trim() ? t('auth.errors.username') : undefined
  const emailError = !isEmail(email.trim()) ? t('auth.errors.email') : undefined
  const passwordError =
    password.length < MIN_PASSWORD_LENGTH
      ? t('auth.errors.passwordLength', { count: MIN_PASSWORD_LENGTH })
      : undefined

  const submit = () => {
    setShowErrors(true)
    if (usernameError || emailError || passwordError) return
    register.mutate()
  }

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      header={<ScreenHeader actions={<LanguageSelector />} />}
    >
      <View style={styles.intro}>
        <AppText variant="title" accessibilityRole="header">
          {t('auth.registerTitle')}
        </AppText>
        <AppText color={colors.textMuted}>{t('auth.registerSubtitle')}</AppText>
      </View>

      {register.error && (
        <Banner tone="error" message={t(getErrorKey(register.error))} />
      )}

      <AppTextInput
        label={t('auth.username')}
        icon="alternate-email"
        placeholder={t('auth.usernamePlaceholder')}
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username-new"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
        error={showErrors ? usernameError : undefined}
      />

      <AppTextInput
        ref={emailRef}
        label={t('auth.email')}
        icon="mail-outline"
        placeholder={t('auth.emailPlaceholder')}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        keyboardType="email-address"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
        error={showErrors ? emailError : undefined}
      />

      <AppTextInput
        ref={passwordRef}
        label={t('auth.password')}
        icon="lock-outline"
        password
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
        autoComplete="new-password"
        returnKeyType="go"
        onSubmitEditing={submit}
        error={showErrors ? passwordError : undefined}
      />

      <PasswordStrength password={password} />

      <AppButton
        title={t('auth.register')}
        onPress={submit}
        loading={register.isPending}
      />

      <AppButton
        title={t('auth.goToLogin')}
        variant="ghost"
        size="small"
        onPress={() => navigation.replace('Login')}
      />
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: 20,
  },
  intro: {
    gap: spacing.xs,
  },
})
