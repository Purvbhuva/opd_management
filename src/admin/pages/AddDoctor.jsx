import React, { useState } from 'react'

function AddDoctor() {
  const [form, setForm] = useState({ name: '', speciality: '', experience: '', fees: '', about: '' })

  const handleChange = (e) => {
    const {name, value} = e.target
    setForm(prev=>({...prev, [name]: value}))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Placeholder submit logic
    alert(`Doctor added: ${form.name}`)
    setForm({ name: '', speciality: '', experience: '', fees: '', about: '' })
  }

  return (
    <div className='bg-white border rounded-lg shadow-sm max-w-3xl'>
      <div className='px-4 py-3 border-b font-medium text-gray-700'>Add Doctor</div>
      <form onSubmit={handleSubmit} className='p-4 grid grid-cols-1 gap-4'>
        <div>
          <label className='block text-sm text-gray-600 mb-1'>Name</label>
          <input name='name' value={form.name} onChange={handleChange} className='w-full border rounded px-3 py-2' placeholder='Doctor name' />
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
          <div>
            <label className='block text-sm text-gray-600 mb-1'>Speciality</label>
            <input name='speciality' value={form.speciality} onChange={handleChange} className='w-full border rounded px-3 py-2' placeholder='e.g. Cardiologist' />
          </div>
          <div>
            <label className='block text-sm text-gray-600 mb-1'>Experience (years)</label>
            <input name='experience' value={form.experience} onChange={handleChange} className='w-full border rounded px-3 py-2' placeholder='e.g. 5' />
          </div>
          <div>
            <label className='block text-sm text-gray-600 mb-1'>Fees</label>
            <input name='fees' value={form.fees} onChange={handleChange} className='w-full border rounded px-3 py-2' placeholder='e.g. 500' />
          </div>
        </div>
        <div>
          <label className='block text-sm text-gray-600 mb-1'>About</label>
          <textarea name='about' value={form.about} onChange={handleChange} className='w-full border rounded px-3 py-2' rows='4' placeholder='Short bio' />
        </div>
        <div className='flex justify-end'>
          <button type='submit' className='px-5 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700'>Save</button>
        </div>
      </form>
    </div>
  )
}

export default AddDoctor
