import { createContext, useContext, useState, useEffect } from 'react'
import { loginUser, registerUser } from '../services/authService'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Sahifa yuklanganda localStorage dan userni o'qi
  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (userData) => {
    const res = await loginUser(userData)
    setUser(res.data)
    localStorage.setItem('user', JSON.stringify(res.data))
    localStorage.setItem('token', res.data.token)
    return res
  }

  const register = async (userData) => {
    const res = await registerUser(userData)
    setUser(res.data)
    localStorage.setItem('user', JSON.stringify(res.data))
    localStorage.setItem('token', res.data.token)
    return res
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)