import React, { useContext, useEffect, useMemo, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { OPDAPI, PatientAPI } from '../../services/api'

function Text({ label, value, onChange, placeholder = '', type = 'text', required=false }) {
  return (
    <div>
      <label className='block text-sm text-gray-600 mb-1'>
        {label}{required && <span className='text-red-500'>*</span>}
      </label>
      <input type={type} value={value} onChange={(e)=>onChange(e.target.value)} className='w-full border rounded px-3 py-2' placeholder={placeholder} required={required} />
    </div>
  )
}

function Select({ label, value, onChange, options, required=false }){
  return (
    <div>
      <label className='block text-sm text-gray-600 mb-1'>
        {label}{required && <span className='text-red-500'>*</span>}
      </label>
      <select value={value} onChange={(e)=>onChange(e.target.value)} className='w-full border rounded px-3 py-2'>
        {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
    </div>
  )
}

export default function OPDEntry(){
  const { currentDoctor } = useContext(AppContext)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  // Patient form
  const [patient, setPatient] = useState({
    PatientName: '',
    PatientNo: '',
    RegistrationDateTime: new Date().toISOString().slice(0,16),
    Age: '',
    BloodGroup: '',
    Gender: 'Male',
    Occupation: '',
    Address: '',
    HospitalID: 1,
    StateID: '',
    CityID: '',
    PinCode: '',
    MobileNo: '',
    ReferredBy: '',
    Description: '',
    EmergencyContactNo: ''
  })

  // OPD form
  const [opd, setOPD] = useState({
    OPDNo: '',
    OPDDateTime: new Date().toISOString().slice(0,16),
    IsFollowUpCase: false,
    RegistrationFee: 0,
    Description: '',
  })

  const [diagnoses, setDiagnoses] = useState([])
  const [diagInput, setDiagInput] = useState('')

  const addDiagnosis = () => {
    const v = diagInput.trim()
    if (!v) return
    if (diagnoses.includes(v)) return
    setDiagnoses([...diagnoses, v])
    setDiagInput('')
  }
  const removeDiagnosis = (val) => setDiagnoses(diagnoses.filter(d => d !== val))

  const onSave = async () => {
    setSaving(true)
    setMessage('')
    try {
      // Create or fetch patient (demo: always create)
      const createdPatient = await PatientAPI.create({ ...patient })

      // Create OPD
      const opdPayload = {
        ...opd,
        PatientID: createdPatient.PatientID,
        TreatedByDoctorID: currentDoctor?._id || 0,
      }
      const createdOpd = await OPDAPI.create(opdPayload)

      // Add diagnoses types
      if (diagnoses.length) {
        await OPDAPI.addDiagnoses(createdOpd.OPDID, diagnoses)
      }

      setMessage(`Saved OPD #${createdOpd.OPDID} for ${createdPatient.PatientName}`)
      // reset minimal fields
      setOPD(o => ({ ...o, OPDNo: '', Description: '' }))
      setDiagnoses([])
    } catch (e) {
      setMessage(e?.message || 'Failed to save OPD entry')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className='space-y-6'>
      <div className='bg-white border rounded-lg shadow-sm p-6'>
        <h2 className='text-xl font-semibold text-gray-800 mb-1'>OPD Entry</h2>
        <p className='text-sm text-gray-500'>Record patient visits, doctor assignments, diagnoses, and treatments. Creates a patient if not already registered, and links multiple diagnosis types.</p>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
        {/* Patient card */}
        <div className='bg-white border rounded-lg shadow-sm p-6 lg:col-span-2 space-y-4'>
          <h3 className='font-medium text-gray-800 mb-2'>Patient Details</h3>
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
            <Text label='Patient Name' value={patient.PatientName} onChange={v=>setPatient({...patient, PatientName:v})} required/>
            <Text label='Patient No' value={patient.PatientNo} onChange={v=>setPatient({...patient, PatientNo:v})} />
            <Text label='Registration Date/Time' type='datetime-local' value={patient.RegistrationDateTime} onChange={v=>setPatient({...patient, RegistrationDateTime:v})} />
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-4 gap-4'>
            <Text label='Age' value={patient.Age} onChange={v=>setPatient({...patient, Age:v})} />
            <Text label='Blood Group' value={patient.BloodGroup} onChange={v=>setPatient({...patient, BloodGroup:v})} />
            <Select label='Gender' value={patient.Gender} onChange={v=>setPatient({...patient, Gender:v})} options={[{label:'Male', value:'Male'},{label:'Female', value:'Female'},{label:'Other', value:'Other'}]} />
            <Text label='Occupation' value={patient.Occupation} onChange={v=>setPatient({...patient, Occupation:v})} />
          </div>
          <Text label='Address' value={patient.Address} onChange={v=>setPatient({...patient, Address:v})} />
          <div className='grid grid-cols-1 sm:grid-cols-4 gap-4'>
            <Text label='State ID' value={patient.StateID} onChange={v=>setPatient({...patient, StateID:v})} />
            <Text label='City ID' value={patient.CityID} onChange={v=>setPatient({...patient, CityID:v})} />
            <Text label='Pin Code' value={patient.PinCode} onChange={v=>setPatient({...patient, PinCode:v})} />
            <Text label='Mobile No' value={patient.MobileNo} onChange={v=>setPatient({...patient, MobileNo:v})} />
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
            <Text label='Referred By' value={patient.ReferredBy} onChange={v=>setPatient({...patient, ReferredBy:v})} />
            <Text label='Emergency Contact No' value={patient.EmergencyContactNo} onChange={v=>setPatient({...patient, EmergencyContactNo:v})} />
            <Text label='Description' value={patient.Description} onChange={v=>setPatient({...patient, Description:v})} />
          </div>
        </div>

        {/* OPD card */}
        <div className='bg-white border rounded-lg shadow-sm p-6 space-y-4'>
          <h3 className='font-medium text-gray-800 mb-2'>OPD Details</h3>
          <Text label='OPD No' value={opd.OPDNo} onChange={v=>setOPD({...opd, OPDNo:v})} />
          <Text label='OPD Date/Time' type='datetime-local' value={opd.OPDDateTime} onChange={v=>setOPD({...opd, OPDDateTime:v})} />
          <div className='flex items-center gap-3'>
            <label className='text-sm text-gray-700'>Follow-up case</label>
            <input type='checkbox' checked={opd.IsFollowUpCase} onChange={(e)=>setOPD({...opd, IsFollowUpCase:e.target.checked})} />
          </div>
          <Text label='Registration Fee' type='number' value={opd.RegistrationFee} onChange={v=>setOPD({...opd, RegistrationFee:Number(v)})} />
          <Text label='Description' value={opd.Description} onChange={v=>setOPD({...opd, Description:v})} />

          <div>
            <label className='block text-sm text-gray-600 mb-1'>Diagnosis Types</label>
            <div className='flex gap-2'>
              <input value={diagInput} onChange={(e)=>setDiagInput(e.target.value)} className='flex-1 border rounded px-3 py-2' placeholder='e.g., Fever' />
              <button type='button' onClick={addDiagnosis} className='px-3 py-2 rounded-md border border-blue-300 text-blue-700 bg-blue-50 hover:bg-blue-100'>Add</button>
            </div>
            <div className='flex flex-wrap gap-2 mt-2'>
              {diagnoses.map((d)=> (
                <span key={d} className='px-2 py-1 text-xs rounded-full border bg-gray-50'>
                  {d}
                  <button className='ml-2 text-red-500' onClick={()=>removeDiagnosis(d)}>×</button>
                </span>
              ))}
            </div>
          </div>

          <div className='flex justify-end'>
            <button onClick={onSave} disabled={saving || !patient.PatientName} className='px-5 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50'>
              {saving ? 'Saving...' : 'Save OPD Entry'}
            </button>
          </div>

          {message && (
            <div className='text-sm mt-2 {message.includes("Failed")?"text-red-600":"text-green-700"}'>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
