import React from 'react'
import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppText } from '../AppText'

import {
  spacing,
} from '../../theme'

export function Footer() {
  const { t } = useTranslation()

  return (
    <View style={styles.container}>
      <AppText variant="label">
        {t('home.footer.copyright')}
      </AppText>

      <View style={styles.links}>
        <AppText variant="label">
          {t('home.footer.privacy')}
        </AppText>

        <AppText variant="label">
          {t('home.footer.terms')}
        </AppText>

        <AppText variant="label">
          {t('home.footer.support')}
        </AppText>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },

  links: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.sm,
  },
})