import { api } from '../api/client'
import { endpoints } from '../api/endpoints'
import type { AuthResponse, LoginDto, RegisterDto } from '../types/dtos'
import type { User } from '../types/models'

export const authService = {
  async login(dto: LoginDto): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>(endpoints.auth.login, dto)
    return data
  },

  async register(dto: RegisterDto): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>(endpoints.auth.register, dto)
    return data
  },

  async me(): Promise<User> {
    const { data } = await api.get<User>(endpoints.auth.me)
    return data
  },
}
