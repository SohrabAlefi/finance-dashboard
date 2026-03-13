import { useTheme } from '../context/ThemeContext';
export default function StatCard({ title, value, subtitle, icon: Icon, color }) {
  const { isDark } = useTheme();
  return (<div className={`rounded-2xl p-6 flex items-start gap-4 ${isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-800 shadow-sm border border-gray-100'}`}><div className={`p-3 rounded-xl ${color}`}><Icon size={20} className="text-white" /></div><div><p className={`text-xs font-medium mb-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{title}</p><p className="text-2xl font-bold">{value}</p>{subtitle && <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{subtitle}</p>}</div></div>);
}
