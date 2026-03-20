import React from 'react'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'
import { BiCameraMovie } from 'react-icons/bi'
import NavbarDash from '../components/NavbarDash'

const Dashboard = () => {
  return (
    <>
    <div className="flex items-center justify-between px-6 py-4 w-full">
  {/* Navbar */}
  <NavbarDash />
  </div>
    <div className='min-h-screen flex gap-8'>
        <Sidebar />
    <div className='border-r min-h-screen flex gap-6'>
    </div>
   
    <Outlet />
    
    </div>
      {/* Footer */}
        <footer className="bg-white shadow-inner px-6 py-4 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Movie Review App. All rights reserved.
        </footer>
    </>
  )
}

export default Dashboard