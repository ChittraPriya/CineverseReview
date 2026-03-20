import React from 'react'
import { FaFilm, FaStar, FaHeart } from 'react-icons/fa'
import { MdRateReview } from 'react-icons/md'

const Stats = () => {
  return (
    <div className="space-y-6">

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="bg-white p-5 rounded-2xl shadow flex items-center gap-4 hover:shadow-lg transition">
          <FaFilm className="text-3xl text-blue-500" />
          <div>
            <p className="text-gray-500 text-sm">Total Movies</p>
            <h2 className="text-2xl font-semibold">120</h2>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow flex items-center gap-4 hover:shadow-lg transition">
          <MdRateReview className="text-3xl text-green-500" />
          <div>
            <p className="text-gray-500 text-sm">Reviews</p>
            <h2 className="text-2xl font-semibold">85</h2>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow flex items-center gap-4 hover:shadow-lg transition">
          <FaHeart className="text-3xl text-red-500" />
          <div>
            <p className="text-gray-500 text-sm">Favorites</p>
            <h2 className="text-2xl font-semibold">42</h2>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow flex items-center gap-4 hover:shadow-lg transition">
          <FaStar className="text-3xl text-yellow-500" />
          <div>
            <p className="text-gray-500 text-sm">Avg Rating</p>
            <h2 className="text-2xl font-semibold">4.5</h2>
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="text-lg font-semibold mb-4">Recent Reviews</h3>
          <ul className="space-y-3 text-gray-600">
            <li>🎬 Interstellar - ⭐ 5</li>
            <li>🎬 Inception - ⭐ 4</li>
            <li>🎬 Avatar - ⭐ 4.5</li>
          </ul>
        </div>

        {/* Placeholder
        <div className="bg-white p-6 rounded-2xl shadow flex items-center justify-center">
          <p className="text-gray-400">Chart / Analytics Coming Soon</p>
        </div> */}

      </div>

    </div>
  )
}

export default Stats