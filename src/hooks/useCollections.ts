import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { collectionsService } from '../services/collectionsService'
import type {
  AddMemberDto,
  CreateDetailFieldDto,
  UpdateCollectionDto,
} from '../types/dtos'
import type { Permission } from '../types/models'
import { queryKeys } from './queryKeys'

export function useCollections() {
  return useQuery({
    queryKey: queryKeys.collections,
    queryFn: collectionsService.list,
  })
}

export function useCollection(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.collection(id ?? ''),
    queryFn: () => collectionsService.get(id!),
    enabled: id !== undefined,
  })
}

export function useCreateCollection() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: collectionsService.create,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.collections }),
  })
}

export function useDeleteCollection(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => collectionsService.remove(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.collections }),
  })
}

/** Cambios sobre una colección existente. Todos refrescan su detalle. */
export function useCollectionMutations(id: string) {
  const queryClient = useQueryClient()

  const refreshCollection = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: queryKeys.collection(id) }),
      queryClient.invalidateQueries({ queryKey: queryKeys.collections }),
    ])

  const update = useMutation({
    mutationFn: (dto: UpdateCollectionDto) =>
      collectionsService.update(id, dto),
    onSuccess: refreshCollection,
  })

  const addField = useMutation({
    mutationFn: (dto: CreateDetailFieldDto) =>
      collectionsService.addDetailField(id, dto),
    onSuccess: refreshCollection,
  })

  const removeField = useMutation({
    mutationFn: (fieldId: string) =>
      collectionsService.removeDetailField(id, fieldId),
    onSuccess: async () => {
      // Los ítems pierden el valor del campo borrado.
      void queryClient.invalidateQueries({ queryKey: queryKeys.items(id) })
      void queryClient.invalidateQueries({ queryKey: ['item'] })
      await refreshCollection()
    },
  })

  const addMember = useMutation({
    mutationFn: (dto: AddMemberDto) => collectionsService.addMember(id, dto),
    onSuccess: refreshCollection,
  })

  const updateMember = useMutation({
    mutationFn: (input: { userId: string; permission: Permission }) =>
      collectionsService.updateMember(id, input.userId, input.permission),
    onSuccess: refreshCollection,
  })

  const removeMember = useMutation({
    mutationFn: (userId: string) => collectionsService.removeMember(id, userId),
    onSuccess: refreshCollection,
  })

  return { update, addField, removeField, addMember, updateMember, removeMember }
}
