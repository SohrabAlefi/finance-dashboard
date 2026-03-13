import { Music, Briefcase, ShoppingCart, Car, Tv, Zap, Package, DollarSign } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
const iconMap = { music: Music, briefcase: Briefcase, 'shopping-cart': ShoppingCart, car: Car, tv: Tv, zap: Zap, package: Package, 'dollar-sign': DollarSign };
export default function TransactionItem({ transaction }) {
  const { isDark } = useTheme();
  const Icon = iconMap[transaction.icon] || DollarSign;
  const isPositive = transaction.amount > 0;
  return (<div className={`flex items-center justify-between py-3 px-4 rounded-xl transition ${isDark ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'}`}><div className="flex items-center gap-3"><div className={`p-2 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}><Icon size={16} className={isDark ? 'text-gray-300' : 'text-gray-600'} /></div><div><p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>{transaction.description}</p><p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{transaction.category} · {transaction.date}</p></div></div><span className={`text-sm font-semibold ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>{isPositive ? '+' : ''}{transaction.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</span></div>);
}
