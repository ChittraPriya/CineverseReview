import React from 'react'
import { BiCameraMovie } from 'react-icons/bi'
import { FaBell, FaUserCircle } from 'react-icons/fa'

const NavbarDash = () => {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
      
      {/* Left: Logo */}
      <h1 className="flex items-center text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent tracking-wide">
        <BiCameraMovie className="text-purple-500 text-4xl mr-2" />
        CineVerse
      </h1>

      {/* Center: Search */}
      <div className="flex-1 flex justify-center px-6">
        <input
          type="text"
          placeholder="Search movies..."
          className="w-full max-w-md p-2 pl-4 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

    </div>
  )
}

export default NavbarDash