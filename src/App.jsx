import { Wallet, TrendingUp, TrendingDown, Percent, Sun, Moon } from 'lucide-react';
import Sidebar from './components/Sidebar';
import StatCard from './components/StatCard';
import LineChart from './components/LineChart';
import BarChart from './components/BarChart';
import PieChart from './components/PieChart';
import TransactionList from './components/TransactionList';
import { summaryData } from './data/mockData';
import { ThemeProvider, useTheme } from './context/ThemeContext';
function Dashboard() {
  const { isDark, toggle } = useTheme();
  return (<div className={`flex min-h-screen ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}><Sidebar /><main className="flex-1 p-8 overflow-auto"><div className="flex items-center justify-between mb-8"><div><h1 className="text-2xl font-bold">Dashboard</h1><p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Welcome back, Sohrab 👋</p></div><button onClick={toggle} className={`p-2 rounded-lg transition ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}>{isDark ? <Sun size={18} /> : <Moon size={18} />}</button></div><div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6"><StatCard title="Total Balance" value={`$${summaryData.totalBalance.toLocaleString()}`} icon={Wallet} color="bg-violet-600" subtitle="All accounts" /><StatCard title="Monthly Income" value={`$${summaryData.monthlyIncome.toLocaleString()}`} icon={TrendingUp} color="bg-emerald-600" subtitle="March 2026" /><StatCard title="Monthly Expenses" value={`$${summaryData.monthlyExpenses.toLocaleString()}`} icon={TrendingDown} color="bg-red-600" subtitle="March 2026" /><StatCard title="Savings Rate" value={`${summaryData.savingsRate}%`} icon={Percent} color="bg-cyan-600" subtitle="vs last month ↑2%" /></div><div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6"><LineChart /><BarChart /></div><div className="grid grid-cols-1 xl:grid-cols-2 gap-6"><TransactionList /><PieChart /></div></main></div>);
}
export default function App() {
  return (<ThemeProvider><Dashboard /></ThemeProvider>);
}
