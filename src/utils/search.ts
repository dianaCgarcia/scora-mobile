import { simplifyText } from './text'

/** Busca sin distinguir mayúsculas ni acentos. */
export function matchesSearch(
  search: string,
  texts: (string | null)[],
): boolean {
  const query = simplifyText(search.trim())
  return !query || texts.some((text) => text && simplifyText(text).includes(query))
}
