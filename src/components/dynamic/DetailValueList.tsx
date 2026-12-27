import { StyleSheet, View } from 'react-native'

import type { DetailValue } from '../../types/models'
import { colors, spacing } from '../../theme'
import { AppCard } from '../AppCard'
import { AppText } from '../AppText'
import { Badge } from '../Badge'
import { formatDetailValue } from './fieldValues'

/** Ficha técnica de un ítem, en modo lectura. */
export function DetailValueList({ values }: { values: DetailValue[] }) {
  return (
    <AppCard padding={false}>
      {values.map((value, index) => (
        <View
          key={value.id}
          style={[styles.row, index > 0 && styles.separator]}
        >
          <AppText
            variant="bodySmall"
            color={colors.textMuted}
            style={styles.name}
          >
            {value.field.name}
          </AppText>

          {value.field.type === 'MULTI_STRING' ? (
            <View style={styles.tags}>
              {value.valueStringArray.map((tag) => (
                <Badge key={tag} label={tag} tone="primary" />
              ))}
            </View>
          ) : (
            <AppText variant="bodySmall" align="right" style={styles.value}>
              {formatDetailValue(value)}
            </AppText>
          )}
        </View>
      ))}
    </AppCard>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  separator: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  name: {
    flexShrink: 0,
    maxWidth: '45%',
  },
  value: {
    flex: 1,
    fontWeight: '600',
  },
  tags: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: 6,
  },
})
