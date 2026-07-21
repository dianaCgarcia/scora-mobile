import {
  StyleSheet,
  TextInput,
  type TextInputProps,
} from 'react-native'

import {
  colors,
  radius,
  spacing,
} from '../theme'

type AppTextInputProps = TextInputProps

export function AppTextInput(
  props: AppTextInputProps,
) {
  return (
    <TextInput
      placeholderTextColor={colors.textMuted}
      style={styles.input}
      {...props}
    />
  )
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.surface,

    borderWidth: 1,
    borderColor: colors.border,

    borderRadius: radius.md,

    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
})