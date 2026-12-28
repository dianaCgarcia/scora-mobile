import type { ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useTranslation } from 'react-i18next'

import { spacing } from '../theme'
import { AppText } from './AppText'
import { IconButton } from './IconButton'

type ScreenHeaderProps = {
  title?: string
  actions?: ReactNode
}

export function ScreenHeader({ title, actions }: ScreenHeaderProps) {
  const navigation = useNavigation()
  const { t } = useTranslation()

  return (
    <View style={styles.container}>
      <IconButton
        icon="arrow-back"
        label={t('common.back')}
        onPress={() => navigation.goBack()}
      />
      <AppText
        variant="heading"
        numberOfLines={1}
        accessibilityRole="header"
        style={styles.title}
      >
        {title}
      </AppText>
      {actions}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 56,
    paddingHorizontal: spacing.sm,
  },
  title: {
    flex: 1,
  },
})
