import { useCallback, useState } from 'react'

/**
 * Estado del gesto de deslizar para actualizar. No se usa isRefetching de
 * TanStack Query porque también se activa con las recargas en segundo plano.
 */
export function useManualRefresh(...refetchers: (() => Promise<unknown>)[]) {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const refresh = useCallback(() => {
    setIsRefreshing(true)
    void Promise.all(refetchers.map((refetch) => refetch())).finally(() =>
      setIsRefreshing(false),
    )
  }, refetchers)

  return { isRefreshing, refresh }
}
