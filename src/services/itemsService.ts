import { api } from '../api/client'
import { endpoints } from '../api/endpoints'
import type { CreateItemDto, UpdateItemDto } from '../types/dtos'
import type { Item, ItemDetail } from '../types/models'

export const itemsService = {
  async listByCollection(collectionId: string): Promise<Item[]> {
    const { data } = await api.get<Item[]>(
      endpoints.items.byCollection(collectionId),
    )
    return data
  },

  async get(id: string): Promise<ItemDetail> {
    const { data } = await api.get<ItemDetail>(endpoints.items.byId(id))
    return data
  },

  async create(dto: CreateItemDto): Promise<Item> {
    const { data } = await api.post<Item>(endpoints.items.base, dto)
    return data
  },

  async update(id: string, dto: UpdateItemDto): Promise<Item> {
    const { data } = await api.patch<Item>(endpoints.items.byId(id), dto)
    return data
  },

  async remove(id: string): Promise<void> {
    await api.delete(endpoints.items.byId(id))
  },
}
