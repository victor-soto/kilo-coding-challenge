import { useQuery } from '@tanstack/react-query'

import { apiClient } from '../services/apiClient'

export interface ZoneResponse {
  [key: string]: {
    zone_id: number
    name: string
  }
}

const fetchZones = async (): Promise<ZoneResponse[]> => {
  const response = await apiClient.instance.get<{ data: ZoneResponse[] }>(`/zones`)

  return response.data.data
}

export const useZones = () => {
  return useQuery({
    queryKey: ['zones'],
    queryFn: () => fetchZones(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    retry: 3,
  })
}

export default useZones
