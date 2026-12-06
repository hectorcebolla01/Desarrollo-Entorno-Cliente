// Barra superior de la aplicación.
// De momento solo muestra el nombre del banco; más adelante podrá mostrar el usuario.
import { Link } from 'react-router-dom'
function Navbar() {
  return (
    <header className="navbar navbar-dark bg-primary-madbank px-4">
      <Link to="/" className='navbar-brand fw-bold mb-0'>MADBANK</Link>
    </header>
  )
}

export default Navbar
