import React from 'react'
import { useDispatch } from 'react-redux'
import { loginSuccess } from '../features/auth/authSlice'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Login() {
  const dispatch = useDispatch()
  const nav = useNavigate()
  const loc = useLocation()
  const from = loc.state?.from?.pathname || '/dashboard'

  const handleLogin = (role) => {
    const payload = { email: role === 'admin' ? 'admin@company.com' : 'user@company.com', role, token: 'mock-jwt' }
    dispatch(loginSuccess(payload))
    nav(from, { replace: true })
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-8 bg-white shadow rounded w-full max-w-md">
        <h2 className="text-2xl mb-4">Login (mock)</h2>
        <div className="flex gap-3">
          <button className="btn" onClick={() => handleLogin('admin')}>Login as Admin</button>
          <button className="btn" onClick={() => handleLogin('user')}>Login as User</button>
        </div>
      </div>
    </div>
  )
}
