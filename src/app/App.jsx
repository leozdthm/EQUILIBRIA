import { Routes, Route } from 'react-router-dom'
import './App.css'
import LandingPage from '../features/landing/LandingPage'
import LoginPage from '../features/auth/LoginPage'
import PatientDashboard from '../features/patient/PatientDashboard'
import PsychologistDashboard from '../features/psychologist/PsychologistDashboard'
import RegisterPage from '../features/auth/RegisterPage'
import ProtectedRoute from '../features/auth/ProtectedRoute'

function App() {
  return (
    <Routes>
      {/* Ruta principal: landing pública con la información de la psicóloga */}
      <Route path="/" element={<LandingPage />} />

      {/* Ruta de inicio de sesión */}
      <Route path="/login" element={<LoginPage />} />

      {/* Ruta para el registro de nuevos usuarios */}
      <Route path="/register" element={<RegisterPage />} />

      {/* Rutas para los dashboards de cada rol */}
      <Route
        path="/dashboard-paciente"
        element={<ProtectedRoute><PatientDashboard /></ProtectedRoute>}
      />
      <Route
        path="/dashboard-psicologa"
        element={<ProtectedRoute><PsychologistDashboard /></ProtectedRoute>}
      />

      {/* Una ruta "catch-all" para páginas no encontradas */}
      <Route path="*" element={<h1>404: Página No Encontrada</h1>} />
    </Routes>
  )
}

export default App
