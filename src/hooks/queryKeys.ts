export const queryKeys = {
  collections: ['collections'] as const,
  collection: (id: string) => ['collection', id] as const,
  items: (collectionId: string) => ['items', collectionId] as const,
  item: (id: string) => ['item', id] as const,
  prediction: ['prediction'] as const,
  evaluations: (itemId: string) => ['evaluations', itemId] as const,
}
