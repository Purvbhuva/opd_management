import React, { useMemo, useState } from 'react'
import { ReceiptAPI } from '../../services/api'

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

function Money({ value }){
  return <span className='tabular-nums'>₹ {Number(value || 0).toFixed(2)}</span>
}

export default function ReceiptEntry(){
  const [header, setHeader] = useState({
    ReceiptNo: '',
    Date: new Date().toISOString().slice(0,10),
    PatientName: '',
    PaymentMode: 'CASH',
    Remark: ''
  })
  const [lines, setLines] = useState([
    { SubTreatmentTypeID: '', Description: '', Rate: 0, Quantity: 1, AmountTotal: 0 }
  ])
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  const totals = useMemo(()=>{
    const sub = lines.reduce((s, l) => s + (Number(l.Rate)||0) * (Number(l.Quantity)||0), 0)
    return { sub, grand: sub }
  }, [lines])

  const updateLine = (idx, next) => {
    const l = { ...lines[idx], ...next }
    l.AmountTotal = (Number(l.Rate)||0) * (Number(l.Quantity)||0)
    const copy = [...lines]
    copy[idx] = l
    setLines(copy)
  }
  const addLine = () => setLines([...lines, { SubTreatmentTypeID: '', Description: '', Rate: 0, Quantity: 1, AmountTotal: 0 }])
  const removeLine = (idx) => setLines(lines.filter((_,i)=>i!==idx))

  const onSave = async () => {
    setSaving(true); setMsg('')
    try{
      const payload = {
        ReceiptNo: header.ReceiptNo,
        Date: header.Date,
        PatientName: header.PatientName,
        PaymentMode: header.PaymentMode,
        Remark: header.Remark,
        AmountTotal: totals.grand,
      }
      const created = await ReceiptAPI.create(payload, lines)
      setMsg(`Saved Receipt #${created.ReceiptID} with ${created.lines?.length || 0} item(s).`)
      setHeader(h => ({ ...h, ReceiptNo: '' }))
      setLines([{ SubTreatmentTypeID: '', Description: '', Rate: 0, Quantity: 1, AmountTotal: 0 }])
    }catch(e){
      setMsg(e?.message || 'Failed to save receipt')
    }finally{
      setSaving(false)
    }
  }

  return (
    <div className='space-y-6'>
      <div className='bg-white border rounded-lg shadow-sm p-6'>
        <h2 className='text-xl font-semibold text-gray-800 mb-1'>Receipt Entry</h2>
        <p className='text-sm text-gray-500'>Manage receipts for payments, consultations, or treatments, including detailed line items within the same screen.</p>
      </div>

      {/* Header */}
      <div className='bg-white border rounded-lg shadow-sm p-6 space-y-4'>
        <div className='grid grid-cols-1 sm:grid-cols-4 gap-4'>
          <Text label='Receipt No' value={header.ReceiptNo} onChange={(v)=>setHeader({...header, ReceiptNo:v})} />
          <Text label='Date' type='date' value={header.Date} onChange={(v)=>setHeader({...header, Date:v})} />
          <Text label='Patient Name' value={header.PatientName} onChange={(v)=>setHeader({...header, PatientName:v})} />
          <div>
            <label className='block text-sm text-gray-600 mb-1'>Payment Mode</label>
            <select className='w-full border rounded px-3 py-2' value={header.PaymentMode} onChange={(e)=>setHeader({...header, PaymentMode:e.target.value})}>
              <option value='CASH'>CASH</option>
              <option value='CARD'>CARD</option>
              <option value='UPI'>UPI</option>
              <option value='ONLINE'>ONLINE</option>
            </select>
          </div>
        </div>
        <Text label='Remark' value={header.Remark} onChange={(v)=>setHeader({...header, Remark:v})} />
      </div>

      {/* Lines */}
      <div className='bg-white border rounded-lg shadow-sm p-6 space-y-4'>
        <div className='flex items-center justify-between'>
          <h3 className='font-medium text-gray-800'>Line Items</h3>
          <button onClick={addLine} className='px-3 py-2 rounded-md border border-blue-300 text-blue-700 bg-blue-50 hover:bg-blue-100 text-sm'>Add Item</button>
        </div>
        <div className='overflow-x-auto'>
          <table className='min-w-full text-sm'>
            <thead className='bg-gray-50 text-gray-600'>
              <tr>
                <th className='text-left px-4 py-3'>#</th>
                <th className='text-left px-4 py-3'>SubTreatmentTypeID</th>
                <th className='text-left px-4 py-3'>Description</th>
                <th className='text-left px-4 py-3'>Rate</th>
                <th className='text-left px-4 py-3'>Qty</th>
                <th className='text-left px-4 py-3'>Amount</th>
                <th className='text-right px-4 py-3'>Action</th>
              </tr>
            </thead>
            <tbody className='divide-y'>
              {lines.map((l, idx)=> (
                <tr key={idx} className='hover:bg-gray-50'>
                  <td className='px-4 py-3'>{idx+1}</td>
                  <td className='px-4 py-3 w-48'>
                    <input className='w-full border rounded px-2 py-1' value={l.SubTreatmentTypeID} onChange={(e)=>updateLine(idx, { SubTreatmentTypeID:e.target.value })} placeholder='e.g. 101' />
                  </td>
                  <td className='px-4 py-3'>
                    <input className='w-full border rounded px-2 py-1' value={l.Description} onChange={(e)=>updateLine(idx, { Description:e.target.value })} placeholder='Description' />
                  </td>
                  <td className='px-4 py-3 w-32'>
                    <input type='number' className='w-full border rounded px-2 py-1' value={l.Rate} onChange={(e)=>updateLine(idx, { Rate:Number(e.target.value) })} />
                  </td>
                  <td className='px-4 py-3 w-24'>
                    <input type='number' className='w-full border rounded px-2 py-1' value={l.Quantity} onChange={(e)=>updateLine(idx, { Quantity:Number(e.target.value) })} />
                  </td>
                  <td className='px-4 py-3'><Money value={l.AmountTotal}/></td>
                  <td className='px-4 py-3 text-right'>
                    <button onClick={()=>removeLine(idx)} className='text-red-500 bg-red-50 hover:bg-red-100 border border-red-200 rounded-full w-8 h-8'>×</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className='flex items-center justify-end gap-8'>
          <div className='text-sm text-gray-700'>Subtotal: <Money value={totals.sub} /></div>
          <div className='text-base font-semibold text-gray-800'>Grand Total: <Money value={totals.grand} /></div>
        </div>
      </div>

      {/* Footer */}
      <div className='flex items-center justify-end gap-3'>
        <button onClick={onSave} disabled={saving} className='px-5 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50'>
          {saving ? 'Saving...' : 'Save Receipt'}
        </button>
        {msg && <span className={`text-sm ${msg.startsWith('Saved') ? 'text-green-700':'text-red-600'}`}>{msg}</span>}
      </div>
    </div>
  )
}
