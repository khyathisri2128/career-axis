import React, { createContext, useState, useEffect, useContext } from 'react'
import api from '../utils/api'
import { toast } from 'react-toastify'

export const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        checkAuth()
    }, [])

    const checkAuth = async () => {
        try {
            const res = await api.get('/auth/me')
            setUser(res.data.user)
        } catch {
            setUser(null)
        } finally {
            setLoading(false)
        }
    }

    const login = async (email, password) => {
        const res = await api.post('/auth/login', { email, password })
        setUser(res.data.user)
        toast.success(`Welcome back, ${res.data.user.name}!`)
        return res.data
    }

    const register = async (userData) => {
        const res = await api.post('/auth/register', userData)
        toast.success('Account created! Check your email for the OTP.')
        return res.data
    }

    const verify = async (email, otp) => {
        const res = await api.post('/auth/verify', { email, otp })
        setUser(res.data.user)
        toast.success('Email verified! Welcome to CareerAxis.')
        return res.data
    }

    const resendOTP = async (email) => {
        const res = await api.post('/auth/resend-otp', { email })
        toast.info('New OTP sent to your email.')
        return res.data
    }

    const logout = async () => {
        try {
            await api.post('/auth/logout')
        } catch { /* ignore */ }
        setUser(null)
        toast.info('You have been logged out.')
    }

    const updateUser = (updatedUser) => {
        setUser(prev => prev ? ({ ...prev, ...updatedUser }) : null)
    }

    const refreshUser = async () => {
        try {
            const res = await api.get('/auth/me')
            setUser(res.data.user)
        } catch { /* ignore */ }
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, verify, resendOTP, logout, updateUser, refreshUser }}>
            {children}
        </AuthContext.Provider>
    )
}