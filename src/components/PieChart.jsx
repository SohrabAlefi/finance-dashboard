import { PieChart as RePieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { categoryBreakdown } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';
export default function PieChart() {
  const { isDark } = useTheme();
  return (<div className={`rounded-2xl p-6 ${isDark ? 'bg-gray-800' : 'bg-white border border-gray-100 shadow-sm'}`}><h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Spending by Category</h3><ResponsiveContainer width="100%" height={220}><RePieChart><Pie data={categoryBreakdown} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">{categoryBreakdown.map((entry, i) => (<Cell key={i} fill={entry.color} />))}</Pie><Tooltip formatter={v => [`$${v}`, '']} contentStyle={{ background: isDark ? '#1f2937' : '#fff', border: 'none', borderRadius: 8 }} /><Legend iconType="circle" iconSize={8} /></RePieChart></ResponsiveContainer></div>);
}
