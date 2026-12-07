// Componente raíz: solo define qué página se muestra según la URL.
// La lógica de cada sección vive en su página, no aquí.
import { Routes, Route, Navigate } from 'react-router-dom'

import MainLayout from './components/layout/MainLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Transactions from './pages/Transactions.jsx'
import Accounts from './pages/Accounts.jsx'
import Cards from './pages/Cards.jsx'
import Appointments from './pages/Appointments.jsx'
import Advisors from './pages/Advisors.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'

function App() {
  return (
    <Routes>
      {/* Ruta "padre": todas las páginas de dentro se pintan en el <Outlet /> de MainLayout */}
      {/* Login va fuera del layout: es una página a pantalla completa, sin menú */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/accounts" element={<Accounts />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/advisors" element={<Advisors />} />
        
      </Route>
      {/* Cualquier otra URL vuelve al inicio */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
