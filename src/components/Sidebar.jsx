import React from 'react'
import { BiCameraMovie } from 'react-icons/bi'
import { FaFilm, FaHeart } from 'react-icons/fa'
import { MdEdit, MdRateReview } from 'react-icons/md'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='ml-20 flex'>
        <ul>
            <li className='flex items-center gap-2'><FaFilm /><NavLink to={'/dashboard/movies'} className = {({isActive}) =>{return isActive ? "text-blue-600 font-semibold" :"text-gray-600 hover:text-blue-500"}}>All Movies</NavLink></li>
            <li className='flex items-center gap-2'><MdRateReview /><NavLink to={'/dashboard/todos'} className = {({isActive}) =>{return isActive ? "text-blue-600 font-semibold" :"text-gray-600 hover:text-blue-500"}}>Create Review</NavLink></li>
            <li className='flex items-center gap-2'><MdEdit /><NavLink className='text-blue-600 font-semibold'>Edit Review</NavLink></li>
            <li className='flex items-center gap-2'><BiCameraMovie /><NavLink className='text-blue-600 font-semibold'>Series</NavLink></li>
            <li className='flex items-center gap-2'><FaHeart/><NavLink className='text-blue-600 font-semibold'>Favourites</NavLink></li>
        </ul>
    </div>
  )
}

export default Sidebar