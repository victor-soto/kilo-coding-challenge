import useApplicationsByZoneId from '../hooks/useApplicationsByZoneId'

import Modal from './Modal'

interface ApplicationModalProps {
  isOpen: boolean
  onClose: () => void
  zoneName: string
  zoneId: number
}

const ApplicationModal = ({ isOpen, onClose, zoneName, zoneId }: ApplicationModalProps) => {
  const { data: application, isLoading } = useApplicationsByZoneId(zoneId)

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Application for ${zoneName}`} size='lg'>
      {isLoading ? (
        <div className='flex justify-center py-8'>
          <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900'></div>
        </div>
      ) : !application ? (
        <div className='text-center py-8 text-gray-500'>No application found for this zone</div>
      ) : (
        <div className='space-y-4'>
          {/* Application Details Card */}
          <div className='bg-gray-50 rounded-lg p-4 space-y-3'>
            <div className='grid grid-cols-2 gap-4'>
              <div>
                <label className='text-xs font-medium text-gray-500 uppercase tracking-wider'>Application ID</label>
                <p className='mt-1 text-sm font-semibold text-gray-900'>{application.application_id}</p>
              </div>
              <div>
                <label className='text-xs font-medium text-gray-500 uppercase tracking-wider'>Award ID</label>
                <p className='mt-1 text-sm font-semibold text-gray-900'>{application.award_id}</p>
              </div>
            </div>

            <div className='border-t pt-3'>
              <label className='text-xs font-medium text-gray-500 uppercase tracking-wider'>Status</label>
              <p className='mt-1'>
                {application.awarded ? (
                  <span className='inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800'>
                    Awarded
                  </span>
                ) : (
                  <span className='inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-gray-100 text-gray-800'>
                    Not Awarded
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Dates Card */}
          <div className='bg-blue-50 rounded-lg p-4 space-y-3'>
            <h3 className='text-sm font-semibold text-gray-900'>Important Dates</h3>
            <div className='grid grid-cols-3 gap-4'>
              <div>
                <label className='text-xs font-medium text-gray-600'>Date 1</label>
                <p className='mt-1 text-sm text-gray-900'>{new Date(application.date1).toLocaleDateString()}</p>
              </div>
              <div>
                <label className='text-xs font-medium text-gray-600'>Date 2</label>
                <p className='mt-1 text-sm text-gray-900'>{new Date(application.date2).toLocaleDateString()}</p>
              </div>
              <div>
                <label className='text-xs font-medium text-gray-600'>Date 3</label>
                <p className='mt-1 text-sm text-gray-900'>{new Date(application.date3).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Zones Card */}
          <div className='bg-purple-50 rounded-lg p-4 space-y-3'>
            <h3 className='text-sm font-semibold text-gray-900'>Zone Information</h3>
            <div className='grid grid-cols-2 gap-4'>
              <div>
                <label className='text-xs font-medium text-gray-600'>Primary Zone</label>
                <p className='mt-1 text-sm font-semibold text-gray-900'>Zone {application.zone1}</p>
              </div>
              <div>
                <label className='text-xs font-medium text-gray-600'>Secondary Zone</label>
                <p className='mt-1 text-sm font-semibold text-gray-900'>Zone {application.zone2}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}

export default ApplicationModal
