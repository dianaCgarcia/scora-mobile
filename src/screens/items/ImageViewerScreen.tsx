import { useMemo, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Animated,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native'
import { StatusBar } from 'expo-status-bar'
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useTranslation } from 'react-i18next'

import { AppText } from '../../components/AppText'
import { IconButton } from '../../components/IconButton'
import { colors, radius, spacing } from '../../theme'
import type { MainScreenProps } from '../../types/navigation'

const MAX_SCALE = 5
const DOUBLE_TAP_SCALE = 2.5

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/** Zoom con dos dedos o doble toque, y arrastre cuando está ampliada. */
function useZoom() {
  const { width, height } = useWindowDimensions()
  const [scale] = useState(() => new Animated.Value(1))
  const [translate] = useState(() => new Animated.ValueXY())
  // Valor actual y valor al empezar el gesto.
  const current = useRef({ scale: 1, x: 0, y: 0 })
  const start = useRef({ scale: 1, x: 0, y: 0 })

  const gesture = useMemo(() => {
    const clampToScreen = (next: typeof current.current) => {
      const maxX = ((next.scale - 1) * width) / 2
      const maxY = ((next.scale - 1) * height) / 2
      return {
        scale: next.scale,
        x: clamp(next.x, -maxX, maxX),
        y: clamp(next.y, -maxY, maxY),
      }
    }

    const moveTo = (next: typeof current.current) => {
      current.current = clampToScreen(next)
      scale.setValue(current.current.scale)
      translate.setValue(current.current)
    }

    const animateTo = (next: typeof current.current) => {
      current.current = clampToScreen(next)
      Animated.parallel([
        Animated.spring(scale, {
          toValue: current.current.scale,
          bounciness: 0,
          useNativeDriver: false,
        }),
        Animated.spring(translate, {
          toValue: current.current,
          bounciness: 0,
          useNativeDriver: false,
        }),
      ]).start()
    }

    const pinch = Gesture.Pinch()
      .runOnJS(true)
      .onStart(() => {
        start.current.scale = current.current.scale
      })
      .onUpdate((event) => {
        moveTo({
          ...current.current,
          scale: clamp(start.current.scale * event.scale, 1, MAX_SCALE),
        })
      })

    const pan = Gesture.Pan()
      .runOnJS(true)
      .averageTouches(true)
      .onStart(() => {
        start.current.x = current.current.x
        start.current.y = current.current.y
      })
      .onUpdate((event) => {
        moveTo({
          scale: current.current.scale,
          x: start.current.x + event.translationX,
          y: start.current.y + event.translationY,
        })
      })

    const doubleTap = Gesture.Tap()
      .runOnJS(true)
      .numberOfTaps(2)
      .onEnd((event, success) => {
        if (!success) return

        if (current.current.scale > 1) {
          animateTo({ scale: 1, x: 0, y: 0 })
          return
        }

        // Acerca el punto que se tocó.
        animateTo({
          scale: DOUBLE_TAP_SCALE,
          x: (width / 2 - event.x) * (DOUBLE_TAP_SCALE - 1),
          y: (height / 2 - event.y) * (DOUBLE_TAP_SCALE - 1),
        })
      })

    return Gesture.Simultaneous(pinch, pan, doubleTap)
  }, [width, height, scale, translate])

  return {
    gesture,
    style: {
      transform: [
        { translateX: translate.x },
        { translateY: translate.y },
        { scale },
      ],
    },
  }
}

export function ImageViewerScreen({
  navigation,
  route,
}: MainScreenProps<'ImageViewer'>) {
  const { t } = useTranslation()
  const { imageUrl, name } = route.params
  const insets = useSafeAreaInsets()
  const { gesture, style } = useZoom()
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  return (
    <GestureHandlerRootView style={styles.screen}>
      <StatusBar style="light" />

      <GestureDetector gesture={gesture}>
        <View style={styles.canvas} collapsable={false}>
          <Animated.Image
            source={{ uri: imageUrl }}
            accessibilityLabel={name}
            resizeMode="contain"
            onLoad={() => setStatus('ready')}
            onError={() => setStatus('error')}
            style={[styles.image, style]}
          />
        </View>
      </GestureDetector>

      {status !== 'ready' && (
        <View style={styles.status} pointerEvents="none">
          {status === 'loading' ? (
            <ActivityIndicator color={colors.white} size="large" />
          ) : (
            <AppText color={colors.white}>{t('image.loadFailed')}</AppText>
          )}
        </View>
      )}

      <View style={[styles.close, { top: insets.top + spacing.sm }]}>
        <IconButton
          icon="close"
          label={t('common.close')}
          color={colors.white}
          onPress={() => navigation.goBack()}
        />
      </View>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: colors.viewer,
  },
  canvas: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  status: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  close: {
    position: 'absolute',
    right: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.overlay,
  },
})
