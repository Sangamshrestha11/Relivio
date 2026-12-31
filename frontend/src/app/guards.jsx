import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../modules/auth/authContext'

// These guards only control what the browser shows.
// The FastAPI backend must check permissions again on every request.

export function GuestOnly() {
  const { user } = useAuth()
  return user ? <Navigate to="/dashboard" replace /> : <Outlet />
}

export function RequireAuth() {
  const { user } = useAuth()
  return user ? <Outlet /> : <Navigate to="/login" replace />
}

export function RequireRole({ roles, children }) {
  const { user } = useAuth()
  return roles.includes(user.role) ? children : <Navigate to="/dashboard" replace />
}
