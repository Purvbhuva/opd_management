import React, { useContext } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

function AdminLayout() {
  const navigate = useNavigate()
  const { logout } = useContext(AppContext)

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Top bar */}
      <div className='flex items-center justify-between px-6 py-4 border-b bg-white'>
        <div className='flex items-center gap-2'>
          <span className='text-2xl font-semibold text-blue-600'>Prescripto</span>
          <span className='text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-md border'>Admin</span>
        </div>
        <button onClick={()=>{logout(); navigate('/')}} className='px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700'>Logout</button>
      </div>

      {/* Body with sidebar */}
      <div className='flex'>
        {/* Sidebar */}
        <aside className='w-64 min-h-[calc(100vh-64px)] border-r bg-white'>
          <nav className='p-4'>
            <ul className='space-y-2'>
              <li>
                <NavLink end to='/admin' className={({isActive})=>`flex items-center gap-3 px-3 py-2 rounded-md hover:bg-blue-50 ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700'}`}>
                  <span>🏠</span>
                  <span>Dashboard</span>
                </NavLink>
              </li>
              <li>
                <NavLink to='/admin/appointments' className={({isActive})=>`flex items-center gap-3 px-3 py-2 rounded-md hover:bg-blue-50 ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700'}`}>
                  <span>🗓️</span>
                  <span>Appointments</span>
                </NavLink>
              </li>
              <li>
                <NavLink to='/admin/hospital' className={({isActive})=>`flex items-center gap-3 px-3 py-2 rounded-md hover:bg-blue-50 ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700'}`}>
                  <span>🏥</span>
                  <span>Hospital Master</span>
                </NavLink>
              </li>
              <li>
                <NavLink to='/admin/receipts' className={({isActive})=>`flex items-center gap-3 px-3 py-2 rounded-md hover:bg-blue-50 ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700'}`}>
                  <span>🧾</span>
                  <span>Receipts</span>
                </NavLink>
              </li>
              <li>
                <NavLink to='/admin/add-doctor' className={({isActive})=>`flex items-center gap-3 px-3 py-2 rounded-md hover:bg-blue-50 ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700'}`}>
                  <span>➕</span>
                  <span>Add Doctor</span>
                </NavLink>
              </li>
              <li>
                <NavLink to='/admin/doctors' className={({isActive})=>`flex items-center gap-3 px-3 py-2 rounded-md hover:bg-blue-50 ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700'}`}>
                  <span>👨‍⚕️</span>
                  <span>Doctors List</span>
                </NavLink>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Content */}
        <main className='flex-1 p-6'>
          <Outlet/>
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
