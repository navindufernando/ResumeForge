import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LandingPage = () => {
  const navigate = useNavigate()

  const [openAuthModel, setOpenAuthModel] =useState(false)
  const [currentPage, setCurrentPage] = useState('login')

  const handleCTA = () => {};
  return (
    <div className='w-full min-h-full bg-white'>
      <div className='container mx-auto px-4 py-6'>
        {/* Header Section */}
        <header className='flex justify-between items-center mb-16'>
          <div className='text-xl font-bold'>ResumeForge</div>
          <button 
          className='bg-purple-100 text-sm font-semibold text-black px-7 py-2.5 rounded-lg hover:bg-gray-800 hover:text-white transition-colors cursor-pointer' 
          onClick={() => setOpenAuthModel(true)}>
            Login / Sign Up
          </button>
        </header>

        {/* Hero Section */}
      </div>
    </div>
  )
}

export default LandingPage