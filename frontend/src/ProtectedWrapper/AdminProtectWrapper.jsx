import React from 'react'
import { Outlet } from 'react-router-dom'

function AdminProtectWrapper() {

  const isAdmin = localStorage.getItem
  return (
      <Outlet/>
  )
}

export default AdminProtectWrapper