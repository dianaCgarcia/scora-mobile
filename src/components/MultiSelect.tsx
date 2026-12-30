import { useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

import { colors, radius, spacing } from '../theme'
import { AppText } from './AppText'
import { Chip } from './Chip'
import { FormField } from './FormField'
import { OptionPickerModal } from './OptionPickerModal'

type MultiSelectProps = {
  label: string
  options: string[]
  selected: string[]
  onChange: (selected: string[]) => void
  /** Al cerrar la lista o quitar un valor desde afuera, no con cada toque. */
  onCommit?: () => void
  placeholder: string
  canCreate?: boolean
  required?: boolean
  error?: string
}

/** Campo que abre la lista de opciones y muestra debajo las elegidas. */
export function MultiSelect({
  label,
  options,
  selected,
  onChange,
  onCommit,
  placeholder,
  canCreate,
  required,
  error,
}: MultiSelectProps) {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <FormField label={label} required={required} error={error}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${placeholder}`}
        onPress={() => setIsOpen(true)}
        style={[styles.trigger, error !== undefined && styles.invalid]}
      >
        <AppText
          color={selected.length > 0 ? colors.text : colors.placeholder}
          numberOfLines={1}
          style={styles.value}
        >
          {selected.length > 0
            ? t('picker.selectedCount', { count: selected.length })
            : placeholder}
        </AppText>
        <MaterialIcons name="expand-more" size={24} color={colors.textMuted} />
      </Pressable>

      {selected.length > 0 && (
        <View style={styles.chips}>
          {selected.map((option) => (
            <Chip
              key={option}
              label={option}
              selected
              icon="close"
              accessibilityLabel={t('fields.removeTag', { tag: option })}
              onPress={() => {
                onChange(selected.filter((current) => current !== option))
                onCommit?.()
              }}
            />
          ))}
        </View>
      )}

      {isOpen && (
        <OptionPickerModal
          title={label}
          options={options}
          selected={selected}
          onChange={onChange}
          onClose={() => {
            setIsOpen(false)
            onCommit?.()
          }}
          canCreate={canCreate}
        />
      )}
    </FormField>
  )
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 50,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  invalid: {
    borderColor: colors.rose,
  },
  value: {
    flex: 1,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },
})
