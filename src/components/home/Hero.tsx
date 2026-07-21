import React from 'react'
import { StyleSheet, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

import { RootNavigationProp } from '../../types/navigation'

import { AppButton } from '../AppButton'
import { AppText } from '../AppText'
import { HeroIllustration } from './HeroIllustration'

import {
  spacing,
} from '../../theme'

export function Hero() {
  const navigation = useNavigation<RootNavigationProp>()
  const { t } = useTranslation()

  return (
    <>
      <HeroIllustration />

      <AppText
        variant="title"
        style={styles.title}
      >
        {t('home.title')}
      </AppText>

      <AppText style={styles.description}>
        {t('home.description')}
      </AppText>

      <View style={styles.buttonsContainer}>
        <AppButton
          title={t('home.createAccount')}
          fullWidth
          icon={
            <MaterialIcons
              name="arrow-forward"
              size={20}
              color="white"
            />
          }
          onPress={() => {}}
        />

        <View style={styles.secondaryButton}>
          <AppButton
            title={t('home.login')}
            fullWidth
            variant="ghost"
            onPress={() => navigation.navigate('Login')}
          />
        </View>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  title: {
    textAlign: 'center',
    marginTop: spacing.lg,
  },

  description: {
    textAlign: 'center',
    marginTop: spacing.md,
  },

  buttonsContainer: {
    width: '100%',
    marginTop: spacing.xl,
  },

  secondaryButton: {
    marginTop: spacing.md,
  },
})