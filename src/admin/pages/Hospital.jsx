import React, { useEffect, useMemo, useState } from 'react'
import { HospitalAPI } from '../../services/api'

const LOCAL_KEY = 'hospital_master_v1'

function useHospitalData() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [data, setData] = useState({
    code: 'HOP',
    name: 'Hospital',
    type: 'Master', // could be chain, clinic etc.
    contact: { phone: '', email: '' },
    address: { line1: '', line2: '', city: '', state: '', zip: '' },
    multiBranch: true,
    branches: [
      { id: 1, name: 'Main Branch', phone: '', address: { line1: '', line2: '', city: '', state: '', zip: '' } },
    ],
  })

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError('')
      try {
        // Try API first
        const res = await HospitalAPI.list().catch(() => null)
        if (res && res.id) {
          setData(res)
          localStorage.setItem(LOCAL_KEY, JSON.stringify(res))
        } else {
          // Fallback to localStorage
          const local = localStorage.getItem(LOCAL_KEY)
          if (local) setData(JSON.parse(local))
        }
      } catch (err) {
        setError(err?.message || 'Failed to load hospital data')
        const local = localStorage.getItem(LOCAL_KEY)
        if (local) setData(JSON.parse(local))
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const save = async (payload) => {
    setLoading(true)
    setError('')
    try {
      const next = { ...payload, id: payload.id || 'local' }
      // Try API, but don't fail the UX if it is not available
      await HospitalAPI.save(next).catch(() => {})
      localStorage.setItem(LOCAL_KEY, JSON.stringify(next))
      setData(next)
      return true
    } catch (err) {
      setError(err?.message || 'Failed to save hospital data')
      return false
    } finally {
      setLoading(false)
    }
  }

  return { data, setData, loading, error, save }
}

function Text({ label, value, onChange, placeholder = '', type = 'text' }) {
  return (
    <div>
      <label className='block text-sm text-gray-600 mb-1'>{label}</label>
      <input type={type} value={value} onChange={(e)=>onChange(e.target.value)} className='w-full border rounded px-3 py-2' placeholder={placeholder} />
    </div>
  )
}

function AddressEditor({ title = 'Address', value, onChange }) {
  const upd = (k, v) => onChange({ ...value, [k]: v })
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
      <Text label='Line 1' value={value.line1} onChange={(v)=>upd('line1', v)} />
      <Text label='Line 2' value={value.line2} onChange={(v)=>upd('line2', v)} />
      <Text label='City' value={value.city} onChange={(v)=>upd('city', v)} />
      <Text label='State' value={value.state} onChange={(v)=>upd('state', v)} />
      <Text label='ZIP' value={value.zip} onChange={(v)=>upd('zip', v)} />
    </div>
  )
}

function BranchRow({ branch, onChange, onRemove }) {
  const upd = (k, v) => onChange({ ...branch, [k]: v })
  const updAddr = (v) => onChange({ ...branch, address: v })
  return (
    <div className='border rounded-md p-4 space-y-3 bg-gray-50'>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
        <Text label='Branch Name' value={branch.name} onChange={(v)=>upd('name', v)} />
        <Text label='Phone' value={branch.phone} onChange={(v)=>upd('phone', v)} />
      </div>
      <AddressEditor value={branch.address} onChange={updAddr} />
      <div className='flex justify-end'>
        <button onClick={onRemove} className='text-red-600 text-sm px-3 py-1 rounded-md border border-red-300 bg-red-50 hover:bg-red-100'>Remove</button>
      </div>
    </div>
  )
}

export default function Hospital() {
  const { data, setData, loading, error, save } = useHospitalData()

  const addBranch = () => {
    const id = (data.branches[data.branches.length-1]?.id || 0) + 1
    setData({ ...data, branches: [...data.branches, { id, name: '', phone: '', address: { line1:'', line2:'', city:'', state:'', zip:'' } }] })
  }
  const removeBranch = (id) => {
    setData({ ...data, branches: data.branches.filter(b => b.id !== id) })
  }
  const updateBranch = (id, next) => {
    setData({ ...data, branches: data.branches.map(b => b.id === id ? next : b) })
  }

  const onSave = async () => {
    await save(data)
  }

  return (
    <div className='space-y-6'>
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
        {/* Left card: Hospital Master Heading and type */}
        <div className='bg-white border rounded-lg shadow-sm p-6 lg:col-span-3'>
          <div className='flex items-center justify-between'>
            <div>
              <h2 className='text-xl font-semibold text-gray-800'>Hospital Master</h2>
              <p className='text-sm text-gray-500'>Manage hospital details (name, address, contact info, multi-branch setup)</p>
            </div>
            <div className='flex items-center gap-2'>
              <span className='px-3 py-1 rounded-full text-xs border bg-gray-50'>{data.type}</span>
            </div>
          </div>
        </div>

        {/* Details form */}
        <div className='bg-white border rounded-lg shadow-sm p-6 lg:col-span-3 space-y-4'>
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
            <Text label='Code' value={data.code} onChange={(v)=>setData({ ...data, code: v })} />
            <Text label='Name' value={data.name} onChange={(v)=>setData({ ...data, name: v })} />
            <Text label='Type' value={data.type} onChange={(v)=>setData({ ...data, type: v })} />
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <Text label='Phone' value={data.contact.phone} onChange={(v)=>setData({ ...data, contact: { ...data.contact, phone: v } })} />
            <Text label='Email' value={data.contact.email} onChange={(v)=>setData({ ...data, contact: { ...data.contact, email: v } })} />
          </div>

          <div className='space-y-2'>
            <h4 className='text-sm font-medium text-gray-700'>Address</h4>
            <AddressEditor value={data.address} onChange={(v)=>setData({ ...data, address: v })} />
          </div>

          <div className='flex items-center gap-3'>
            <label className='text-sm text-gray-700'>Multi-branch setup</label>
            <input type='checkbox' checked={data.multiBranch} onChange={(e)=>setData({ ...data, multiBranch: e.target.checked })} />
          </div>
        </div>

        {/* Branches list */}
        {data.multiBranch && (
          <div className='bg-white border rounded-lg shadow-sm p-6 lg:col-span-3 space-y-4'>
            <div className='flex items-center justify-between'>
              <h3 className='font-medium text-gray-800'>Branches</h3>
              <button onClick={addBranch} className='px-3 py-2 rounded-md border border-blue-300 text-blue-700 bg-blue-50 hover:bg-blue-100 text-sm'>Add Branch</button>
            </div>
            <div className='space-y-4'>
              {data.branches.map(b => (
                <BranchRow key={b.id} branch={b} onChange={(next)=>updateBranch(b.id, next)} onRemove={()=>removeBranch(b.id)} />
              ))}
            </div>
          </div>
        )}

        {/* Footer actions */}
        <div className='lg:col-span-3 flex items-center justify-end gap-3'>
          {error && <span className='text-sm text-red-600 mr-auto'>{error}</span>}
          <button onClick={onSave} disabled={loading} className='px-5 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50'>
            {loading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  )
}
