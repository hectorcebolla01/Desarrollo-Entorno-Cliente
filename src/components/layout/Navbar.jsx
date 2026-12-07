// Barra superior de la aplicación.
// De momento solo muestra el nombre del banco; más adelante podrá mostrar el usuario.
import { Link, useNavigate } from 'react-router-dom'
import { logoutClient } from '../../services/clientService.js'
import { Landmark, LogOut } from 'lucide-react'

function Navbar() {
  const navigate = useNavigate()

  function handleLogout() {
    logoutClient() // borra el token
    navigate('/login')
  }
  return (
    <header className="navbar navbar-dark bg-primary-madbank px-4">
      <Link to="/" className="navbar-brand fw-bold mb-0 d-flex align-items-center gap-2">
        <Landmark size={22} />
        MADBANK
      </Link>
      <button type="button" className="btn btn-outline-light btn-sm d-flex align-items-center gap-2" onClick={handleLogout}>
        <LogOut size={16} />
        Cerrar sesión
      </button>
    </header>
  )
}

export default Navbar
