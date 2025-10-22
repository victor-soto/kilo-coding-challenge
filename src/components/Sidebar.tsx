import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='xl:col-span-2 lg:col-span-3 md:col-span-1 bg-gray-800 text-white p-4 min-h-full'>
      <div className='space-y-4'>
        <NavLink to='/' className='flex items-center space-x-2'>
          <h1 className='text-lg font-semibold'>Kilo Coding Challenge</h1>
        </NavLink>
        <NavLink to='/' className='flex items-center space-x-2'>
          <h1 className='text-lg'>Zones</h1>
        </NavLink>
        <NavLink to='/zones' className='flex items-center space-x-2'>
          <h1 className='text-lg'>Zones Optimized</h1>
        </NavLink>
      </div>
    </div>
  )
}

export default Sidebar
