// Componente raíz: solo define qué página se muestra según la URL.
// La lógica de cada sección vive en su página, no aquí.
import { Routes, Route, Navigate } from 'react-router-dom'

import Dashboard from './pages/Dashboard.jsx'
import Transactions from './pages/Transactions.jsx'
import Accounts from './pages/Accounts.jsx'
import Cards from './pages/Cards.jsx'
import Appointments from './pages/Appointments.jsx'
import Advisors from './pages/Advisors.jsx'

function App() {
  return (
    <main className="container py-4">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/accounts" element={<Accounts />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/advisors" element={<Advisors />} />
        {/* Cualquier otra URL vuelve al inicio */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  )
}

export default App
