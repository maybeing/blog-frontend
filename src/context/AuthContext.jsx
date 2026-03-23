import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

const USUARIO = 'professor'
const SENHA = '1234'

export function AuthProvider({ children }) {
  const [autenticado, setAutenticado] = useState(false)

  function login(usuario, senha) {
    if (usuario === USUARIO && senha === SENHA) {
      setAutenticado(true)
      return true
    }
    return false
  }

  function logout() {
    setAutenticado(false)
  }

  return (
    <AuthContext.Provider value={{ autenticado, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}