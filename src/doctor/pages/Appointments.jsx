import React, { useContext, useEffect, useMemo, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { OPDAPI, PatientAPI } from '../../services/api'

function Appointments() {
  const { currentDoctor } = useContext(AppContext)
  const [rows, setRows] = useState([])
  const [patients, setPatients] = useState([])

  useEffect(()=>{
    const load = async () => {
      const list = await OPDAPI.list()
      const forDoc = list.filter(r => String(r.TreatedByDoctorID) === String(currentDoctor?._id))
      setRows(forDoc)
      const p = await PatientAPI.list()
      setPatients(p)
    }
    load()
  }, [currentDoctor])

  const getPatient = (id)=> patients.find(p=>p.PatientID===id)

  const updateStatus = async (id, status) => {
    const updated = await OPDAPI.updateStatus(id, status)
    setRows(prev => prev.map(r => r.OPDID === id ? updated : r))
  }

  return (
    <div className='bg-white border rounded-lg shadow-sm'>
      <div className='px-4 py-3 border-b font-medium text-gray-700'>All Appointments</div>
      <div className='overflow-x-auto'>
        <table className='min-w-full text-sm'>
          <thead className='bg-gray-50 text-gray-600'>
            <tr>
              <th className='text-left px-4 py-3'>#</th>
              <th className='text-left px-4 py-3'>Patient</th>
              <th className='text-left px-4 py-3'>Payment</th>
              <th className='text-left px-4 py-3'>Age</th>
              <th className='text-left px-4 py-3'>Date & Time</th>
              <th className='text-left px-4 py-3'>Fees</th>
              <th className='text-left px-4 py-3'>Action</th>
            </tr>
          </thead>
          <tbody className='divide-y'>
            {rows.map((r, idx) => (
              <tr key={r.OPDID} className='hover:bg-gray-50'>
                <td className='px-4 py-3'>{idx}</td>
                <td className='px-4 py-3'>
                  <div className='flex items-center gap-3'>
                    <img src={currentDoctor?.image} className='w-8 h-8 rounded-full' alt='' />
                    <span>{getPatient(r.PatientID)?.PatientName || 'Patient'}</span>
                  </div>
                </td>
                <td className='px-4 py-3'><span className='px-2 py-1 text-xs border rounded-full bg-gray-50'>CASH</span></td>
                <td className='px-4 py-3'>{getPatient(r.PatientID)?.Age || '-'}</td>
                <td className='px-4 py-3'>{new Date(r.OPDDateTime).toLocaleString()}</td>
                <td className='px-4 py-3'>$ {r.RegistrationFee || 0}</td>
                <td className='px-4 py-3'>
                  {r.Status === 'Pending' && (
                    <div className='flex items-center gap-2'>
                      <button onClick={()=>updateStatus(r.OPDID, 'Cancelled')} className='text-red-500 bg-red-50 hover:bg-red-100 border border-red-200 rounded-full w-8 h-8'>×</button>
                      <button onClick={()=>updateStatus(r.OPDID, 'Completed')} className='text-green-600 bg-green-50 hover:bg-green-100 border border-green-200 rounded-full w-8 h-8'>✓</button>
                    </div>
                  )}
                  {r.Status !== 'Pending' && (
                    <span className={`text-sm ${r.Status==='Cancelled'?'text-red-500':'text-green-600'}`}>{r.Status}</span>
                  )}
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
