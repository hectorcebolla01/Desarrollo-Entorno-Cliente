// Estructura común a todas las páginas: Navbar arriba, Sidebar a la izquierda
// y la zona de contenido a la derecha.
// <Outlet /> es el hueco donde React Router pinta la página de la ruta actual.
import Navbar from './Navbar.jsx'
import Sidebar from './Sidebar.jsx'
import { Navigate, Outlet } from 'react-router-dom'
import { isLoggedIn } from '../../services/clientService.js'

function MainLayout() {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />
  }
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="d-flex flex-grow-1">
        <Sidebar />
        <main className="flex-grow-1 p-4">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
