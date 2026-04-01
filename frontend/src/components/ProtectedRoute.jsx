import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// roles: optional array of allowed roles, e.g. ['admin'] or ['recruiter','admin']
const ProtectedRoute = ({ roles }) => {
    const { user, loading } = useAuth()

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    <p className="text-slate-500 text-sm font-medium">Loading...</p>
                </div>
            </div>
        )
    }

    if (!user) return <Navigate to="/login" replace />

    if (roles && !roles.includes(user.role)) {
        // Redirect to their appropriate dashboard
        if (user.role === 'admin') return <Navigate to="/admin" replace />
        if (user.role === 'recruiter') return <Navigate to="/recruiter" replace />
        return <Navigate to="/dashboard" replace />
    }

    return <Outlet />
}

export default ProtectedRoute