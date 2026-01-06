import React, { useContext } from 'react'
import { AppContext } from '../../context/AppContext'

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
  const { currentDoctor } = useContext(AppContext)

  return (
    <div className='space-y-6'>
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
        <Stat label='Earnings' value='$ 80' icon={'💰'} />
        <Stat label='Appointments' value='4' icon={'🗓️'} />
        <Stat label='Patients' value='2' icon={'🧑'} />
      </div>

      <div className='bg-white border rounded-lg shadow-sm'>
        <div className='px-4 py-3 border-b font-medium text-gray-700'>Latest Bookings</div>
        <ul className='divide-y'>
          {[{name:'Avinash Kr', date:'5 Oct 2024', status:'Cancelled'}, {name:'GreatStack', date:'26 Sep 2024', status:'Completed'},{name:'GreatStack', date:'25 Sep 2024', status:'Completed'},{name:'GreatStack', date:'23 Sep 2024', status:'Completed'}].map((b, i)=> (
            <li key={i} className='flex items-center justify-between px-4 py-3'>
              <div className='flex items-center gap-3'>
                <img className='w-10 h-10 rounded-full' src={currentDoctor?.image} alt='' />
                <div>
                  <div className='font-medium'>{b.name}</div>
                  <div className='text-xs text-gray-500'>Booking on {b.date}</div>
                </div>
              </div>
              <div className='flex items-center gap-2'>
                <button className='text-red-500 bg-red-50 hover:bg-red-100 border border-red-200 rounded-full w-8 h-8'>×</button>
                <button className='text-green-600 bg-green-50 hover:bg-green-100 border border-green-200 rounded-full w-8 h-8'>✓</button>
              </div>
              <span className={`text-sm ${b.status==='Cancelled'?'text-red-500':'text-green-600'} hidden sm:block`}>{b.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Dashboard
