// src/utils/api.js
import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' }
})

// Response interceptor: bubble errors consistently
api.interceptors.response.use(
  res => res,
  err => {
    return Promise.reject(err)
  }
)

export default api
