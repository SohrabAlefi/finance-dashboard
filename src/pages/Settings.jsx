import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import BottomNav from '../components/BottomNav';
import { useTheme } from '../context/ThemeContext';
import { useAppData } from '../context/AppDataContext';

const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment'];

export default function Settings() {
  const { isDark } = useTheme();
  const { deleteTransaction, transactions } = useAppData();
  const [currency, setCurrency] = useState('USD');
  const [budgets, setBudgets] = useState({ Food: 500, Transport: 200, Shopping: 300, Bills: 400, Entertainment: 150 });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm('Reset all transaction data? This cannot be undone.')) {
      localStorage.removeItem('finance_transactions');
      window.location.reload();
    }
  };

  const inputCls = `w-full px-3 py-2 rounded-lg border text-sm ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`;

  return (
    <div className={`flex min-h-screen ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 overflow-auto pb-20 md:pb-8">
        <h1 className="text-xl md:text-2xl font-bold mb-6">Settings</h1>
        <form onSubmit={handleSave} className="flex flex-col gap-6 max-w-lg">
          {/* Currency */}
          <div className={`rounded-2xl p-5 ${isDark ? 'bg-gray-800' : 'bg-white border border-gray-100 shadow-sm'}`}>
            <h2 className="font-semibold mb-3">Currency</h2>
            <select className={inputCls} value={currency} onChange={e => setCurrency(e.target.value)}>
              <option value="USD">USD — US Dollar</option>
              <option value="EUR">EUR — Euro</option>
              <option value="GBP">GBP — British Pound</option>
              <option value="JPY">JPY — Japanese Yen</option>
              <option value="CAD">CAD — Canadian Dollar</option>
            </select>
          </div>

          {/* Budget Goals */}
          <div className={`rounded-2xl p-5 ${isDark ? 'bg-gray-800' : 'bg-white border border-gray-100 shadow-sm'}`}>
            <h2 className="font-semibold mb-3">Monthly Budget Goals</h2>
            <div className="flex flex-col gap-3">
              {CATEGORIES.map(cat => (
                <div key={cat} className="flex items-center gap-3">
                  <label className={`w-28 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{cat}</label>
                  <input
                    className={inputCls}
                    type="number"
                    value={budgets[cat]}
                    onChange={e => setBudgets(b => ({ ...b, [cat]: parseInt(e.target.value) || 0 }))}
                    min="0"
                  />
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="py-2.5 px-6 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm transition">
            {saved ? '✓ Saved!' : 'Save Settings'}
          </button>
        </form>

        {/* Danger Zone */}
        <div className={`mt-6 max-w-lg rounded-2xl p-5 border ${isDark ? 'bg-gray-800 border-red-900/50' : 'bg-white border-red-200 shadow-sm'}`}>
          <h2 className="font-semibold text-red-400 mb-2">Danger Zone</h2>
          <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Reset all transaction data ({transactions.length} transactions). This cannot be undone.
          </p>
          <button onClick={handleReset} className="py-2 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition">
            Reset All Data
          </button>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
