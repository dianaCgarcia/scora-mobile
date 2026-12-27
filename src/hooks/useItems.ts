import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from '@tanstack/react-query'

import { evaluationsService } from '../services/evaluationsService'
import { itemsService } from '../services/itemsService'
import type { UpdateItemDto, UpsertEvaluationDto } from '../types/dtos'
import { queryKeys } from './queryKeys'

export function useItems(collectionId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.items(collectionId ?? ''),
    queryFn: () => itemsService.listByCollection(collectionId!),
    enabled: collectionId !== undefined,
  })
}

export function useItem(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.item(id ?? ''),
    queryFn: () => itemsService.get(id!),
    enabled: id !== undefined,
  })
}

export function useItemEvaluations(itemId: string) {
  return useQuery({
    queryKey: queryKeys.evaluations(itemId),
    queryFn: () => evaluationsService.listByItem(itemId),
  })
}

function refreshCollectionItems(queryClient: QueryClient, collectionId: string) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: queryKeys.items(collectionId) }),
    // Cambian la cantidad de ítems y las opciones de los campos MULTI_STRING.
    queryClient.invalidateQueries({ queryKey: queryKeys.collections }),
    queryClient.invalidateQueries({
      queryKey: queryKeys.collection(collectionId),
    }),
  ])
}

export function useCreateItem(collectionId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: itemsService.create,
    onSuccess: () => refreshCollectionItems(queryClient, collectionId),
  })
}

export function useUpdateItem(collectionId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateItemDto }) =>
      itemsService.update(id, dto),
    onSuccess: async (_, { id }) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.item(id) }),
        refreshCollectionItems(queryClient, collectionId),
      ])
    },
  })
}

export function useDeleteItem(collectionId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: itemsService.remove,
    onSuccess: () => refreshCollectionItems(queryClient, collectionId),
  })
}

export function useEvaluationMutations(itemId: string, collectionId: string) {
  const queryClient = useQueryClient()

  const refreshScores = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: queryKeys.item(itemId) }),
      queryClient.invalidateQueries({ queryKey: queryKeys.evaluations(itemId) }),
      queryClient.invalidateQueries({ queryKey: queryKeys.items(collectionId) }),
    ])

  const save = useMutation({
    mutationFn: (dto: Omit<UpsertEvaluationDto, 'itemId'>) =>
      evaluationsService.upsert({ itemId, ...dto }),
    onSuccess: refreshScores,
  })

  const remove = useMutation({
    mutationFn: () => evaluationsService.remove(itemId),
    onSuccess: refreshScores,
  })

  return { save, remove }
}
