import { useQuery } from '@tanstack/react-query'

import { apiClient } from '../services/apiClient'

export type AwardResponse = {
  award_id: number
  application_id: number
  zone_id: number
  pref: number
  entry: Date
  name: string
  size: number
}

export type AwardRecord = { [key: string]: AwardResponse }

const fetchAwards = async (zoneId?: number, date?: string): Promise<AwardResponse[]> => {
  const params = new URLSearchParams()
  if (zoneId) params.set('zone_id', zoneId.toString())
  if (date) params.set('date', date)
  const response = await apiClient.instance.get<{ data: { [key: string]: AwardResponse }[] }>(
    `/awards?${params.toString()}`
  )
  const awards = response.data.data
  return awards.map((award) => Object.values(award)[0])
}

const useAwards = (zoneId?: number, date?: string, options = {}) => {
  return useQuery<AwardResponse[]>({
    queryKey: ['awards', zoneId, date],
    queryFn: () => fetchAwards(zoneId, date),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    retry: 3,
    ...options,
  })
}

export default useAwards
