import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'

export default function DashboardLayout() {

  return (
    <div className='dashboard-layout flex flex-col items-stretch w-full h-full bg-bg-dark p-7 xl:overflow-auto'>
      <Outlet />
    </div>
  )
}
