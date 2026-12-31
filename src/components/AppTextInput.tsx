import { useState, type ComponentProps, type Ref } from 'react'
import {
  StyleSheet,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
} from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

import { colors, radius, spacing, typography } from '../theme'
import { FormField } from './FormField'
import { IconButton } from './IconButton'

type AppTextInputProps = Omit<TextInputProps, 'style'> & {
  ref?: Ref<TextInputInstance>
  label?: string
  required?: boolean
  hint?: string
  error?: string
  icon?: ComponentProps<typeof MaterialIcons>['name']
  /** Muestra el botón para ver u ocultar lo escrito. */
  password?: boolean
}

export function AppTextInput({
  ref,
  label,
  required,
  hint,
  error,
  icon,
  password = false,
  multiline,
  onFocus,
  onBlur,
  ...props
}: AppTextInputProps) {
  const { t } = useTranslation()
  const [isFocused, setIsFocused] = useState(false)
  const [isRevealed, setIsRevealed] = useState(false)

  return (
    <FormField label={label} required={required} hint={hint} error={error}>
      <View
        style={[
          styles.container,
          isFocused && styles.focused,
          error !== undefined && styles.invalid,
        ]}
      >
        {icon && (
          <MaterialIcons name={icon} size={20} color={colors.placeholder} />
        )}

        <TextInput
          accessibilityLabel={label ?? props.placeholder}
          placeholderTextColor={colors.placeholder}
          {...props}
          ref={ref}
          multiline={multiline}
          secureTextEntry={password && !isRevealed}
          onFocus={(event) => {
            setIsFocused(true)
            onFocus?.(event)
          }}
          onBlur={(event) => {
            setIsFocused(false)
            onBlur?.(event)
          }}
          style={[styles.input, multiline && styles.multiline]}
        />

        {password && (
          <IconButton
            icon={isRevealed ? 'visibility-off' : 'visibility'}
            label={t(isRevealed ? 'auth.hidePassword' : 'auth.showPassword')}
            color={colors.textMuted}
            onPress={() => setIsRevealed((value) => !value)}
          />
        )}
      </View>
    </FormField>
  )
}

const styles = StyleSheet.create({
  container: {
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
  focused: {
    borderColor: colors.primary,
  },
  invalid: {
    borderColor: colors.rose,
  },
  input: {
    flex: 1,
    // Sin esto, en web el input no se achica por debajo de su ancho natural.
    minWidth: 0,
    paddingVertical: 12,
    fontSize: typography.body.fontSize,
    color: colors.text,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
})
