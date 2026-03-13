import Sidebar from '../components/Sidebar';
import BottomNav from '../components/BottomNav';
import LineChart from '../components/LineChart';
import BarChart from '../components/BarChart';
import PieChart from '../components/PieChart';
import { useTheme } from '../context/ThemeContext';

export default function Analytics() {
  const { isDark } = useTheme();
  return (
    <div className={`flex min-h-screen ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 overflow-auto pb-20 md:pb-8">
        <h1 className="text-xl md:text-2xl font-bold mb-6">Analytics</h1>
        <div className="flex flex-col gap-4 md:gap-6">
          <LineChart />
          <BarChart />
          <PieChart />
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
