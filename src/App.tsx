import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'

import Sidebar from './components/Sidebar'
import ApplicationsPage from './pages/ApplicationsPage'
import HomePage from './pages/HomePage'
import ZonesPage from './pages/ZonesPage'

const App = () => {
  return (
    <>
      <Toaster />
      <div className='grid lg:grid-cols-12 md:grid-cols-4 min-h-screen bg-slate-100'>
        <Sidebar />
        <div className='xl:col-span-10 lg:col-span-9 md:col-span-3 p-8'>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/zones' element={<ZonesPage />} />
            <Route path='/zones/:zoneId/applications' element={<ApplicationsPage />} />
          </Routes>
        </div>
      </div>
    </>
  )
}

export default App
