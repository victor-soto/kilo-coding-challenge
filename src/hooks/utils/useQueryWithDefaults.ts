import { useQuery, type UseQueryOptions, type UseQueryResult } from '@tanstack/react-query'

export const DEFAULT_QUERY_OPTIONS = {
  staleTime: 5 * 60 * 1000, // 5 minutes
  gcTime: 10 * 60 * 1000, // 10 minutes
  retry: 3,
  refetchOnWindowFocus: false,
} as const

export type QueryOptionsOverride<TData = unknown, TError = Error> = Partial<
  Omit<UseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>
>

export function useQueryWithDefaults<TData = unknown, TError = Error>(
  config: Pick<UseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'> & Partial<UseQueryOptions<TData, TError>>,
  overrides?: QueryOptionsOverride<TData, TError>
): UseQueryResult<TData, TError> {
  return useQuery<TData, TError>({
    ...DEFAULT_QUERY_OPTIONS,
    ...config,
    ...overrides,
  })
}
