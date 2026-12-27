import type { ComponentProps } from 'react'
import { StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'

import { colors, radius } from '../theme'
import { AppText } from './AppText'

export type BadgeTone = 'primary' | 'amber' | 'rose' | 'emerald' | 'neutral'

type BadgeProps = {
  label: string
  tone?: BadgeTone
  icon?: ComponentProps<typeof MaterialIcons>['name']
}

const tones: Record<
  BadgeTone,
  { background: string; text: string; icon: string }
> = {
  primary: {
    background: colors.primarySoft,
    text: colors.primary,
    icon: colors.primary,
  },
  amber: {
    background: colors.amberSoft,
    text: colors.amberStrong,
    icon: colors.amber,
  },
  rose: {
    background: colors.roseSoft,
    text: colors.roseStrong,
    icon: colors.rose,
  },
  emerald: {
    background: colors.emeraldSoft,
    text: colors.emeraldStrong,
    icon: colors.emerald,
  },
  neutral: {
    background: colors.surfaceMuted,
    text: colors.textMuted,
    icon: colors.textMuted,
  },
}

export function Badge({ label, tone = 'neutral', icon }: BadgeProps) {
  const { background, text, icon: iconColor } = tones[tone]

  return (
    <View style={[styles.container, { backgroundColor: background }]}>
      {icon && <MaterialIcons name={icon} size={14} color={iconColor} />}
      <AppText
        variant="label"
        color={text}
        numberOfLines={1}
        style={styles.label}
      >
        {label}
      </AppText>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    maxWidth: '100%',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  label: {
    flexShrink: 1,
  },
})
