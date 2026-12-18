import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Login from './Auth/Login'
import SignUp from './Auth/SignUp'
import Model from '../components/Model'
import { UserContext } from '../context/userContextValue'
import ProfileInfoCard from '../components/Cards/ProfileInfoCard'

const LandingPage = () => {
  const {user} = useContext(UserContext)
  const navigate = useNavigate()

  const [openAuthModel, setOpenAuthModel] = useState(false)
  const [currentPage, setCurrentPage] = useState('login')

  const handleCTA = () => {
    if (!user) {
      setOpenAuthModel(true)
    } else {
      navigate('/dashboard')
    }
  };
  return (
    <div className='w-full min-h-full bg-gradient-to-br from-slate-50 via-white to-blue-50'>
      <div className='container mx-auto px-4 py-6'>
        {/* Header Section */}
        <header className='sticky top-6 z-50 flex justify-between items-center mb-16 backdrop-blur-sm bg-white/80 rounded-2xl px-6 py-4 shadow-lg border border-white/20'>
          <div className='flex items-center space-x-3'>
            <div className='w-10 h-10 bg-gradient-to-br from-gray-800 to-blue-900 rounded-xl flex items-center justify-center'>
              <span className='text-white font-bold text-lg'>R</span>
            </div>
            <div className='text-2xl font-bold text-black'>
              ResumeForge
            </div>
          </div>
          <nav className='hidden md:flex items-center space-x-8'>
            {user ? (
              <ProfileInfoCard/>
             ):(
             <button 
            className='bg-gradient-to-r from-gray-800 to-blue-900 text-white px-6 py-2.5 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300' 
            onClick={() => setOpenAuthModel(true)}>
              SignUp/LogIn
            </button>)}
          </nav>
        </header>

        {/* Enhanced Hero Section */}
        <div className='flex flex-col items-center md:flex-row mb-20'>
          <div className='w-full md:w-1/2 pr-4 mb-8 md:mb-0'>
            <div className='inline-flex items-center bg-blue-50 px-4 py-2 rounded-full mb-6'>
              <span className='w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse'></span>
              <span className='text-sm font-medium text-blue-800'>AI-Powered Resume Builder</span>
            </div>
            <h1 className='text-6xl font-bold mb-6 leading-tight'>
              Build Your{" "} 
              <span className='text-transparent bg-clip-text bg-[radial-gradient(circle,_#7182ff_0%,_#3cff52_100%)] bg-[length:200%_200%] animate-text-shine'>
                Resume Effortlessly
              </span>
            </h1>
            <p className='text-xl text-gray-600 mb-8 leading-relaxed'>
              Transform your career with our intelligent resume builder that combines cutting-edge AI technology with professional design expertise. Whether you're a recent graduate entering the job market, a seasoned professional looking to advance your career, or someone making a career transition, our platform provides personalized recommendations, industry-specific templates, and real-time optimization suggestions to ensure your resume stands out from the competition.
            </p>
            <div className='flex flex-col sm:flex-row gap-4'>
              <button 
              className='bg-gradient-to-r from-gray-800 to-blue-900 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center'
              onClick={handleCTA}>
                <span>Get Started</span>
                <svg className='ml-2 w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13 7l5 5m0 0l-5 5m5-5H6' />
                </svg>
              </button>
            </div>
          </div>
          <div className='w-full md:w-1/2 pl-4'>
            <div className='grid grid-cols-2 gap-4'>
              <div className='bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 border border-blue-100'>
                 <div className='text-4xl mb-3'>🚀</div>
                 <h3 className='font-bold mb-2 text-gray-800'>AI-Powered</h3>
                 <p className='text-sm text-gray-600'>Smart suggestions and content optimization</p>
              </div>
               <div className='bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 border border-green-100'>
                <div className='text-4xl mb-3'>⚡</div>
                <h3 className='font-bold mb-2 text-gray-800'>Lightning Fast</h3>
                <p className='text-sm text-gray-600'>Build professional resumes in minutes</p>
               </div>
               <div className='bg-gradient-to-br from-purple-50 to-violet-100 p-6 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 border border-purple-100'>
                <div className='text-4xl mb-3'>🎨</div>
                <h3 className='font-bold mb-2 text-gray-800'>Beautiful Templates</h3>
                <p className='text-sm text-gray-600'>Stunning designs that get you noticed</p>
               </div>
                <div className='bg-gradient-to-br from-orange-50 to-amber-100 p-6 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 border border-orange-100'>
                  <div className='text-4xl mb-3'>📊</div>
                  <h3 className='font-bold mb-2 text-gray-800'>ATS Optimized</h3>
                  <p className='text-sm text-gray-600'>Pass applicant tracking systems easily</p>
                </div>
            </div>
          </div>
        </div>

        {/* Enhanced Features Section */}
        <section className='mt-20 mb-20'>
          <div className='text-center mb-16'>
            <span className='inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4'>
              FEATURES
            </span>
            <h2 className='text-5xl font-bold mb-6 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent'>
              Features That Make You Shine
            </h2>
            <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
              Discover powerful tools designed to help you create the perfect resume and land your dream job
            </p>
          </div>
          
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            <div className='group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200'>
              <div className='w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform'>
                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' />
                </svg>
              </div>
              <h3 className='text-xl font-bold mb-4 text-gray-800'>Easy Editing</h3>
              <p className='text-gray-600 leading-relaxed'>Update your resume sections with live preview and instant formatting. See changes in real-time as you build your perfect resume.</p>
            </div>

            <div className='group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-purple-200'>
              <div className='w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform'>
                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h4l1-1V16' />
                </svg>
              </div>
              <h3 className='text-xl font-bold mb-4 text-gray-800'>Beautiful Templates</h3>
              <p className='text-gray-600 leading-relaxed'>Choose from modern, professional templates that are designed by experts and optimized for applicant tracking systems.</p>
            </div>

            <div className='group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-green-200'>
              <div className='w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform'>
                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                </svg>
              </div>
              <h3 className='text-xl font-bold mb-4 text-gray-800'>One-Click Export</h3>
              <p className='text-gray-600 leading-relaxed'>Download your resume instantly as a high-quality PDF with perfect formatting that looks great on any device.</p>
            </div>

            <div className='group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-orange-200'>
              <div className='w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform'>
                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' />
                </svg>
              </div>
              <h3 className='text-xl font-bold mb-4 text-gray-800'>Smart Suggestions</h3>
              <p className='text-gray-600 leading-relaxed'>Get AI-powered content suggestions, skill recommendations, and formatting tips tailored to your industry and experience level.</p>
            </div>

            <div className='group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-indigo-200'>
              <div className='w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform'>
                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13 10V3L4 14h7v7l9-11h-7z' />
                </svg>
              </div>
              <h3 className='text-xl font-bold mb-4 text-gray-800'>Real-time Optimization</h3>
              <p className='text-gray-600 leading-relaxed'>Get instant feedback on your resume's effectiveness with our built-in ATS scanner and optimization recommendations.</p>
            </div>

            <div className='group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-pink-200'>
              <div className='w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform'>
                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' />
                </svg>
              </div>
              <h3 className='text-xl font-bold mb-4 text-gray-800'>Multiple Formats</h3>
              <p className='text-gray-600 leading-relaxed'>Create resumes in various formats including traditional, modern, creative, and industry-specific layouts for any job application.</p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className='bg-gradient-to-r from-gray-800 to-blue-900 rounded-3xl p-12 text-white text-center mb-20'>
          <h2 className='text-4xl font-bold mb-4'>Trusted by Job Seekers Worldwide</h2>
          <p className='text-xl opacity-90 mb-12'>Join thousands who have successfully landed their dream jobs</p>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-8'>
            <div>
              <div className='text-4xl font-bold mb-2'>50K+</div>
              <p className='opacity-90'>Resumes Created</p>
            </div>
            <div>
              <div className='text-4xl font-bold mb-2'>85%</div>
              <p className='opacity-90'>Success Rate</p>
            </div>
            <div>
              <div className='text-4xl font-bold mb-2'>2 Min</div>
              <p className='opacity-90'>Average Build Time</p>
            </div>
            <div>
              <div className='text-4xl font-bold mb-2'>95%</div>
              <p className='opacity-90'>User Satisfaction</p>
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
          {currentPage === 'signup' && (<SignUp setCurrentPage ={setCurrentPage} />
          )}
        </div>
      </Model>
    </div>
  )
}

export default LandingPage