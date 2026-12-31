import { useState } from 'react'
import { AuthContext } from './authContext'
import * as authService from './services/authService'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(authService.getCurrentUser)

  async function login(details) {
    setUser(await authService.login(details))
  }

  function logout() {
    authService.logout()
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}
