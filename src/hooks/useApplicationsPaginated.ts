
import { apiClient } from '../services/apiClient'

import { type QueryOptionsOverride, useQueryWithDefaults } from './utils/useQueryWithDefaults'

import type { ApplicationResponse } from './useApplicationsByZoneId'
import type { Pagination } from './utils/models'
import type { UseQueryResult } from '@tanstack/react-query'

export type ApplicationsPaginatedResponse = {
  applications: ApplicationResponse[]
  pagination: Pagination
}
const fetchApplicationsPaginated = async (
  zoneId: number,
  page: number,
  date?: string | null
): Promise<ApplicationsPaginatedResponse> => {
  const params = new URLSearchParams()
  params.set('page', (page - 1).toString())
  params.set('zone', zoneId.toString())
  if (date) {
    params.set('date', date)
  }
  const response = await apiClient.instance.get<{
    data: { [key: string]: ApplicationResponse }[]
    pagination: Pagination
  }>(`/applications`, { params })
  const applications = response.data.data.map((app) => Object.values(app)[0])
  const pagination = response.data.pagination
  return { applications, pagination }
}

const useApplicationsByZoneIdPaginated = (
  zoneId: number,
  page: number = 1,
  date?: string | null,
  options?: QueryOptionsOverride<ApplicationsPaginatedResponse>
): UseQueryResult<ApplicationsPaginatedResponse, Error> => {
  return useQueryWithDefaults<ApplicationsPaginatedResponse, Error>(
    {
      queryKey: ['applications', zoneId, date, page] as const,
      queryFn: () => fetchApplicationsPaginated(zoneId, page, date),
    },
    options
  )
}

export default useApplicationsByZoneIdPaginated
