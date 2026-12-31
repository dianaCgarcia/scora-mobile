import { useMemo, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppButton } from '../../components/AppButton'
import { AppScreen } from '../../components/AppScreen'
import { AppText } from '../../components/AppText'
import { AppTextInput } from '../../components/AppTextInput'
import { FormField } from '../../components/FormField'
import { MultiSelect } from '../../components/MultiSelect'
import { ScreenHeader } from '../../components/ScreenHeader'
import { SkeletonList } from '../../components/Skeleton'
import { ErrorState } from '../../components/StateMessage'
import { useCollection } from '../../hooks/useCollections'
import { useItems } from '../../hooks/useItems'
import { colors, spacing } from '../../theme'
import type { DetailField, Item } from '../../types/models'
import type { MainScreenProps } from '../../types/navigation'
import {
  dropUnavailableValues,
  emptyFilterDraft,
  getAvailableValues,
  matchesFilters,
  toFilterDrafts,
  toItemFilters,
  validateFilterDraft,
  type FilterDraft,
  type ItemFilters,
} from '../../utils/itemFilters'

type Props = MainScreenProps<'ItemFilters'>

export function ItemFiltersScreen(props: Props) {
  const { t } = useTranslation()
  const { collectionId } = props.route.params
  const collection = useCollection(collectionId)
  const items = useItems(collectionId)

  if (collection.data && items.data) {
    return (
      <FiltersForm
        {...props}
        fields={collection.data.detailFields}
        items={items.data}
      />
    )
  }

  const error = collection.error ?? items.error

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      header={<ScreenHeader title={t('filters.title')} />}
    >
      {error ? (
        <ErrorState
          error={error}
          onRetry={() => {
            void collection.refetch()
            void items.refetch()
          }}
        />
      ) : (
        <SkeletonList />
      )}
    </AppScreen>
  )
}

function FiltersForm({
  navigation,
  route,
  fields,
  items,
}: Props & { fields: DetailField[]; items: Item[] }) {
  const { t } = useTranslation()
  const { collectionId, filters } = route.params
  const [drafts, setDrafts] = useState(() => toFilterDrafts(filters))

  const hasErrors = Object.values(drafts).some(validateFilterDraft)
  const nextFilters = useMemo(() => toItemFilters(drafts), [drafts])
  const count = useMemo(
    () => items.filter((item) => matchesFilters(item, nextFilters)).length,
    [items, nextFilters],
  )

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      header={
        <ScreenHeader
          title={t('filters.title')}
          actions={
            <AppButton
              title={t('filters.clear')}
              variant="ghost"
              size="small"
              disabled={Object.keys(nextFilters).length === 0 && !hasErrors}
              onPress={() => setDrafts({})}
            />
          }
        />
      }
      footer={
        <AppButton
          title={
            hasErrors
              ? t('filters.apply')
              : t('filters.showResults', { count })
          }
          disabled={hasErrors}
          onPress={() =>
            navigation.popTo('CollectionDetail', {
              collectionId,
              filters: nextFilters,
            })
          }
        />
      }
    >
      <AppText variant="bodySmall" color={colors.textMuted}>
        {t('filters.description')}
      </AppText>

      {fields.map((field) => (
        <FieldFilterInput
          key={field.id}
          field={field}
          items={items}
          filters={nextFilters}
          draft={drafts[field.id] ?? emptyFilterDraft}
          onChange={(draft) =>
            setDrafts((current) => ({ ...current, [field.id]: draft }))
          }
          onCommit={() =>
            setDrafts((current) =>
              dropUnavailableValues(items, current, field.id),
            )
          }
        />
      ))}
    </AppScreen>
  )
}

function FieldFilterInput({
  field,
  items,
  filters,
  draft,
  onChange,
  onCommit,
}: {
  field: DetailField
  items: Item[]
  filters: ItemFilters
  draft: FilterDraft
  onChange: (draft: FilterDraft) => void
  onCommit: () => void
}) {
  const { t } = useTranslation()
  const options = useMemo(
    () => getAvailableValues(items, filters, field.id),
    [items, filters, field.id],
  )

  if (field.type === 'STRING' || field.type === 'MULTI_STRING') {
    return (
      <MultiSelect
        label={field.name}
        placeholder={t('filters.any')}
        options={options}
        selected={draft.values}
        onChange={(values) => onChange({ ...draft, values })}
        onCommit={onCommit}
      />
    )
  }

  const error = validateFilterDraft(draft)
  const keyboardType =
    field.type === 'YEAR' ? 'number-pad' : 'numbers-and-punctuation'

  return (
    <FormField
      label={field.name}
      error={error && t(`filters.errors.${error}`)}
    >
      <View style={styles.range}>
        <View style={styles.limit}>
          <AppTextInput
            placeholder={t('filters.from')}
            accessibilityLabel={`${field.name}: ${t('filters.from')}`}
            keyboardType={keyboardType}
            value={draft.min}
            onChangeText={(min) => onChange({ ...draft, min })}
          />
        </View>
        <View style={styles.limit}>
          <AppTextInput
            placeholder={t('filters.to')}
            accessibilityLabel={`${field.name}: ${t('filters.to')}`}
            keyboardType={keyboardType}
            value={draft.max}
            onChangeText={(max) => onChange({ ...draft, max })}
          />
        </View>
      </View>
    </FormField>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.lg,
    paddingTop: spacing.sm,
  },
  range: {
    flexDirection: 'row',
    gap: 12,
  },
  limit: {
    flex: 1,
  },
})
