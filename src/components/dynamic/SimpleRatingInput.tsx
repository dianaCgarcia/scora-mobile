import type { ComponentProps } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

import { colors, radius, spacing } from '../../theme'
import { AppText } from '../AppText'

type SimpleRatingInputProps = {
  value: boolean | null
  onChange: (value: boolean | null) => void
}

export function SimpleRatingInput({ value, onChange }: SimpleRatingInputProps) {
  const { t } = useTranslation()

  return (
    <View style={styles.row}>
      <Option
        icon="thumb-up"
        label={t('ratings.like')}
        isSelected={value === true}
        onPress={() => onChange(value === true ? null : true)}
      />
      <Option
        icon="thumb-down"
        label={t('ratings.dislike')}
        isSelected={value === false}
        onPress={() => onChange(value === false ? null : false)}
      />
    </View>
  )
}

type OptionProps = {
  icon: ComponentProps<typeof MaterialIcons>['name']
  label: string
  isSelected: boolean
  onPress: () => void
}

function Option({ icon, label, isSelected, onPress }: OptionProps) {
  const color = isSelected ? colors.roseStrong : colors.textMuted

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: isSelected }}
      onPress={onPress}
      style={[styles.option, isSelected && styles.selected]}
    >
      <MaterialIcons name={icon} size={28} color={color} />
      <AppText variant="bodySmall" color={color} style={styles.label}>
        {label}
      </AppText>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  option: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  selected: {
    borderColor: colors.rose,
    backgroundColor: colors.roseSoft,
  },
  label: {
    fontWeight: '600',
  },
})
