
import { apiClient } from '../services/apiClient'

import { type Pagination } from './utils/models'
import { type QueryOptionsOverride, useQueryWithDefaults } from './utils/useQueryWithDefaults'

import type { UseQueryResult } from '@tanstack/react-query'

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

const fetchAwardsPaginated = async (
  zoneId?: number,
  date?: string,
  page?: number
): Promise<{ awards: AwardResponse[]; pagination: Pagination }> => {
  const params = new URLSearchParams()
  if (zoneId) params.set('zone', zoneId.toString())
  if (date) params.set('date', date)
  if (page) params.set('page', (page - 1).toString())
  const response = await apiClient.instance.get<{
    data: { [key: string]: AwardResponse }[]
    pagination: Pagination
  }>(`/awards`, { params })
  const awards = response.data.data
  const pagination = response.data.pagination
  return {
    awards: awards.map((award) => Object.values(award)[0]),
    pagination: { ...pagination, total_pages: pagination.total_pages },
  }
}

const useAwardsPaginated = (
  zoneId?: number,
  date?: string,
  page?: number,
  options?: QueryOptionsOverride<{ awards: AwardResponse[]; pagination: Pagination }>
): UseQueryResult<{ awards: AwardResponse[]; pagination: Pagination }, Error> => {
  return useQueryWithDefaults<{ awards: AwardResponse[]; pagination: Pagination }>(
    {
      queryKey: ['awards', zoneId, date, page],
      queryFn: () => fetchAwardsPaginated(zoneId, date, page),
    },
    options
  )
}

export default useAwardsPaginated
