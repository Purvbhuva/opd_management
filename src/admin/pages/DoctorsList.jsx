import React from 'react'

function DoctorsList() {
  const doctors = Array.from({length:8}).map((_,i)=>({
    id: i+1,
    name: `Dr. Richard James ${i+1}`,
    speciality: ['Cardiologist','Dermatologist','Dentist'][i%3],
    experience: `${3 + i} yrs`,
    fees: 400 + i*20
  }))

  return (
    <div className='bg-white border rounded-lg shadow-sm'>
      <div className='px-4 py-3 border-b font-medium text-gray-700'>Doctors List</div>
      <div className='overflow-x-auto'>
        <table className='min-w-full text-sm'>
          <thead className='bg-gray-50 text-gray-600'>
            <tr>
              <th className='text-left px-4 py-3'>Name</th>
              <th className='text-left px-4 py-3'>Speciality</th>
              <th className='text-left px-4 py-3'>Experience</th>
              <th className='text-left px-4 py-3'>Fees</th>
              <th className='text-right px-4 py-3'>Actions</th>
            </tr>
          </thead>
          <tbody className='divide-y'>
            {doctors.map(d=> (
              <tr key={d.id} className='hover:bg-gray-50'>
                <td className='px-4 py-3'>{d.name}</td>
                <td className='px-4 py-3'>{d.speciality}</td>
                <td className='px-4 py-3'>{d.experience}</td>
                <td className='px-4 py-3'>₹ {d.fees}</td>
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

export default DoctorsList
