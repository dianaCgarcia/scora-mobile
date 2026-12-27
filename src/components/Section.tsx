import type { ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'

import { colors } from '../theme'
import { AppText } from './AppText'

type SectionProps = {
  title: string
  description?: string
  children: ReactNode
}

export function Section({ title, description, children }: SectionProps) {
  return (
    <View style={styles.container}>
      <View>
        <AppText variant="heading" accessibilityRole="header">
          {title}
        </AppText>
        {description && (
          <AppText variant="bodySmall" color={colors.textMuted}>
            {description}
          </AppText>
        )}
      </View>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
})
