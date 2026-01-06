import React from 'react'

function Stat({label, value, icon}){
  return (
    <div className='flex items-center gap-4 bg-white border rounded-lg p-4 shadow-sm'>
      <div className='text-3xl'>{icon}</div>
      <div>
        <div className='text-2xl font-semibold'>{value}</div>
        <div className='text-sm text-gray-500'>{label}</div>
      </div>
    </div>
  )
}

function Dashboard() {
  return (
    <div className='space-y-6'>
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
        <Stat label='Doctors' value='14' icon={'👨\u200d⚕️'} />
        <Stat label='Appointments' value='2' icon={'🗓️'} />
        <Stat label='Patients' value='5' icon={'🧑'} />
      </div>

      <div className='bg-white border rounded-lg shadow-sm'>
        <div className='px-4 py-3 border-b font-medium text-gray-700'>Latest Appointment</div>
        <ul className='divide-y'>
          {[1,2,3,4,5].map(i=> (
            <li key={i} className='flex items-center justify-between px-4 py-3'>
              <div className='flex items-center gap-3'>
                <img className='w-10 h-10 rounded-full' src='https://i.pravatar.cc/100?img=15' alt='' />
                <div>
                  <div className='font-medium'>Dr. Richard James</div>
                  <div className='text-xs text-gray-500'>Booking on 24th July, 2024</div>
                </div>
              </div>
              <button className='text-red-500 bg-red-50 hover:bg-red-100 border border-red-200 rounded-full w-8 h-8'>×</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Dashboard
