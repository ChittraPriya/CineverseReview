import React from 'react'
import avatar from '../assets/Avathar.jpg'
import avengers from '../assets/Avengers.jpg'
import thedarknight from '../assets/TheDarkNight.jpg'
import intersteler from '../assets/Intersetler.jpg'

const Home = () => {
  return (
    <div className='flex flex-col justify-center text-center mt-10'>
        <h1 className='text-3xl font-semibold md:text--4xl'>Welcome to my Movie Review page</h1>
        <p className='mt-4 text-lg text-gray-600'>Discover Movies, Add Reviews, and Save Your Favourites</p>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10'>
            <img src={avatar} alt='image 1' className='w-full h-120 object-cover rounded-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl hover:brightness-125 cursor-pointer'/>
            <img src={avengers} alt='image 1' className='w-full h-120 object-cover rounded-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl hover:brightness-125 cursor-pointer'/>
            <img src={thedarknight} alt='image 1' className='w-full h-120 object-cover rounded-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl hover:brightness-125 cursor-pointer'/>
            <img src={intersteler} alt='image 1' className='w-full h-120 object-cover rounded-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl hover:brightness-125 cursor-pointer'/>
        </div>
    </div>
  )
}

export default Home