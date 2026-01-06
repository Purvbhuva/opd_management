import React, { useContext } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const AdminRoute = ({ children }) => {
  const { isAdmin } = useContext(AppContext)
  const location = useLocation()

  if (!isAdmin) {
    return <Navigate to="/login" replace state={{ from: location.pathname, admin: true }} />
  }

  return children
}

export default AdminRoute
