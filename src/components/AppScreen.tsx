import React from 'react'
import {
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native'

import { SafeAreaView } from 'react-native-safe-area-context'

import { colors, spacing } from '../theme'

type AppScreenProps = {
  children: React.ReactNode
  scrollable?: boolean
  style?: StyleProp<ViewStyle>
  padding?: boolean
}

export function AppScreen({
  children,
  scrollable = false,
  style,
  padding = true,
}: AppScreenProps) {
  const contentStyle: StyleProp<ViewStyle> = [
    styles.content,
    padding && styles.padding,
    style,
  ]

  if (scrollable) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={contentStyle}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={contentStyle}>
        {children}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    flexGrow: 1,
    backgroundColor: colors.background,
  },

  padding: {
    paddingHorizontal: spacing.md,
  },
})