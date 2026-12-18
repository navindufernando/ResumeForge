import React, { useContext } from 'react'
import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom'
import{Toaster} from 'react-hot-toast'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Home/Dashboard'
import EditResume from './pages/ResumeUpdate/EditResume'
import UserProvider from './context/userContext'
import { UserContext } from './context/userContextValue'

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(UserContext);
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  return user ? children : <Navigate to="/" replace />;
};

const App = () => {
  return (
    <UserProvider>
    <div>
      <Router>
        <Routes>
          {/* Default routes here */}
          <Route path="/" element={<LandingPage/>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
          <Route path="/resume/:resumeId" element={<ProtectedRoute><EditResume/></ProtectedRoute>} />
        </Routes>
      </Router>
    </div>

    <Toaster
      toastOptions={{
        className: "",
        style: {
          fontSize: "13px",
        },
      }}
      />

    </UserProvider>
  )
}

export default App