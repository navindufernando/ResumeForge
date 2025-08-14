import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Login from './Auth/Login'
import SignUp from './Auth/SignUp'
import Model from '../components/Model'

const LandingPage = () => {
  const navigate = useNavigate()

  const [openAuthModel, setOpenAuthModel] =useState(true)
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
        <div className='flex flex-col items-center md:flex-row'>
          <div className='w-full md:w-1/2 pr-4 mb-8 md:mb-0'>
            <h1 className='text-5xl font-bold mb-6 leading-tight'>
              Build Your{" "} 
              <span className='text-transparent bg-clip-text bg-[radial-gradient(circle,_#7182ff_0%,_#3cff52_100%)] bg-[length:200%_200%] animate-text-shine'>
                Resume Effortlessly
                </span>
            </h1>
            <p className='text-lg text-gray-700 mb-8'>
              Craft a standout resume in minutes with our AI-powered resume builder.
            </p>
            <button 
            className='bg-black text-sm font-semibold text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer'
            onClick={handleCTA}>
              Get Started
            </button>
          </div>
          <div className='w-full md:w-1/2 pl-4'>
            <div className='grid grid-cols-2 gap-4'>
              <div className='bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-xl hover:shadow-md transition'>
                 <div className='text-3xl mb-2'>🚀</div>
                 <h3 className='font-semibold mb-2'>AI-Powered</h3>
                 <p className='text-sm text-gray-600'>Smart suggestions and content optimization</p>
              </div>
               <div className='bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-xl hover:shadow-md transition'>
                <div className='text-3xl mb-2'>⚡</div>
                <h3 className='font-semibold mb-2'>Lightning Fast</h3>
                <p className='text-sm text-gray-600'>Build professional resumes in minutes</p>
               </div>
               <div className='bg-gradient-to-br from-purple-50 to-violet-100 p-6 rounded-xl hover:shadow-md transition'>
                <div className='text-3xl mb-2'>🎨</div>
                <h3 className='font-semibold mb-2'>Beautiful Templates</h3>
                <p className='text-sm text-gray-600'>Stunning designs that get you noticed</p>
               </div>
                <div className='bg-gradient-to-br from-orange-50 to-amber-100 p-6 rounded-xl hover:shadow-md transition'>
                  <div className='text-3xl mb-2'>📊</div>
                  <h3 className='font-semibold mb-2'>ATS Optimized</h3>
                  <p className='text-sm text-gray-600'>Pass applicant tracking systems easily</p>
                </div>
            </div>
          </div>
        </div>

        <section className='mt-15'>
          <h2 className='text-2xl font-bold text-center mb-12'> Features That Makes You Shine</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>

            <div className='bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition'>
              <h3 className='text-lg font-semibold mb-3'> Easy Editing</h3>
              <p className='text-gray-600'>Update your resume section with live preview and instant formatting</p>
            </div>

            <div className='bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition'>
              <h3 className='text-lg font-semibold mb-3'>Beautiful Templates</h3>
              <p className='text-gray-600'>Choose from modern, professional templates that are easy to customize.</p>
            </div>

            <div className='bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition'>
              <h3 className='text-lg font-semibold mb-3'>One-Click Export</h3>
              <p className='text-gray-600'>Download your resume instantly as a high -quality PDF with one click.</p>
            </div>

          </div>
        </section>   
      </div>

      <Model
      isOpen={openAuthModel}
      onClose={() => {
        setOpenAuthModel(false);
        setCurrentPage('login');
      }}
      hideHeader>
        <div>
          {currentPage === 'login' && <Login setCurrentPage ={setCurrentPage} />}
          {setCurrentPage === 'signup' && (
            <SignUp setCurrentPage ={setCurrentPage} />
          )}
        </div>
      </Model>
    </div>
  )
}

export default LandingPage