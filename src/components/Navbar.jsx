import React from 'react'
import { BiCameraMovie } from 'react-icons/bi'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex items-center justify-center px-6 py-4 bg-blue-200 shadow-md'>
      <div className='flex-1'>
      <h1 className="flex items-start text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent tracking-wide">
              <BiCameraMovie className="text-purple-500 text-4xl mr-2" />
              CineVerse
            </h1>
            </div>
            
        <ul className='flex flex-row justify-center space-x-4' >
            <li><Link className='rounded-lg hover:bg-amber-200 hover:text-amber-950 hover:border hover:border-2 hover:p-2' to="">Home</Link></li>
            <li><Link className='rounded-lg hover:bg-amber-200 hover:text-amber-950 hover:border hover:border-2 hover:p-2' to='/register'>Register</Link></li>
            <li><Link className='rounded-lg hover:bg-amber-200 hover:text-amber-950 hover:border hover:border-2 hover:p-2' to="/login">Login</Link></li>
        </ul>
    </div>
  )
}

export default Navbar