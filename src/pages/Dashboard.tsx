import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { Wallet, ArrowUpCircle, ArrowDownCircle, TrendingUp } from 'lucide-react';
import SummaryCard from '../components/SummaryCard';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { formatCurrency, cn } from '../utils/utils';
import { motion } from 'motion/react';

const Dashboard: React.FC = () => {
  const { transactions } = useFinance();

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  // Prepare chart data
  const chartData = transactions
    .slice()
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .reduce((acc: any[], curr) => {
      const date = curr.date;
      const lastBalance = acc.length > 0 ? acc[acc.length - 1].balance : 0;
      const newBalance = curr.type === 'income' ? lastBalance + curr.amount : lastBalance - curr.amount;

      const existing = acc.find((item) => item.date === date);
      if (existing) {
        existing.balance = newBalance;
      } else {
        acc.push({ date, balance: newBalance });
      }
      return acc;
    }, []);

  const categoryData = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc: any[], curr) => {
      const existing = acc.find((item) => item.name === curr.category);
      if (existing) {
        existing.value += curr.amount;
      } else {
        acc.push({ name: curr.category, value: curr.amount });
      }
      return acc;
    }, []);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard title="Total Balance" value={balance} icon={Wallet} color="blue" delay={0.1} />
        <SummaryCard title="Total Income" value={totalIncome} icon={ArrowUpCircle} color="green" delay={0.2} />
        <SummaryCard title="Total Expenses" value={totalExpenses} icon={ArrowDownCircle} color="red" delay={0.3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Balance Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 card-3d p-8"
        >
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Balance Trend</h3>
              <p className="text-sm font-bold text-slate-400 mt-1">Your financial growth over time</p>
            </div>
            <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-xl border border-slate-100">
              {['1W', '1M', '3M', '1Y'].map((p) => (
                <button key={p} className={cn(
                  "px-4 py-2 text-xs font-bold rounded-lg transition-all duration-300",
                  p === '1M' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400 hover:text-slate-600"
                )}>{p}</button>
              ))}
            </div>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 700 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 700 }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: '16px',
                    border: 'none',
                    boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
                    padding: '16px'
                  }}
                  itemStyle={{ fontWeight: 800, fontSize: '14px', color: '#1e293b' }}
                  formatter={(value: number) => [formatCurrency(value), 'Balance']}
                />
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="#4f46e5"
                  strokeWidth={4}
                  fillOpacity={1}
                  fill="url(#colorBalance)"
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card-3d p-8 flex flex-col"
        >
          <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-1">Spending</h3>
          <p className="text-sm font-bold text-slate-400 mb-10">Expenses by category</p>
          <div className="flex-1 min-h-[280px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={75}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: '16px',
                    border: 'none',
                    boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value: number) => [formatCurrency(value), 'Spent']}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</span>
              <span className="text-2xl font-extrabold text-slate-800 tracking-tight">
                {formatCurrency(categoryData.reduce((a, b) => a + b.value, 0))}
              </span>
            </div>
          </div>
          <div className="mt-8 space-y-4">
            {categoryData.slice(0, 3).map((item, i) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: COLORS[i] }}></div>
                  <span className="text-sm font-bold text-slate-600">{item.name}</span>
                </div>
                <span className="text-sm font-extrabold text-slate-800">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
