import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import type { DetailField } from '../../types/models'
import { spacing } from '../../theme'
import type { FieldFilter, ItemFilters } from '../../utils/itemFilters'
import { formatNumber } from '../../utils/rating'
import { Chip } from '../Chip'

type ActiveFiltersProps = {
  fields: DetailField[]
  filters: ItemFilters
  onChange: (filters: ItemFilters) => void
}

function describe({ values, min, max }: FieldFilter): string {
  if (values) {
    return values.length > 1
      ? `${values[0]} +${values.length - 1}`
      : values[0]
  }
  if (min !== undefined && max !== undefined) {
    return min === max
      ? formatNumber(min)
      : `${formatNumber(min)}–${formatNumber(max)}`
  }
  return min !== undefined ? `≥ ${formatNumber(min)}` : `≤ ${formatNumber(max!)}`
}

/** Filtros aplicados. Tocar uno lo quita. */
export function ActiveFilters({
  fields,
  filters,
  onChange,
}: ActiveFiltersProps) {
  const { t } = useTranslation()

  return (
    <View style={styles.container}>
      {fields.map((field) => {
        const filter = filters[field.id]
        if (!filter) return null

        return (
          <Chip
            key={field.id}
            label={`${field.name}: ${describe(filter)}`}
            selected
            icon="close"
            accessibilityLabel={t('filters.remove', { name: field.name })}
            onPress={() => {
              const { [field.id]: _removed, ...rest } = filters
              onChange(rest)
            }}
          />
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
})
