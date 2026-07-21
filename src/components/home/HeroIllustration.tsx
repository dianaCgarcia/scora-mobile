import React from 'react'
import {
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native'
import { Feather, MaterialIcons, } from '@expo/vector-icons'

import { AppText } from '../AppText'
import { colors, radius, spacing, } from '../../theme'

import { useTranslation } from 'react-i18next'

export function HeroIllustration() {
  const { width } = useWindowDimensions()

  const size = Math.min(Math.max(width * 0.7, 240), 320)
  const scale = size / 320

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
        },
      ]}
    >
      <View
        style={[
          styles.canvas,
          {
            left: (size - 320) / 2,
            top: (size - 320) / 2,
            transform: [{ scale }],
          },
        ]}
      >
        <CollectionCard />
        <StarsCard />
        <ProfileCard />
        <AnalyticsCard />
        <StatusPill />
      </View>
    </View>
  )
}

function CollectionCard() {
  return (
    <View style={[styles.card, styles.collectionCard]}>
      <View style={styles.collectionIcon}>
        <MaterialIcons
          name="auto-awesome"
          size={24}
          color={colors.primary}
        />
      </View>

      <View style={styles.lineLarge} />
      <View style={styles.lineSmall} />
    </View>
  )
}

function StarsCard() {
  return (
    <View style={[styles.card, styles.starsCard]}>
      <View style={styles.starsContainer}>
        <MaterialIcons
          name="star"
          size={24}
          color="#F59E0B"
        />
        <MaterialIcons
          name="star"
          size={24}
          color="#F59E0B"
        />
        <MaterialIcons
          name="star"
          size={24}
          color="#F59E0B"
        />
      </View>
    </View>
  )
}

function ProfileCard() {
  return (
    <View style={[styles.card, styles.profileCard]}>
      <View style={styles.avatar}>
        <Feather
          name="user"
          size={24}
          color={colors.secondary}
        />
      </View>

      <View style={styles.profileLine} />
    </View>
  )
}

function AnalyticsCard() {
  return (
    <View style={[styles.card, styles.analyticsCard]}>
      <MaterialIcons
        name="analytics"
        size={30}
        color={colors.secondary}
      />
    </View>
  )
}

function StatusPill() {
  const { t } = useTranslation()

  return (
    <View style={[styles.card, styles.statusPill]}>
      <View style={styles.statusDot} />

      <AppText
        variant="label"
        style={styles.statusText}
      >
        {t('home.hero.cardText')}
      </AppText>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    position: 'relative',
  },
  canvas: {
    width: 320,
    height: 320,
    position: 'absolute',
  },

  card: {
    position: 'absolute',

    backgroundColor: colors.surface,

    borderRadius: radius.xl,

    borderWidth: 1,
    borderColor: colors.border,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  collectionCard: {
    left: 16,
    top: 40,

    width: 150,
    height: 180,

    padding: spacing.md,
    justifyContent: 'flex-end',

    transform: [{ rotate: '-3deg' }],
  },

  collectionIcon: {
    width: 40,
    height: 40,

    borderRadius: 20,

    backgroundColor: '#EEF2FF',

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: spacing.md,
  },

  lineLarge: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D7DBFF',
    marginBottom: spacing.sm,
  },

  lineSmall: {
    width: '70%',
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ECEEFF',
  },

  starsCard: {
    right: 20,
    top: 30,

    width: 130,
    height: 90,

    justifyContent: 'center',
    alignItems: 'center',

    transform: [{ rotate: '2deg' }],
  },

  starsContainer: {
    flexDirection: 'row',
  },

  profileCard: {
    right: 10,
    top: 120,

    width: 120,
    height: 130,

    justifyContent: 'center',
    alignItems: 'center',

    transform: [{ rotate: '6deg' }],
  },

  avatar: {
    width: 48,
    height: 48,

    borderRadius: 24,

    borderWidth: 2,
    borderColor: colors.secondary,

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: spacing.md,
  },

  profileLine: {
    width: 48,
    height: 6,

    borderRadius: 3,

    backgroundColor: '#BDF3D8',
  },

  analyticsCard: {
    left: 80,
    bottom: 30,

    width: 90,
    height: 80,

    justifyContent: 'center',
    alignItems: 'center',

    transform: [{ rotate: '-6deg' }],
  },

  statusPill: {
    right: 20,
    bottom: 20,

    width: 120,
    height: 44,

    borderRadius: radius.full,

    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

    transform: [{ rotate: '2deg' }],
  },

  statusDot: {
    width: 8,
    height: 8,

    borderRadius: 4,

    backgroundColor: colors.secondary,

    marginRight: spacing.sm,
  },

  statusText: {
    color: colors.textMuted,
  },
})