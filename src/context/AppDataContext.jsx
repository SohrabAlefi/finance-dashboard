import { createContext, useContext, useState, useEffect } from 'react';

const STORAGE_KEY = 'finance_transactions';

const SEED_TRANSACTIONS = [
  { id: 1, description: 'Salary', amount: 5000, category: 'Income', type: 'income', date: '2026-01-01' },
  { id: 2, description: 'Rent', amount: 1200, category: 'Bills', type: 'expense', date: '2026-01-02' },
  { id: 3, description: 'Groceries', amount: 180, category: 'Food', type: 'expense', date: '2026-01-05' },
  { id: 4, description: 'Netflix', amount: 15, category: 'Entertainment', type: 'expense', date: '2026-01-07' },
  { id: 5, description: 'Bus Pass', amount: 45, category: 'Transport', type: 'expense', date: '2026-01-10' },
  { id: 6, description: 'Amazon Order', amount: 95, category: 'Shopping', type: 'expense', date: '2026-01-12' },
  { id: 7, description: 'Salary', amount: 5000, category: 'Income', type: 'income', date: '2026-02-01' },
  { id: 8, description: 'Electricity Bill', amount: 110, category: 'Bills', type: 'expense', date: '2026-02-03' },
  { id: 9, description: 'Restaurant', amount: 65, category: 'Food', type: 'expense', date: '2026-02-08' },
  { id: 10, description: 'Uber', amount: 30, category: 'Transport', type: 'expense', date: '2026-02-10' },
  { id: 11, description: 'Spotify', amount: 10, category: 'Entertainment', type: 'expense', date: '2026-02-14' },
  { id: 12, description: 'Clothes', amount: 140, category: 'Shopping', type: 'expense', date: '2026-02-15' },
  { id: 13, description: 'Freelance', amount: 800, category: 'Income', type: 'income', date: '2026-02-20' },
  { id: 14, description: 'Internet Bill', amount: 55, category: 'Bills', type: 'expense', date: '2026-02-22' },
  { id: 15, description: 'Salary', amount: 5000, category: 'Income', type: 'income', date: '2026-03-01' },
  { id: 16, description: 'Gym Membership', amount: 40, category: 'Bills', type: 'expense', date: '2026-03-02' },
  { id: 17, description: 'Coffee Shop', amount: 25, category: 'Food', type: 'expense', date: '2026-03-05' },
  { id: 18, description: 'Taxi', amount: 22, category: 'Transport', type: 'expense', date: '2026-03-07' },
  { id: 19, description: 'Movie Tickets', amount: 28, category: 'Entertainment', type: 'expense', date: '2026-03-09' },
  { id: 20, description: 'Electronics', amount: 250, category: 'Shopping', type: 'expense', date: '2026-03-11' },
];

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return SEED_TRANSACTIONS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (tx) => {
    setTransactions(prev => [{ ...tx, id: Date.now() }, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const income = transactions.filter(t => t.type === 'income');
  const expenses = transactions.filter(t => t.type === 'expense');
  const totalIncome = income.reduce((s, t) => s + t.amount, 0);
  const totalExpenses = expenses.reduce((s, t) => s + t.amount, 0);
  const totalBalance = totalIncome - totalExpenses;

  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const monthlyIncome = income.filter(t => t.date.startsWith(thisMonth)).reduce((s, t) => s + t.amount, 0);
  const monthlyExpenses = expenses.filter(t => t.date.startsWith(thisMonth)).reduce((s, t) => s + t.amount, 0);
  const savingsRate = monthlyIncome > 0 ? Math.round(((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100) : 0;

  return (
    <AppDataContext.Provider value={{ transactions, addTransaction, deleteTransaction, totalBalance, monthlyIncome, monthlyExpenses, savingsRate }}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  return useContext(AppDataContext);
}
