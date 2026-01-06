import React from 'react'

function Appointments() {
  const rows = Array.from({length:8}).map((_,i)=>({
    id: i+1,
    patient: `Patient ${i+1}`,
    doctor: 'Dr. Richard James',
    date: '24 Jul 2024',
    time: '10:00 AM',
    status: i % 2 === 0 ? 'Scheduled' : 'Completed'
  }))

  return (
    <div className='bg-white border rounded-lg shadow-sm'>
      <div className='px-4 py-3 border-b font-medium text-gray-700'>Appointments</div>
      <div className='overflow-x-auto'>
        <table className='min-w-full text-sm'>
          <thead className='bg-gray-50 text-gray-600'>
            <tr>
              <th className='text-left px-4 py-3'>Patient</th>
              <th className='text-left px-4 py-3'>Doctor</th>
              <th className='text-left px-4 py-3'>Date</th>
              <th className='text-left px-4 py-3'>Time</th>
              <th className='text-left px-4 py-3'>Status</th>
              <th className='text-right px-4 py-3'>Actions</th>
            </tr>
          </thead>
          <tbody className='divide-y'>
            {rows.map(r=> (
              <tr key={r.id} className='hover:bg-gray-50'>
                <td className='px-4 py-3'>{r.patient}</td>
                <td className='px-4 py-3'>{r.doctor}</td>
                <td className='px-4 py-3'>{r.date}</td>
                <td className='px-4 py-3'>{r.time}</td>
                <td className='px-4 py-3'>
                  <span className={`px-2 py-1 rounded-full text-xs border ${r.status==='Scheduled'?'bg-blue-50 text-blue-700 border-blue-200':'bg-green-50 text-green-700 border-green-200'}`}>{r.status}</span>
                </td>
                <td className='px-4 py-3 text-right'>
                  <button className='text-red-500 bg-red-50 hover:bg-red-100 border border-red-200 rounded-full w-8 h-8'>×</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Appointments
