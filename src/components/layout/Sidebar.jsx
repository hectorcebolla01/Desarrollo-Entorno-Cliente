// Menú lateral con los enlaces a cada sección.
// Usamos NavLink (de React Router) en lugar de <a>: cambia de página sin recargar
// y añade la clase "active" al enlace de la página actual.
import { NavLink } from 'react-router-dom'

// Lista de enlaces: si añadimos una sección nueva, solo hay que tocar este array.
const menuItems = [
  { path: '/', label: 'Inicio' },
  { path: '/transactions', label: 'Transacciones' },
  { path: '/accounts', label: 'Cuentas' },
  { path: '/cards', label: 'Tarjetas' },
  { path: '/appointments', label: 'Citas bancarias' },
  { path: '/advisors', label: 'Asesores' },
]

function Sidebar() {
  return (
    <aside className="sidebar bg-white border-end p-3">
      <nav className="nav nav-pills flex-column gap-1">
        {menuItems.map((item) => (
          <NavLink 
            key={item.path}
            to={item.path}
            end={item.path === "/" }
            className="nav-link"
         >  
          {item.label}
         </NavLink>
          
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
