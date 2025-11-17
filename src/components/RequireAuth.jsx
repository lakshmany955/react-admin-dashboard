import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router-dom'

export default function RequireAuth({ children, allowedRoles = [] }) {
  const user = useSelector((s) => s.auth.user)
  const loc = useLocation()

  if (!user) return <Navigate to="/login" state={{ from: loc }} replace />

  if (allowedRoles.length && !allowedRoles.includes(user.role)) {
    return <Navigate to="/forbidden" replace />
  }

  return children
}
