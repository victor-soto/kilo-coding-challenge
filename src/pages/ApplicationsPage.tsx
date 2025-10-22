import { useMemo, useState } from 'react'

import { useNavigate, useParams, useSearchParams } from 'react-router-dom'

import DataTable, { type TableColumn } from '../components/DataTable'
import useApplicationsByZoneIdPaginated from '../hooks/useApplicationsPaginated'

import type { ApplicationResponse } from '../hooks/useApplicationsByZoneId'

const APPLICATION_COLUMNS: TableColumn<ApplicationResponse>[] = [
  { key: 'application_id', label: 'Application ID' },
  { key: 'date1', label: 'Date 1' },
  { key: 'date2', label: 'Date 2' },
  { key: 'date3', label: 'Date 3' },
  { key: 'zone1', label: 'Zone 1' },
  { key: 'zone2', label: 'Zone 2' },
  { key: 'award_id', label: 'Award ID' },
]

const ApplicationsPage = () => {
  const { zoneId } = useParams<{ zoneId: string }>()
  const [searchParams] = useSearchParams()
  const [page, setPage] = useState<number>(1)
  const navigate = useNavigate()

  const { data, isLoading } = useApplicationsByZoneIdPaginated(Number(zoneId), page, searchParams.get('date'))

  const columns: TableColumn<ApplicationResponse>[] = useMemo<TableColumn<ApplicationResponse>[]>(
    () => [
      ...APPLICATION_COLUMNS,
      {
        key: 'awarded',
        label: 'Awarded',
        render: (item) =>
          item.awarded ? (
            <span className='text-green-500'>Awarded</span>
          ) : (
            <span className='text-gray-500'>Not Awarded</span>
          ),
      },
    ],
    []
  )

  return (
    <>
      <div className='mb-4'>
        <button
          onClick={() => navigate('/zones')}
          className='px-4 py-2 text-sm font-medium text-gray-700 bg-white border rounded-lg hover:bg-gray-50'
        >
          ← Back to Zones
        </button>
      </div>
      <DataTable
        title='Applications'
        isLoading={isLoading}
        data={{
          items: data?.applications || [],
          page: page,
          pageSize: data?.pagination.limit || 10,
          totalItems: data?.pagination.total_records || 0,
          totalPages: data?.pagination.total_pages || 0,
        }}
        columns={columns}
        handlePageChange={(page) => {
          setPage(page)
        }}
      />
    </>
  )
}

export default ApplicationsPage
