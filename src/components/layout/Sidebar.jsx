// Menú lateral con los enlaces a cada sección.
// Usamos NavLink (de React Router) en lugar de <a>: cambia de página sin recargar
// y añade la clase "active" al enlace de la página actual.
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ArrowLeftRight, Wallet, CreditCard, CalendarDays, Building2 } from 'lucide-react'


// Lista de enlaces: si añadimos una sección nueva, solo hay que tocar este array.
const menuItems = [
  { path: '/', label: 'Inicio', icon: LayoutDashboard },
  { path: '/transactions', label: 'Transacciones', icon: ArrowLeftRight },
  { path: '/accounts', label: 'Cuentas', icon: Wallet },
  { path: '/cards', label: 'Tarjetas', icon: CreditCard },
  { path: '/appointments', label: 'Citas bancarias', icon: CalendarDays },
  { path: '/offices', label: 'Oficinas', icon: Building2 },
]

function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`sidebar bg-white border-end p-3 ${isOpen ? 'open' : ''}`}>
      <nav className="nav nav-pills flex-column gap-1">
        {menuItems.map((item) => {
          const Icon = item.icon // en mayúscula para que JSX lo trate como componente
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={onClose}
              className="nav-link d-flex align-items-center gap-2"
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar
