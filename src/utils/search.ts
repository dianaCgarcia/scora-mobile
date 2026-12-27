function simplify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

/** Busca sin distinguir mayúsculas ni acentos. */
export function matchesSearch(
  search: string,
  texts: (string | null)[],
): boolean {
  const query = simplify(search.trim())
  return !query || texts.some((text) => text && simplify(text).includes(query))
}
