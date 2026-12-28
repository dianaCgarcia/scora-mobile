import { useState } from 'react'
import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native'

import { getAccent } from '../utils/accent'
import { AppText } from './AppText'

type CoverImageProps = {
  name: string
  imageUrl?: string | null
  initialSize?: number
  style?: StyleProp<ViewStyle>
}

/** Imagen de portada. Si no hay, o no carga, muestra la inicial del nombre. */
export function CoverImage({
  name,
  imageUrl,
  initialSize = 28,
  style,
}: CoverImageProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const accent = getAccent(name)

  return (
    <View
      style={[styles.container, { backgroundColor: accent.background }, style]}
    >
      {imageUrl && imageUrl !== failedUrl ? (
        <Image
          source={{ uri: imageUrl }}
          accessibilityLabel={name}
          resizeMode="cover"
          onError={() => setFailedUrl(imageUrl)}
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <AppText
          color={accent.foreground}
          style={{
            fontSize: initialSize,
            lineHeight: initialSize * 1.3,
            fontWeight: '800',
          }}
        >
          {name.charAt(0).toUpperCase()}
        </AppText>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
})
