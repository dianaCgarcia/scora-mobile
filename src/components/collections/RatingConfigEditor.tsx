import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { colors, spacing } from '../../theme'
import { AppCard } from '../AppCard'
import { AppText } from '../AppText'
import { AppTextInput } from '../AppTextInput'
import { Banner } from '../Banner'
import { SegmentedControl } from '../SegmentedControl'
import { SwitchRow } from '../SwitchRow'
import type { RatingDraft, RatingDraftError } from './ratingDraft'

type RatingConfigEditorProps = {
  draft: RatingDraft
  onChange: (draft: RatingDraft) => void
  error?: RatingDraftError
  /** Con evaluaciones registradas, la escala ya no se puede cambiar. */
  locked?: boolean
}

export function RatingConfigEditor({
  draft,
  onChange,
  error,
  locked = false,
}: RatingConfigEditorProps) {
  const { t } = useTranslation()

  return (
    <View style={styles.container}>
      {locked && (
        <Banner icon="lock-outline" message={t('collectionForm.ratingLocked')} />
      )}

      <SegmentedControl
        disabled={locked}
        value={draft.ratingType}
        onChange={(ratingType) => onChange({ ...draft, ratingType })}
        options={[
          { value: 'NUMERIC', label: t('ratings.numeric'), icon: 'star' },
          { value: 'SIMPLE', label: t('ratings.simple'), icon: 'thumb-up' },
        ]}
      />

      {draft.ratingType === 'NUMERIC' && (
        <AppCard style={styles.numeric}>
          <View style={styles.range}>
            <View style={styles.limit}>
              <AppTextInput
                label={t('collectionForm.min')}
                value={draft.min}
                editable={!locked}
                keyboardType="numbers-and-punctuation"
                onChangeText={(min) => onChange({ ...draft, min })}
              />
            </View>
            <View style={styles.limit}>
              <AppTextInput
                label={t('collectionForm.max')}
                value={draft.max}
                editable={!locked}
                keyboardType="numbers-and-punctuation"
                onChangeText={(max) => onChange({ ...draft, max })}
              />
            </View>
          </View>

          {error && (
            <AppText variant="label" color={colors.roseStrong}>
              {t(`collectionForm.ratingErrors.${error}`)}
            </AppText>
          )}

          <SwitchRow
            label={t('collectionForm.allowDecimals')}
            hint={t('collectionForm.allowDecimalsHint')}
            value={draft.allowDecimals}
            disabled={locked}
            onChange={(allowDecimals) => onChange({ ...draft, allowDecimals })}
          />
        </AppCard>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  numeric: {
    gap: spacing.md,
  },
  range: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  limit: {
    flex: 1,
  },
})
