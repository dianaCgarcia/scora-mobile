import { StyleSheet, TextInput, View } from 'react-native'
import Slider from '@react-native-community/slider'
import { useTranslation } from 'react-i18next'

import type { RatingConfig } from '../../types/models'
import { colors, spacing } from '../../theme'
import {
  formatNumber,
  formatScale,
  getRatingBounds,
  getRatingLevel,
  isValidRating,
} from '../../utils/rating'
import { parseDecimal } from '../../utils/validation'
import { AppText } from '../AppText'

const DECIMAL_STEP = 0.1

type NumericRatingInputProps = {
  config: RatingConfig
  /** Lo que se ve en el campo. Puede estar incompleto mientras se escribe. */
  text: string
  onChangeText: (text: string) => void
}

/**
 * Slider más un campo editable: el slider avanza de a 0.1 y el campo permite
 * escribir un valor exacto, como 8.75.
 */
export function NumericRatingInput({
  config,
  text,
  onChangeText,
}: NumericRatingInputProps) {
  const { t } = useTranslation()
  const { min, max } = getRatingBounds(config)
  const value = parseDecimal(text)
  const isValid = value !== null && isValidRating(value, config)

  const status = isValid
    ? t(`ratings.levels.${getRatingLevel(value, config)}`)
    : text
      ? t(
          config.allowDecimals
            ? 'ratings.errors.decimalRange'
            : 'ratings.errors.integerRange',
          { min: formatNumber(min), max: formatNumber(max) },
        )
      : t('ratings.prompt')

  return (
    <View style={styles.container}>
      <View style={styles.scoreRow}>
        <TextInput
          accessibilityLabel={t('ratings.scoreLabel')}
          value={text}
          onChangeText={onChangeText}
          keyboardType={min < 0 ? 'numbers-and-punctuation' : 'decimal-pad'}
          placeholder="–"
          placeholderTextColor={colors.placeholder}
          selectTextOnFocus
          maxLength={8}
          style={styles.score}
        />
        <AppText variant="heading" color={colors.textMuted}>
          / {formatNumber(max)}
        </AppText>
      </View>

      <AppText
        variant="label"
        align="center"
        color={
          isValid
            ? colors.amberStrong
            : text
              ? colors.roseStrong
              : colors.textMuted
        }
      >
        {status}
      </AppText>

      <Slider
        accessibilityLabel={t('ratings.sliderLabel', {
          scale: formatScale(config),
        })}
        minimumValue={min}
        maximumValue={max}
        step={config.allowDecimals ? DECIMAL_STEP : 1}
        value={isValid ? value : min}
        onValueChange={(next) =>
          onChangeText(
            formatNumber(
              config.allowDecimals ? Number(next.toFixed(1)) : Math.round(next),
            ),
          )
        }
        minimumTrackTintColor={colors.amber}
        maximumTrackTintColor={colors.borderStrong}
        thumbTintColor={colors.amber}
        style={styles.slider}
      />

      <View style={styles.limits}>
        <AppText variant="label" color={colors.textMuted}>
          {formatNumber(min)}
        </AppText>
        <AppText variant="label" color={colors.textMuted}>
          {formatNumber(max)}
        </AppText>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  score: {
    width: 128,
    paddingVertical: spacing.xs,
    textAlign: 'center',
    fontSize: 44,
    fontWeight: '800',
    color: colors.text,
    borderBottomWidth: 2,
    borderBottomColor: colors.border,
  },
  slider: {
    width: '100%',
    height: 44,
  },
  limits: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
})
