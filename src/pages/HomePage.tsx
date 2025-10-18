import { useEffect, useState } from 'react'

import { EyeIcon } from '@heroicons/react/24/outline'

import ApplicationModal from '../components/ApplicationModal'
import DataTable, { type PagedData, type TableAction, type TableColumn } from '../components/DataTable'
import useAwards, { type AwardResponse } from '../hooks/useAwads'
import useZones from '../hooks/useZones'

const HomePage = () => {
  const { data } = useZones()
  const [selectedZone, setSelectedZone] = useState<{ zone_id: number; name: string } | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedZoneIds, setSelectedZoneIds] = useState<number[]>([])
  const [filterMode, setFilterMode] = useState<'single' | 'multiple'>('single')
  const [activeZoneIds, setActiveZoneIds] = useState<number[]>([])
  const [fromDate, setFromDate] = useState<string>('')
  const [toDate, setToDate] = useState<string>('')
  const [filteredAwards, setFilteredAwards] = useState<PagedData<AwardResponse>>({
    items: [],
    page: 1,
    pageSize: 10,
    totalItems: 0,
    totalPages: 0,
  })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const items = data ? data.map((z) => Object.values(z)[0]) : []

  const { data: awards, isLoading: isLoadingAwards } = useAwards()

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedZone(null)
  }

  useEffect(() => {
    let filtered =
      activeZoneIds.length > 0 ? awards?.filter((award) => activeZoneIds.includes(award.zone_id)) || [] : []

    // Apply date range filter if dates are provided
    if (fromDate || toDate) {
      filtered = filtered.filter((award) => {
        const awardDate = new Date(award.entry)
        const from = fromDate ? new Date(fromDate) : null
        const to = toDate ? new Date(toDate) : null

        if (from && to) {
          return awardDate >= from && awardDate <= to
        } else if (from) {
          return awardDate >= from
        } else if (to) {
          return awardDate <= to
        }
        return true
      })
    }

    const totalItems = filtered.length
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
    const currentPage = Math.min(page, totalPages)

    const start = (currentPage - 1) * pageSize
    const end = start + pageSize
    const itemsPage = filtered.slice(start, end)

    setFilteredAwards({
      items: itemsPage,
      page: currentPage,
      pageSize,
      totalItems,
      totalPages,
    })
  }, [awards, page, pageSize, activeZoneIds, fromDate, toDate])

  const handlePageChange = (p: number) => {
    setPage(p)
  }

  const handlePageSizeChange = (ps: number) => {
    setPageSize(ps)
    setPage(1)
  }

  const handleZoneToggle = (zoneId: number) => {
    let newSelectedIds: number[]
    if (filterMode === 'single') {
      newSelectedIds = selectedZoneIds.includes(zoneId) ? [] : [zoneId]
    } else {
      newSelectedIds = selectedZoneIds.includes(zoneId)
        ? selectedZoneIds.filter((id) => id !== zoneId)
        : [...selectedZoneIds, zoneId]
    }
    setSelectedZoneIds(newSelectedIds)
    setActiveZoneIds(newSelectedIds)
    setPage(1)
  }

  const handleClearFilters = () => {
    setSelectedZoneIds([])
    setActiveZoneIds([])
    setFromDate('')
    setToDate('')
    setPage(1)
  }

  const submitZones = () => {
    setActiveZoneIds(selectedZoneIds)
    setPage(1)
  }

  const columns: TableColumn<AwardResponse>[] = [
    { key: 'award_id', label: 'Award ID' },
    { key: 'application_id', label: 'Application ID' },
    { key: 'zone_id', label: 'Zone ID' },
    { key: 'pref', label: 'Preference' },
    { key: 'entry', label: 'Entry' },
    { key: 'size', label: 'Size' },
    { key: 'actions', label: 'Actions' },
  ]
  const actions: TableAction<AwardResponse>[] = [
    {
      label: 'View Applications',
      icon: <EyeIcon className='w-4 h-4' />,
      onClick: (award: AwardResponse) => {
        const zone = items.find((z) => z.zone_id === award.zone_id)
        setSelectedZone({
          zone_id: award.zone_id,
          name: zone?.name || `Zone ${award.zone_id}`,
        })
        setIsModalOpen(true)
      },
    },
  ]

  return (
    <>
      <div className='bg-white rounded-lg shadow-md p-6 mb-6 mt-6'>
        <div className='flex items-center justify-between mb-4'>
          <h2 className='text-xl font-semibold text-gray-900'>Filter Zones</h2>
          <div className='flex items-center gap-4'>
            <label className='flex items-center gap-2 text-sm text-gray-700'>
              <input
                type='radio'
                name='filterMode'
                value='single'
                checked={filterMode === 'single'}
                onChange={() => {
                  setFilterMode('single')
                  setSelectedZoneIds([])
                  setActiveZoneIds([])
                }}
                className='w-4 h-4 text-blue-600'
              />
              Single Selection
            </label>
            <label className='flex items-center gap-2 text-sm text-gray-700'>
              <input
                type='radio'
                name='filterMode'
                value='multiple'
                checked={filterMode === 'multiple'}
                onChange={() => setFilterMode('multiple')}
                className='w-4 h-4 text-blue-600'
              />
              Multiple Selection
            </label>
          </div>
        </div>

        <div className='space-y-3'>
          <div className='flex flex-wrap gap-4 pb-3 border-b'>
            <div className='flex items-center gap-2'>
              <label htmlFor='fromDate' className='text-sm font-medium text-gray-700'>
                From Date:
              </label>
              <input
                id='fromDate'
                type='date'
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className='px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div className='flex items-center gap-2'>
              <label htmlFor='toDate' className='text-sm font-medium text-gray-700'>
                To Date:
              </label>
              <input
                id='toDate'
                type='date'
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className='px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
            </div>
          </div>

          <div className='flex flex-wrap gap-2'>
            {items.map((zone) => (
              <label
                key={zone.zone_id}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 cursor-pointer transition-colors ${
                  selectedZoneIds.includes(zone.zone_id)
                    ? 'bg-blue-50 border-blue-500 text-blue-700'
                    : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
                }`}
              >
                <input
                  type='checkbox'
                  checked={selectedZoneIds.includes(zone.zone_id)}
                  onChange={() => handleZoneToggle(zone.zone_id)}
                  className='w-4 h-4 text-blue-600 rounded'
                />
                <span className='text-sm font-medium'>
                  {zone.name} (ID: {zone.zone_id})
                </span>
              </label>
            ))}
          </div>

          {selectedZoneIds.length > 0 && (
            <div className='flex items-center justify-between pt-3 border-t'>
              <div className='flex items-center gap-3'>
                <button
                  onClick={submitZones}
                  className='px-4 py-2 text-sm font-medium text-blue-700 bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors'
                >
                  Fetch Awards
                </button>
                <span className='text-sm text-gray-600'>
                  {selectedZoneIds.length} zone{selectedZoneIds.length !== 1 ? 's' : ''} selected
                </span>
              </div>
              <button
                onClick={handleClearFilters}
                className='px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors'
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <DataTable
        title={'Awards'}
        columns={columns}
        data={filteredAwards}
        isLoading={isLoadingAwards}
        handlePageChange={handlePageChange}
        handlePageSizeChange={handlePageSizeChange}
        actions={actions}
      />

      {selectedZone && (
        <ApplicationModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          zoneName={selectedZone.name}
          zoneId={selectedZone.zone_id}
        />
      )}
    </>
  )
}

export default HomePage
