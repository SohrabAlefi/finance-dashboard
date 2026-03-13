import { Wallet, TrendingUp, TrendingDown, Percent, Sun, Moon } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import BottomNav from '../components/BottomNav';
import StatCard from '../components/StatCard';
import LineChart from '../components/LineChart';
import BarChart from '../components/BarChart';
import PieChart from '../components/PieChart';
import TransactionList from '../components/TransactionList';
import { useTheme } from '../context/ThemeContext';
import { useAppData } from '../context/AppDataContext';

export default function Dashboard() {
  const { isDark, toggle } = useTheme();
  const { totalBalance, monthlyIncome, monthlyExpenses, savingsRate } = useAppData();
  return (
    <div className={`flex min-h-screen ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 overflow-auto pb-20 md:pb-8">
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div>
            <h1 className="text-xl md:text-2xl font-bold">Dashboard</h1>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Welcome back, Sohrab 👋</p>
          </div>
          <button onClick={toggle} className={`p-2 rounded-lg transition ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4 mb-6">
          <StatCard title="Total Balance" value={`$${totalBalance.toLocaleString()}`} icon={Wallet} color="bg-violet-600" subtitle="All accounts" />
          <StatCard title="Monthly Income" value={`$${monthlyIncome.toLocaleString()}`} icon={TrendingUp} color="bg-emerald-600" subtitle="This month" />
          <StatCard title="Monthly Expenses" value={`$${monthlyExpenses.toLocaleString()}`} icon={TrendingDown} color="bg-red-600" subtitle="This month" />
          <StatCard title="Savings Rate" value={`${savingsRate}%`} icon={Percent} color="bg-cyan-600" subtitle="vs last month" />
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6 mb-6">
          <LineChart />
          <BarChart />
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
          <TransactionList />
          <PieChart />
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
