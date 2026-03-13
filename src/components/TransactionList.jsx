import { transactions } from '../data/mockData';
import TransactionItem from './TransactionItem';
import { useTheme } from '../context/ThemeContext';
export default function TransactionList() {
  const { isDark } = useTheme();
  return (<div className={`rounded-2xl p-6 ${isDark ? 'bg-gray-800' : 'bg-white border border-gray-100 shadow-sm'}`}><h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Recent Transactions</h3><div className="flex flex-col gap-1">{transactions.map(t => <TransactionItem key={t.id} transaction={t} />)}</div></div>);
}
