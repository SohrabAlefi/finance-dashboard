import { BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { incomeVsExpenses } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';
export default function BarChart() {
  const { isDark } = useTheme();
  return (
    <div className={`rounded-2xl p-6 ${isDark ? 'bg-gray-800' : 'bg-white border border-gray-100 shadow-sm'}`}>
      <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Income vs Expenses</h3>
      <div style={{width:'100%', height:220}}>
        <ResponsiveContainer width="100%" height="100%">
          <ReBarChart data={incomeVsExpenses} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#f0f0f0'} />
            <XAxis dataKey="month" tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }} />
            <YAxis tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }} tickFormatter={v => `$${(v/1000).toFixed(1)}k`} />
            <Tooltip formatter={v => `$${v.toLocaleString()}`} contentStyle={{ background: isDark ? '#1f2937' : '#fff', border: 'none', borderRadius: 8 }} />
            <Legend />
            <Bar dataKey="income" fill="#10b981" radius={[4,4,0,0]} name="Income" />
            <Bar dataKey="expenses" fill="#ef4444" radius={[4,4,0,0]} name="Expenses" />
          </ReBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
