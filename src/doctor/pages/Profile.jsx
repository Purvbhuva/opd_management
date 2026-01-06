import React, { useContext } from 'react'
import { AppContext } from '../../context/AppContext'

function Profile() {
  const { currentDoctor } = useContext(AppContext)
  if (!currentDoctor) return <div className='text-gray-600'>No doctor profile loaded.</div>

  const { name, image, speciality, degree, experience, fees, about, address } = currentDoctor

  return (
    <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
      {/* Left: Avatar and basic info */}
      <div className='bg-white border rounded-lg shadow-sm p-6'>
        <div className='flex flex-col items-center text-center gap-3'>
          <img src={image} alt={name} className='w-28 h-28 rounded-full object-cover'/>
          <div>
            <h3 className='text-lg font-semibold'>{name}</h3>
            <p className='text-sm text-gray-500'>{degree} • {speciality}</p>
          </div>
          <div className='flex gap-4 text-sm'>
            <div><span className='font-semibold'>{experience}</span> exp.</div>
            <div>Fees: <span className='font-semibold'>$ {fees}</span></div>
          </div>
        </div>
        <div className='mt-6'>
          <h4 className='text-sm font-medium text-gray-700 mb-2'>Clinic Address</h4>
          <p className='text-sm text-gray-600'>{address?.line1}</p>
          <p className='text-sm text-gray-600'>{address?.line2}</p>
        </div>
      </div>

      {/* Right: About and editable form placeholders */}
      <div className='bg-white border rounded-lg shadow-sm p-6 lg:col-span-2'>
        <h4 className='text-gray-700 font-medium mb-3'>About</h4>
        <p className='text-sm text-gray-600 leading-6 mb-6'>{about}</p>

        <h4 className='text-gray-700 font-medium mb-3'>Availability</h4>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
          <div>
            <label className='block text-sm text-gray-600 mb-1'>From</label>
            <input className='w-full border rounded px-3 py-2' defaultValue="09:00" readOnly/>
          </div>
          <div>
            <label className='block text-sm text-gray-600 mb-1'>To</label>
            <input className='w-full border rounded px-3 py-2' defaultValue="17:00" readOnly/>
          </div>
        </div>

        <div className='flex justify-end mt-6'>
          <button className='px-5 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700'>Save Changes</button>
        </div>
      </div>
    </div>
  )
}

export default Profile
