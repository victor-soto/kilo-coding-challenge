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

const fetchAwards = async (): Promise<AwardResponse[]> => {
  const response = await apiClient.instance.get<{ data: { [key: string]: AwardResponse }[] }>(`/awards`)
  const awards = response.data.data
  return awards.map((award) => Object.values(award)[0])
}

const useAwards = () => {
  return useQuery<AwardResponse[]>({
    queryKey: ['awards'],
    queryFn: () => fetchAwards(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    retry: 3,
  })
}

export default useAwards
