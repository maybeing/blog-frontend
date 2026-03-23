import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'

function RotaProtegida({ children }) {
  const { autenticado } = useAuth()
  if (!autenticado) return <Navigate to="/login" />
  return children
}

export default RotaProtegida