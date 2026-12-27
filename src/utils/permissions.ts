import type { Role } from '../types/models'

/** WRITE y OWNER pueden modificar ítems y evaluar. READ solo consulta. */
export function canWrite(role: Role | undefined): boolean {
  return role === 'WRITE' || role === 'OWNER'
}

export function isOwner(role: Role | undefined): boolean {
  return role === 'OWNER'
}
