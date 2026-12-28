/** Minúsculas y sin acentos, para comparar textos escritos de otra forma. */
export function simplifyText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

/** Orden alfabético sin distinguir mayúsculas ni acentos. */
export function sortAlphabetically(texts: string[]): string[] {
  return texts
    .map((text) => ({ text, key: simplifyText(text) }))
    .sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0))
    .map(({ text }) => text)
}
