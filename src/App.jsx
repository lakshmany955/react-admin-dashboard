import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import UsersList from './pages/UsersList'
import UserForm from './pages/UserForm'
import ProductsList from './pages/ProductsList'
import ProductForm from './pages/ProductForm'
import Details from './pages/Details'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'
import Forbidden from './pages/Forbidden'
import RequireAuth from './components/RequireAuth'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />

      <Route path="/users" element={<RequireAuth allowedRoles={["admin"]}><UsersList /></RequireAuth>} />
      <Route path="/users/create" element={<RequireAuth allowedRoles={["admin"]}><UserForm /></RequireAuth>} />
      <Route path="/users/:id" element={<RequireAuth allowedRoles={["admin"]}><Details entity="user" /></RequireAuth>} />
      <Route path="/users/:id/edit" element={<RequireAuth allowedRoles={["admin"]}><UserForm edit /></RequireAuth>} />

      <Route path="/products" element={<RequireAuth allowedRoles={["admin","user"]}><ProductsList /></RequireAuth>} />
      <Route path="/products/create" element={<RequireAuth allowedRoles={["admin"]}><ProductForm /></RequireAuth>} />
      <Route path="/products/:id" element={<RequireAuth allowedRoles={["admin","user"]}><Details entity="product" /></RequireAuth>} />
      <Route path="/products/:id/edit" element={<RequireAuth allowedRoles={["admin"]}><ProductForm edit /></RequireAuth>} />

      <Route path="/settings" element={<RequireAuth allowedRoles={["admin"]}><Settings /></RequireAuth>} />

      <Route path="/forbidden" element={<Forbidden />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
