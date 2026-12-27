import { api } from '../api/client'
import { endpoints } from '../api/endpoints'
import type {
  AddMemberDto,
  CreateCollectionDto,
  CreateDetailFieldDto,
  UpdateCollectionDto,
} from '../types/dtos'
import type {
  CollectionDetail,
  CollectionSummary,
  Permission,
} from '../types/models'

export const collectionsService = {
  async list(): Promise<CollectionSummary[]> {
    const { data } = await api.get<CollectionSummary[]>(
      endpoints.collections.base,
    )
    return data
  },

  async get(id: string): Promise<CollectionDetail> {
    const { data } = await api.get<CollectionDetail>(
      endpoints.collections.byId(id),
    )
    return data
  },

  async create(dto: CreateCollectionDto): Promise<{ id: string }> {
    const { data } = await api.post<{ id: string }>(
      endpoints.collections.base,
      dto,
    )
    return data
  },

  async update(id: string, dto: UpdateCollectionDto): Promise<void> {
    await api.patch(endpoints.collections.byId(id), dto)
  },

  async remove(id: string): Promise<void> {
    await api.delete(endpoints.collections.byId(id))
  },

  async addDetailField(id: string, dto: CreateDetailFieldDto): Promise<void> {
    await api.post(endpoints.collections.detailFields(id), dto)
  },

  async removeDetailField(id: string, fieldId: string): Promise<void> {
    await api.delete(endpoints.collections.detailField(id, fieldId))
  },

  async addMember(id: string, dto: AddMemberDto): Promise<void> {
    await api.post(endpoints.collections.members(id), dto)
  },

  async updateMember(
    id: string,
    userId: string,
    permission: Permission,
  ): Promise<void> {
    await api.patch(endpoints.collections.member(id, userId), { permission })
  },

  async removeMember(id: string, userId: string): Promise<void> {
    await api.delete(endpoints.collections.member(id, userId))
  },
}
