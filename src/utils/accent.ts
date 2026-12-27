import { colors } from '../theme'

const accents = [
  { background: colors.primarySoft, foreground: colors.primary },
  { background: colors.amberSoft, foreground: colors.amberStrong },
  { background: colors.roseSoft, foreground: colors.roseStrong },
  { background: colors.emeraldSoft, foreground: colors.emeraldStrong },
]

/** Color estable para un texto: el mismo nombre siempre recibe el mismo. */
export function getAccent(seed: string) {
  let hash = 0
  for (const char of seed) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  }

  return accents[hash % accents.length]
}
