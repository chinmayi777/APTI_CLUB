import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useApp } from '../context'

export default function ProtectedRoute({ children }) {
  const { user, authLoading } = useApp()
  const location = useLocation()

  if (authLoading) {
    return <div>Loading...</div>
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}