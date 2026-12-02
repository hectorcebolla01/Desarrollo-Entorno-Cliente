import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
    { path: '/', label: 'Dashboard' },
    { path: '/transactions', label: 'Transactions' },
    { path: '/accounts', label: 'Accounts' },
    { path: '/cards', label: 'Cards' },
    { path: '/appointments', label: 'Appointments' },
    { path: '/advisors', label: 'Advisors' },
];

export function Sidebar() {
    return (
        <aside className="bg-primary text-white p-3" style={{ width: '240px' }}>
            <h2 className="h5 mb-4">MADBANK</h2>

            <nav className="nav flex-column gap-1">
                {NAV_ITEMS.map(({ path, label }) => (
                    <NavLink
                        key={path}
                        to={path}
                        end
                        className={({ isActive }) =>
                            isActive ? 'nav-link bg-white text-primary' : 'nav-link text-white'
                        }
                    >
                        {label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}
