import { useQuery } from '@tanstack/react-query'

import { apiClient } from '../services/apiClient'

export type ApplicationResponse = {
  application_id: number
  date1: Date
  date2: Date
  date3: Date
  zone1: number
  zone2: number
  awarded: boolean
  award_id: number
}

const fetchApplications = async (zone_id: number): Promise<ApplicationResponse> => {
  console.log('fetctapps')
  const response = await apiClient.instance.get<{ [key: string]: ApplicationResponse }>(`/applications/${zone_id}`)
  return Object.values(response.data)[0]
}

const useApplicationsByZoneId = (zone_id: number) => {
  return useQuery<ApplicationResponse>({
    queryKey: ['applications', zone_id],
    queryFn: () => fetchApplications(zone_id),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    retry: 3,
  })
}

export default useApplicationsByZoneId
