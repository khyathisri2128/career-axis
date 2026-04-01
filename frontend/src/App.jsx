import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AuthProvider } from './context/AuthContext.jsx'
import Layout from './components/Layout'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Verify from './pages/auth/Verify'
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'
import Dashboard from './pages/Dashboard/Dashboard'
import JobList from './pages/Jobs/JobList'
import JobDetail from './pages/Jobs/JobDetail'
import CreateJob from './pages/Jobs/CreateJob'
import EditJob from './pages/Jobs/EditJob'
import JobApplications from './pages/Jobs/JobApplications'
import MyApplications from './pages/Jobs/MyApplications'
import Profile from './pages/Profile/Profile'
import ViewSeekerProfile from './pages/Profile/ViewSeekerProfile'
import RecruiterDashboard from './pages/Dashboard/RecruiterDashboard'
import AdminDashboard from './pages/Dashboard/AdminDashboard'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './pages/NotFound'
import BrandIdentity from './pages/BrandIdentity'
import Notifications from './pages/Notifications'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/brand" element={<BrandIdentity />} />
          <Route path="/logos" element={<BrandIdentity />} /> {/* Keep logos for backward compatibility if needed */}

          {/* Routes with Navbar Layout */}
          <Route path="/" element={<Layout />}>

            {/* Public */}
            <Route index element={<JobList />} />
            <Route path="jobs" element={<JobList />} />
            <Route path="jobs/:id" element={<JobDetail />} />

            {/* Any authenticated user */}
            <Route element={<ProtectedRoute />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="profile" element={<Profile />} />
              <Route path="notifications" element={<Notifications />} />
            </Route>

            {/* Job Seeker only */}
            <Route element={<ProtectedRoute roles={['jobseeker']} />}>
              <Route path="my-applications" element={<MyApplications />} />
            </Route>

            {/* Recruiter only */}
            <Route element={<ProtectedRoute roles={['recruiter']} />}>
              <Route path="recruiter" element={<RecruiterDashboard />} />
              <Route path="jobs/create" element={<CreateJob />} />
              <Route path="jobs/:id/edit" element={<EditJob />} />
              <Route path="jobs/:id/applications" element={<JobApplications />} />
            </Route>

            {/* Recruiter + Admin */}
            <Route element={<ProtectedRoute roles={['recruiter', 'admin']} />}>
              <Route path="seekers/:id" element={<ViewSeekerProfile />} />
            </Route>

            {/* Admin only */}
            <Route element={<ProtectedRoute roles={['admin']} />}>
              <Route path="admin" element={<AdminDashboard />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
      <ToastContainer
        position="top-right"
        autoClose={3500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
      />
    </AuthProvider>
  )
}

export default App