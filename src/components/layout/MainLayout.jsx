// Estructura común a todas las páginas: Navbar arriba, Sidebar a la izquierda
// y la zona de contenido a la derecha.
// <Outlet /> es el hueco donde React Router pinta la página de la ruta actual.
import Navbar from './Navbar.jsx'
import Sidebar from './Sidebar.jsx'
import { Navigate, Outlet } from 'react-router-dom'
import { isLoggedIn } from '../../services/clientService.js'
import { useState } from 'react'

function MainLayout() {
  // ¿Está abierto el menú en el móvil? Empieza cerrado.
  const [menuOpen, setMenuOpen] = useState(false)

  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar onToggleMenu={() => setMenuOpen(!menuOpen)} />
      <div className="d-flex flex-grow-1">
        <Sidebar isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

        {/* Fondo oscuro detrás del menú (solo en el móvil y con el menú abierto) */}
        {menuOpen && (
          <div className="sidebar-backdrop d-lg-none" onClick={() => setMenuOpen(false)} />
        )}

        <main className="flex-grow-1 p-3 p-lg-4">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
