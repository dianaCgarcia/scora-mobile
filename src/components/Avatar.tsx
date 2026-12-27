import { StyleSheet, View } from 'react-native'

import { getAccent } from '../utils/accent'
import { AppText } from './AppText'

type AvatarProps = {
  name: string
  size?: number
}

export function Avatar({ name, size = 40 }: AvatarProps) {
  const accent = getAccent(name)

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: accent.background,
        },
      ]}
    >
      <AppText
        color={accent.foreground}
        style={{ fontSize: size * 0.4, lineHeight: size * 0.55, fontWeight: '700' }}
      >
        {name.charAt(0).toUpperCase()}
      </AppText>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
})
