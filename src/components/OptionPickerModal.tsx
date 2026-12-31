import { useMemo, useState } from 'react'
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import {
  initialWindowMetrics,
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context'
import { useTranslation } from 'react-i18next'

import { colors, spacing } from '../theme'
import { matchesSearch } from '../utils/search'
import { sortAlphabetically } from '../utils/text'
import { normalizeTag } from '../utils/validation'
import { AppButton } from './AppButton'
import { AppText } from './AppText'
import { AppTextInput } from './AppTextInput'
import { Chip } from './Chip'
import { IconButton } from './IconButton'

type OptionPickerModalProps = {
  title: string
  options: string[]
  selected: string[]
  onChange: (selected: string[]) => void
  onClose: () => void
  /** Permite agregar lo escrito cuando no está en la lista. */
  canCreate?: boolean
}

/** Lista alfabética con búsqueda y selección múltiple. */
export function OptionPickerModal({
  title,
  options,
  selected,
  onChange,
  onClose,
  canCreate = false,
}: OptionPickerModalProps) {
  const { t } = useTranslation()
  const [search, setSearch] = useState('')

  // Los valores recién creados están seleccionados, pero no en options.
  const sorted = useMemo(
    () => sortAlphabetically([...new Set([...options, ...selected])]),
    [options, selected],
  )
  const visible = useMemo(
    () => sorted.filter((option) => matchesSearch(search, [option])),
    [sorted, search],
  )

  const typed = normalizeTag(search)
  const newOption = canCreate && typed && !sorted.includes(typed) ? typed : null

  const toggle = (option: string) =>
    onChange(
      selected.includes(option)
        ? selected.filter((current) => current !== option)
        : sortAlphabetically([...selected, option]),
    )

  const create = (option: string) => {
    onChange(sortAlphabetically([...selected, option]))
    setSearch('')
  }

  const submitSearch = () => {
    if (newOption) {
      create(newOption)
    } else if (sorted.includes(typed) && !selected.includes(typed)) {
      create(typed)
    }
  }

  return (
    <Modal
      animationType="slide"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}
    >
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <SafeAreaView style={styles.screen}>
          <KeyboardAvoidingView behavior="padding" style={styles.flex}>
            <View style={styles.header}>
              <AppText
                variant="heading"
                numberOfLines={1}
                accessibilityRole="header"
                style={styles.title}
              >
                {title}
              </AppText>
              <IconButton
                icon="close"
                label={t('common.close')}
                onPress={onClose}
              />
            </View>

            <View style={styles.search}>
              <AppTextInput
                icon="search"
                placeholder={t(
                  canCreate ? 'picker.searchOrAdd' : 'picker.search',
                )}
                value={search}
                onChangeText={setSearch}
                onSubmitEditing={submitSearch}
                submitBehavior="submit"
                autoCorrect={false}
                returnKeyType="done"
              />
            </View>

            {selected.length > 0 && (
              <ScrollView
                horizontal
                keyboardShouldPersistTaps="handled"
                showsHorizontalScrollIndicator={false}
                style={styles.selectedRow}
                contentContainerStyle={styles.selected}
              >
                {selected.map((option) => (
                  <Chip
                    key={option}
                    label={option}
                    selected
                    icon="close"
                    accessibilityLabel={t('fields.removeTag', { tag: option })}
                    onPress={() => toggle(option)}
                  />
                ))}
              </ScrollView>
            )}

            <FlatList
              data={visible}
              extraData={selected}
              keyExtractor={(option) => option}
              keyboardShouldPersistTaps="handled"
              initialNumToRender={20}
              style={styles.flex}
              contentContainerStyle={styles.list}
              ListHeaderComponent={
                newOption ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={t('fields.addTagNamed', {
                      tag: newOption,
                    })}
                    onPress={() => create(newOption)}
                    style={styles.row}
                  >
                    <MaterialIcons
                      name="add-circle-outline"
                      size={22}
                      color={colors.primary}
                    />
                    <AppText color={colors.primary} style={styles.rowText}>
                      {t('fields.addTagNamed', { tag: newOption })}
                    </AppText>
                  </Pressable>
                ) : undefined
              }
              ListEmptyComponent={
                newOption ? undefined : (
                  <AppText
                    variant="bodySmall"
                    color={colors.textMuted}
                    align="center"
                    style={styles.empty}
                  >
                    {t(search.trim() ? 'common.noResults' : 'picker.empty')}
                  </AppText>
                )
              }
              renderItem={({ item }) => (
                <OptionRow
                  label={item}
                  isSelected={selected.includes(item)}
                  onPress={() => toggle(item)}
                />
              )}
            />

            <View style={styles.footer}>
              <AppButton
                title={
                  selected.length > 0
                    ? t('picker.doneCount', { count: selected.length })
                    : t('picker.done')
                }
                onPress={onClose}
              />
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  )
}

function OptionRow({
  label,
  isSelected,
  onPress,
}: {
  label: string
  isSelected: boolean
  onPress: () => void
}) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked: isSelected }}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <MaterialIcons
        name={isSelected ? 'check-box' : 'check-box-outline-blank'}
        size={22}
        color={isSelected ? colors.primary : colors.placeholder}
      />
      <AppText style={styles.rowText}>{label}</AppText>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    paddingLeft: spacing.md,
    paddingRight: spacing.sm,
  },
  title: {
    flex: 1,
  },
  search: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  selectedRow: {
    flexGrow: 0,
    flexShrink: 0,
  },
  selected: {
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  list: {
    paddingBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  pressed: {
    backgroundColor: colors.surfaceMuted,
  },
  rowText: {
    flex: 1,
  },
  empty: {
    padding: spacing.xl,
  },
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
})
