import { LineChart as ReLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { balanceHistory } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';
export default function LineChart() {
  const { isDark } = useTheme();
  return (
    <div className={`rounded-2xl p-6 ${isDark ? 'bg-gray-800' : 'bg-white border border-gray-100 shadow-sm'}`}>
      <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Balance Over 6 Months</h3>
      <div style={{width:'100%', height:220}}>
        <ResponsiveContainer width="100%" height="100%">
          <ReLineChart data={balanceHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#f0f0f0'} />
            <XAxis dataKey="month" tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }} />
            <YAxis tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={v => [`$${v.toLocaleString()}`, 'Balance']} contentStyle={{ background: isDark ? '#1f2937' : '#fff', border: 'none', borderRadius: 8 }} />
            <Line type="monotone" dataKey="balance" stroke="#8b5cf6" strokeWidth={2.5} dot={{ fill: '#8b5cf6', r: 4 }} activeDot={{ r: 6 }} />
          </ReLineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
