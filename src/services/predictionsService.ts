import { api } from '../api/client'
import { endpoints } from '../api/endpoints'
import type { PredictionDto } from '../types/dtos'
import type { Prediction } from '../types/models'

export const predictionsService = {
  async predict(dto: PredictionDto): Promise<Prediction> {
    const { data } = await api.post<Prediction>(endpoints.predictions.base, dto)
    return data
  },
}
