import { Navigate, NavLink, Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard.jsx';
import Transactions from './pages/Transactions.jsx';
import Accounts from './pages/Accounts.jsx';
import Cards from './pages/Cards.jsx';
import Appointments from './pages/Appointments.jsx';
import Advisors from './pages/Advisors.jsx';
import { MainLayout } from './components/layout/mainlayout.jsx';

// Temporary navigation used only to verify the routes in Phase 1.
// It will be replaced by MainLayout, Sidebar and Navbar in Phase 2.



function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path='/' element={<Dashboard />} />
        <Route path='/transactions' element={<Transactions />} />
        <Route path='/accounts' element={<Accounts />} />
        <Route path='/cards' element={<Cards />} />
        <Route path='/appointments' element={<Appointments />} />
        <Route path='/advisors' element={<Advisors />} />
        <Route path='*' element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
