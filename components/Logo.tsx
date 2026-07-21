import { StyleSheet, Text, View } from 'react-native'

type LogoProps = {
  subtitle: string
}

export function Logo({ subtitle }: LogoProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.title}>SC</Text>
        <Text style={styles.title}>ORA</Text>
      </View>

      <Text style={styles.subtitle}>
        {subtitle}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
  },

  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#999',
    marginTop: 12,
    fontSize: 16,
  },  
  
  container: {
    alignItems: 'center',
  },
})