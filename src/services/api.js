// Centralized API client. Replace BASE_URL with your backend endpoint.
export const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    credentials: 'include',
    ...options,
  })
  if (!res.ok) {
    const text = await res.text().catch(()=> '')
    throw new Error(text || `Request failed: ${res.status}`)
  }
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) return res.json()
  return res.text()
}

// Helper: safely request and fall back
async function tryRequest(fn, fallback) {
  try {
    const res = await fn()
    return res
  } catch {
    return fallback()
  }
}

// Local storage helpers
const Local = {
  read: (key, defVal) => {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : defVal } catch { return defVal }
  },
  write: (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)) } catch {} },
}

// Auth
export const AuthAPI = {
  loginUser: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  loginAdmin: (payload) => request('/auth/admin/login', { method: 'POST', body: JSON.stringify(payload) }),
  logout: () => request('/auth/logout', { method: 'POST' }),
}

// Admin
export const AdminAPI = {
  getStats: () => request('/admin/stats'),
  listAppointments: () => request('/admin/appointments'),
  deleteAppointment: (id) => request(`/admin/appointments/${id}`, { method: 'DELETE' }),
  addDoctor: (payload) => request('/admin/doctors', { method: 'POST', body: JSON.stringify(payload) }),
  listDoctors: () => request('/admin/doctors'),
  deleteDoctor: (id) => request(`/admin/doctors/${id}`, { method: 'DELETE' }),
}

// Hospital Master
export const HospitalAPI = {
  list: () => request('/admin/hospital'),
  save: (payload) => request('/admin/hospital', { method: 'POST', body: JSON.stringify(payload) }),
}

// Patients (HOP_Patient)
const PATIENT_KEY = 'HOP_Patient_v1'
export const PatientAPI = {
  list: () => tryRequest(() => request('/patient'), () => Local.read(PATIENT_KEY, [])),
  create: (payload) => tryRequest(
    () => request('/patient', { method: 'POST', body: JSON.stringify(payload) }),
    () => {
      const list = Local.read(PATIENT_KEY, [])
      const nextId = (list[list.length-1]?.PatientID || 0) + 1
      const rec = { ...payload, PatientID: nextId }
      Local.write(PATIENT_KEY, [...list, rec])
      return rec
    }
  ),
}

// OPD (HOP_OPD) with diagnosis types stored alongside
const OPD_KEY = 'HOP_OPD_v1'
const OPD_DIAG_KEY = 'HOP_OPDDiagnosisType_v1'
export const OPDAPI = {
  list: () => tryRequest(() => request('/opd'), () => Local.read(OPD_KEY, [])),
  create: (payload) => tryRequest(
    () => request('/opd', { method: 'POST', body: JSON.stringify(payload) }),
    () => {
      const list = Local.read(OPD_KEY, [])
      const nextId = (list[list.length-1]?.OPDID || 0) + 1
      const rec = { ...payload, OPDID: nextId, Status: payload.Status, UserID: payload.UserID }
      Local.write(OPD_KEY, [...list, rec])
      return rec
    }
  ),
  updateStatus: (opdId, status) => tryRequest(
    () => request(`/opd/${opdId}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
    () => {
      const list = Local.read(OPD_KEY, [])
      const copy = list.map(r => r.OPDID === opdId ? { ...r, Status: status } : r)
      Local.write(OPD_KEY, copy)
      return copy.find(r => r.OPDID === opdId)
    }
  ),
  addDiagnoses: (opdId, types) => tryRequest(
    () => request(`/opd/${opdId}/diagnoses`, { method: 'POST', body: JSON.stringify(types) }),
    () => {
      const list = Local.read(OPD_DIAG_KEY, [])
      const recs = types.map((t, i) => ({ id: `${opdId}-${i}`, OPDID: opdId, Type: t }))
      Local.write(OPD_DIAG_KEY, [...list, ...recs])
      return recs
    }
  ),
}

// Receipts (HOP_Receipt and HOP_ReceiptTran)
const RECEIPT_KEY = 'HOP_Receipt_v1'
const RECEIPT_TRAN_KEY = 'HOP_ReceiptTran_v1'
export const ReceiptAPI = {
  list: () => tryRequest(() => request('/receipt'), () => Local.read(RECEIPT_KEY, [])),
  get: (id) => tryRequest(() => request(`/receipt/${id}`), () => {
    const list = Local.read(RECEIPT_KEY, [])
    return list.find(r => r.ReceiptID === id) || null
  }),
  create: (payload, lines = []) => tryRequest(
    () => request('/receipt', { method: 'POST', body: JSON.stringify({ ...payload, lines }) }),
    () => {
      const list = Local.read(RECEIPT_KEY, [])
      const nextId = (list[list.length-1]?.ReceiptID || 0) + 1
      const rec = { ...payload, ReceiptID: nextId, Created: new Date().toISOString() }
      Local.write(RECEIPT_KEY, [...list, rec])
      const tran = Local.read(RECEIPT_TRAN_KEY, [])
      const start = tran[tran.length-1]?.ReceiptTranID || 0
      const withIds = lines.map((l, i) => ({ ...l, ReceiptTranID: start + i + 1, ReceiptID: nextId, Created: new Date().toISOString() }))
      Local.write(RECEIPT_TRAN_KEY, [...tran, ...withIds])
      return { ...rec, lines: withIds }
    }
  ),
}
