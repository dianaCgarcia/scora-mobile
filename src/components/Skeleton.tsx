import { useEffect, useState } from 'react'
import {
  Animated,
  Platform,
  StyleSheet,
  View,
  type DimensionValue,
} from 'react-native'

import { colors, radius, spacing } from '../theme'

type SkeletonProps = {
  height: number
  width?: DimensionValue
}

export function Skeleton({ height, width = '100%' }: SkeletonProps) {
  const [opacity] = useState(() => new Animated.Value(1))

  useEffect(() => {
    const useNativeDriver = Platform.OS !== 'web'
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.5, duration: 700, useNativeDriver }),
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver }),
      ]),
    )
    animation.start()

    return () => animation.stop()
  }, [opacity])

  return <Animated.View style={[styles.block, { height, width, opacity }]} />
}

export function SkeletonList({ count = 4, height = 112 }) {
  return (
    <View style={styles.list}>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} height={height} />
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  block: {
    borderRadius: radius.lg,
    backgroundColor: colors.border,
  },
  list: {
    gap: spacing.md,
  },
})
