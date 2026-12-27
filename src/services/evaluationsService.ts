import { api } from '../api/client'
import { endpoints } from '../api/endpoints'
import type { UpsertEvaluationDto } from '../types/dtos'
import type { EvaluationWithUser } from '../types/models'

export const evaluationsService = {
  async listByItem(itemId: string): Promise<EvaluationWithUser[]> {
    const { data } = await api.get<EvaluationWithUser[]>(
      endpoints.evaluations.byItem(itemId),
    )
    return data
  },

  async upsert(dto: UpsertEvaluationDto): Promise<void> {
    await api.post(endpoints.evaluations.base, dto)
  },

  async remove(itemId: string): Promise<void> {
    await api.delete(endpoints.evaluations.byItem(itemId))
  },
}
