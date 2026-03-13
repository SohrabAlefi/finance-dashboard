import { useState } from 'react';
import { Trash2, Search } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import BottomNav from '../components/BottomNav';
import { useTheme } from '../context/ThemeContext';
import { useAppData } from '../context/AppDataContext';

const CATEGORIES = ['All', 'Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Income', 'Other'];

const CATEGORY_COLORS = {
  Income: 'bg-emerald-500/20 text-emerald-400',
  Food: 'bg-orange-500/20 text-orange-400',
  Transport: 'bg-blue-500/20 text-blue-400',
  Shopping: 'bg-pink-500/20 text-pink-400',
  Bills: 'bg-yellow-500/20 text-yellow-400',
  Entertainment: 'bg-purple-500/20 text-purple-400',
  Other: 'bg-gray-500/20 text-gray-400',
};

export default function Transactions() {
  const { isDark } = useTheme();
  const { transactions, deleteTransaction } = useAppData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = transactions.filter(t => {
    const matchSearch = t.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || t.category === category;
    return matchSearch && matchCat;
  });

  const inputCls = `px-3 py-2 rounded-lg border text-sm ${isDark ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'}`;

  return (
    <div className={`flex min-h-screen ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 overflow-auto pb-20 md:pb-8">
        <h1 className="text-xl md:text-2xl font-bold mb-6">Transactions</h1>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className={`${inputCls} w-full pl-9`} placeholder="Search transactions..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className={inputCls} value={category} onChange={e => setCategory(e.target.value)}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        {/* Desktop table */}
        <div className={`hidden md:block rounded-2xl overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-white border border-gray-100 shadow-sm'}`}>
          <table className="w-full text-sm">
            <thead>
              <tr className={isDark ? 'border-b border-gray-700 text-gray-400' : 'border-b border-gray-100 text-gray-500'}>
                <th className="text-left px-6 py-4">Description</th>
                <th className="text-left px-6 py-4">Category</th>
                <th className="text-left px-6 py-4">Date</th>
                <th className="text-right px-6 py-4">Amount</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id} className={`border-b last:border-0 ${isDark ? 'border-gray-700 hover:bg-gray-700/50' : 'border-gray-50 hover:bg-gray-50'} transition`}>
                  <td className="px-6 py-4 font-medium">{t.description}</td>
                  <td className="px-6 py-4"><span className={`text-xs px-2 py-1 rounded-full font-medium ${CATEGORY_COLORS[t.category] || CATEGORY_COLORS.Other}`}>{t.category}</span></td>
                  <td className={`px-6 py-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t.date}</td>
                  <td className={`px-6 py-4 text-right font-semibold ${t.type === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => deleteTransaction(t.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition"><Trash2 size={15} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p className={`text-center py-10 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>No transactions found.</p>}
        </div>

        {/* Mobile card layout */}
        <div className="md:hidden flex flex-col gap-3">
          {filtered.length === 0 && <p className={`text-center py-10 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>No transactions found.</p>}
          {filtered.map(t => (
            <div key={t.id} className={`rounded-2xl p-4 flex items-center justify-between ${isDark ? 'bg-gray-800' : 'bg-white border border-gray-100 shadow-sm'}`}>
              <div className="flex flex-col gap-1">
                <span className="font-medium text-sm">{t.description}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[t.category] || CATEGORY_COLORS.Other}`}>{t.category}</span>
                  <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{t.date}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`font-semibold text-sm ${t.type === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                  {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                </span>
                <button onClick={() => deleteTransaction(t.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
