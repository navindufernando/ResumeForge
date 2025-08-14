import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LandingPage = () => {
  const navigate = useNavigate()

  const [openAuthModel, setOpenAuthModel] =useState(false)
  const [currentPage, setCurrentPage] = useState('login')

  const handleCTA = () => {};
  return (
    <div>
      <div className='container mx-auto px-4 py-6'>
        {/* Header Section */}
        <header className=''>
          <div className=''>ResumeForge</div>
          <button className='' onClick={() => setOpenAuthModel(true)}>
            Login / Sign Up
          </button>
        </header>
      </div>
    </div>
  )
}

export default LandingPage