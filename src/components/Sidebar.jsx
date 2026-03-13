import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, BarChart2, Settings } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const links = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
  { icon: ArrowLeftRight, label: 'Transactions', to: '/transactions' },
  { icon: BarChart2, label: 'Analytics', to: '/analytics' },
  { icon: Settings, label: 'Settings', to: '/settings' },
];

export default function Sidebar() {
  const { isDark } = useTheme();
  return (
    <aside className={`hidden md:flex w-64 min-h-screen flex-col py-8 px-4 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-800 border-r border-gray-200'}`}>
      <div className="text-2xl font-extrabold mb-10 bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent px-2">FinanceAI</div>
      <nav className="flex flex-col gap-1">
        {links.map(({ icon: Icon, label, to }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/30'
                  : isDark
                  ? 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
              }`
            }
          >
            <Icon size={18} />{label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
