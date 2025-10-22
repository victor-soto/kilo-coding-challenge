import { useState } from 'react'

import { EyeIcon } from '@heroicons/react/24/outline'
import { useNavigate } from 'react-router-dom'

import DataTable, { type TableAction, type TableColumn } from '../components/DataTable'
import useAwardsPaginated from '../hooks/useAwardsPaginated'
import useZones from '../hooks/useZones'

import type { AwardResponse } from '../hooks/useAwads'

const columns: TableColumn<AwardResponse>[] = [
  { key: 'award_id', label: 'Award ID' },
  { key: 'application_id', label: 'Application ID' },
  { key: 'zone_id', label: 'Zone ID' },
  { key: 'pref', label: 'Preference' },
  { key: 'entry', label: 'Entry' },
  { key: 'size', label: 'Size' },
  { key: 'actions', label: 'Actions' },
]

const ZonesPage = () => {
  const { data } = useZones()
  const [date, setDate] = useState<string>('')
  const [selectedZoneId, setSelectedZoneId] = useState<number>()
  const [page, setPage] = useState<number>(1)
  const navigate = useNavigate()

  const zones = data ? data.map((z) => Object.values(z)[0]) : []

  const { data: awardsPaginated, isLoading } = useAwardsPaginated(selectedZoneId, date, page, {
    enabled: selectedZoneId !== undefined,
  })

  const actions: TableAction<AwardResponse>[] = [
    {
      label: 'View Applications',
      icon: <EyeIcon className='w-4 h-4' />,
      onClick: (award: AwardResponse) => {
        navigate(`/zones/${award.zone_id}/applications?date=${award.entry}`)
      },
    },
  ]

  return (
    <>
      <div className='bg-white rounded-lg shadow-md p-6 mb-6 mt-6'>
        <div className='flex items-center justify-between mb-4'>
          <h2 className='text-xl font-semibold text-gray-900'>Filter Zones</h2>
        </div>

        <div className='space-y-3'>
          <div className='flex flex-wrap gap-4 pb-3 border-b'>
            <div className='flex items-center gap-2'>
              <label htmlFor='date' className='text-sm font-medium text-gray-700'>
                Date:
              </label>
              <input
                id='date'
                type='date'
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className='px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
            </div>
          </div>

          <div className='flex flex-wrap gap-2'>
            {zones?.map((zone) => (
              <label
                key={zone.zone_id}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 cursor-pointer transition-colors ${
                  selectedZoneId === zone.zone_id
                    ? 'bg-blue-50 border-blue-500 text-blue-700'
                    : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
                }`}
              >
                <input
                  type='radio'
                  name='zone'
                  value={zone.zone_id}
                  checked={selectedZoneId === zone.zone_id}
                  onChange={() => setSelectedZoneId(zone.zone_id)}
                  className='w-4 h-4 text-blue-600 rounded'
                />
                <span className='text-sm font-medium'>
                  {zone.name} (ID: {zone.zone_id})
                </span>
              </label>
            ))}
          </div>

          {selectedZoneId && (
            <div className='flex items-center justify-between pt-3 border-t'>
              <button
                onClick={() => {
                  setSelectedZoneId(undefined)
                  setDate('')
                  setPage(1)
                }}
                className='px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors'
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
      <DataTable
        title='Awards'
        isLoading={isLoading}
        data={{
          items: awardsPaginated?.awards || [],
          page: page || 1,
          pageSize: awardsPaginated?.pagination.limit || 10,
          totalItems: awardsPaginated?.pagination.total_records || 0,
          totalPages: awardsPaginated?.pagination.total_pages || 0,
        }}
        columns={columns}
        handlePageChange={(page) => setPage(page)}
        actions={actions}
      />
    </>
  )
}

export default ZonesPage
