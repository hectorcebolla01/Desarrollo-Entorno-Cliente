// Barra superior de la aplicación.
// De momento solo muestra el nombre del banco; más adelante podrá mostrar el usuario.
import { Link, useNavigate } from 'react-router-dom'
import { logoutClient } from '../../services/clientService.js'
import { Landmark, LogOut, Menu } from 'lucide-react'


function Navbar({ onToggleMenu }) {
  const navigate = useNavigate()



  function handleLogout() {
    logoutClient() // borra el token
    navigate('/login')
  }
  return (
    <header className="navbar navbar-dark bg-primary-madbank px-3 px-lg-4">
      <div className="d-flex align-items-center gap-3">
        {/* Botón ☰: solo se ve en el móvil (d-lg-none) */}
        <button
          type="button"
          className="btn btn-outline-light btn-sm d-lg-none"
          onClick={onToggleMenu}
          aria-label="Abrir menú"
        >
          <Menu size={20} />
        </button>

        <Link to="/" className="navbar-brand fw-bold mb-0 d-flex align-items-center gap-2">
          <Landmark size={22} />
          MADBANK
        </Link>
      </div>

      <button type="button" className="btn btn-outline-light btn-sm d-flex align-items-center gap-2" onClick={handleLogout}>
        <LogOut size={16} />
        <span className="d-none d-sm-inline">Cerrar sesión</span>
      </button>
    </header>
  )
}

export default Navbar
