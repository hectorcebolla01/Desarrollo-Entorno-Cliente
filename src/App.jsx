import { NavLink, Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard.jsx';
import Transactions from './pages/Transactions.jsx';
import Accounts from './pages/Accounts.jsx';
import Cards from './pages/Cards.jsx';
import Appointments from './pages/Appointments.jsx';
import Advisors from './pages/Advisors.jsx';

// Temporary navigation used only to verify the routes in Phase 1.
// It will be replaced by MainLayout, Sidebar and Navbar in Phase 2.
const ROUTES = [
  { path: '/', label: 'Dashboard', element: <Dashboard /> },
  { path: '/transactions', label: 'Transactions', element: <Transactions /> },
  { path: '/accounts', label: 'Accounts', element: <Accounts /> },
  { path: '/cards', label: 'Cards', element: <Cards /> },
  { path: '/appointments', label: 'Appointments', element: <Appointments /> },
  { path: '/advisors', label: 'Advisors', element: <Advisors /> },
];

function App() {
  return (
    <>
      <nav className="nav nav-pills p-3 bg-light">
        {ROUTES.map(({ path, label }) => (
          <NavLink key={path} to={path} end className="nav-link">
            {label}
          </NavLink>
        ))}
      </nav>

      <main className="container py-4">
        <Routes>
          {ROUTES.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
        </Routes>
      </main>
    </>
  );
}

export default App;
