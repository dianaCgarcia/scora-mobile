import React from 'react'
import { StyleSheet, View, } from 'react-native'

import { AppScreen } from '../components/AppScreen'
import { AppLogo } from '../components/AppLogo'
import { LanguageSelector } from '../components/LanguageSelector'
import { Hero } from '../components/home/Hero'
import { spacing } from '../theme'
import { FeaturesSection } from '../components/home/FeaturesSection'
import { Footer } from '../components/home/Footer'

export function HomeScreen() {

  return (
    <AppScreen
      scrollable
      style={styles.container}
    >
      <View style={styles.header}>
        <AppLogo size="medium" />
        <LanguageSelector />
      </View>

      <Hero />

      <View style={styles.featuresContainer}>
        <FeaturesSection />
      </View>

      <Footer />
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },

  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  featuresContainer: {
    width: '100%',
    marginTop: spacing.xl,
  },
})