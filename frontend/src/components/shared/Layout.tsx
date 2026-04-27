import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import {
  LayoutDashboard, CreditCard, ArrowLeftRight,
  Banknote, ShieldCheck, LogOut
} from 'lucide-react';
import clsx from 'clsx';

const nav = [
  { to: '/',            icon: LayoutDashboard,  label: 'Dashboard'     },
  { to: '/cards',       icon: CreditCard,        label: 'My Cards'      },
  { to: '/payments',    icon: Banknote,           label: 'Payments'      },
  { to: '/compliance',  icon: ShieldCheck,        label: 'Disclosures'   },
];

export default function Layout() {
  const { logout, fullName } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-700 text-white flex flex-col">
        <div className="p-6 border-b border-brand-600">
          <h1 className="text-xl font-bold">💳 My Padala</h1>
          <p className="text-xs text-blue-200 mt-1">Credit Card Portal</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {nav.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to} to={to} end={to === '/'}
              className={({ isActive }) =>
                clsx('flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  isActive ? 'bg-white/20' : 'hover:bg-white/10')}
            >
              <Icon size={18} />{label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-brand-600">
          <p className="text-xs text-blue-200 mb-2 truncate">{fullName}</p>
          <button onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-red-300 hover:text-red-100">
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto p-8">
        <Outlet />
      </main>
    </div>
  );
}
