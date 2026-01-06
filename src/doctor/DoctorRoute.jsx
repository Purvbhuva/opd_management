import React, { useContext } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const DoctorRoute = ({ children }) => {
  const { isDoctor } = useContext(AppContext)
  const location = useLocation()

  if (!isDoctor) {
    return <Navigate to="/login" replace state={{ from: location.pathname, doctor: true }} />
  }

  return children
}

export default DoctorRoute
