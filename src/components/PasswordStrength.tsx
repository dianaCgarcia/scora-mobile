import { StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

import { colors, radius, spacing } from '../theme'
import { MIN_PASSWORD_LENGTH } from '../utils/validation'
import { AppText } from './AppText'

const levelColors = [
  colors.border,
  colors.rose,
  colors.amber,
  colors.amber,
  colors.emerald,
]

/** Solo el largo es obligatorio: el resto son recomendaciones. */
export function PasswordStrength({ password }: { password: string }) {
  const { t } = useTranslation()

  const requirements = [
    {
      key: 'length',
      isMet: password.length >= MIN_PASSWORD_LENGTH,
      label: t('auth.requirements.length', { count: MIN_PASSWORD_LENGTH }),
    },
    {
      key: 'case',
      isMet: /[a-z]/.test(password) && /[A-Z]/.test(password),
      label: t('auth.requirements.case'),
    },
    {
      key: 'number',
      isMet: /\d/.test(password),
      label: t('auth.requirements.number'),
    },
    {
      key: 'symbol',
      isMet: /[^A-Za-z0-9\s]/.test(password),
      label: t('auth.requirements.symbol'),
    },
  ]
  const level = requirements.filter(({ isMet }) => isMet).length

  return (
    <View style={styles.container}>
      <View style={styles.meter}>
        {requirements.map(({ key }, index) => (
          <View
            key={key}
            style={[
              styles.segment,
              {
                backgroundColor:
                  index < level ? levelColors[level] : colors.border,
              },
            ]}
          />
        ))}
      </View>

      <View style={styles.requirements}>
        {requirements.map(({ key, isMet, label }) => (
          <View key={key} style={styles.requirement}>
            <MaterialIcons
              name={isMet ? 'check-circle' : 'radio-button-unchecked'}
              size={16}
              color={isMet ? colors.emerald : colors.placeholder}
            />
            <AppText
              variant="label"
              color={isMet ? colors.emeraldStrong : colors.textMuted}
              style={styles.requirementLabel}
            >
              {label}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  meter: {
    flexDirection: 'row',
    gap: 6,
  },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: radius.full,
  },
  requirements: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: spacing.sm,
  },
  requirement: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  requirementLabel: {
    flex: 1,
    fontWeight: '500',
  },
})
