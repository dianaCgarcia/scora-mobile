export interface LoginRequest {
  credential: string
  password: string
}

export interface LoginResponse {
  token: string
}