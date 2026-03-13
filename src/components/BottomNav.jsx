import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, BarChart2, Settings } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const links = [
  { icon: LayoutDashboard, label: 'Home', to: '/dashboard' },
  { icon: ArrowLeftRight, label: 'Txns', to: '/transactions' },
  { icon: BarChart2, label: 'Analytics', to: '/analytics' },
  { icon: Settings, label: 'Settings', to: '/settings' },
];

export default function BottomNav() {
  const { isDark } = useTheme();
  return (
    <nav className={`md:hidden fixed bottom-0 left-0 right-0 z-40 flex justify-around items-center py-2 px-2 border-t ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
      {links.map(({ icon: Icon, label, to }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              isActive ? 'text-violet-500' : isDark ? 'text-gray-400' : 'text-gray-500'
            }`
          }
        >
          <Icon size={20} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
