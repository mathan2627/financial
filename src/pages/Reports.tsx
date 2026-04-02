import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { FileText, Download, TrendingUp, ArrowLeft } from 'lucide-react';
import { formatCurrency } from '../utils/utils';
import { motion } from 'motion/react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

const Reports: React.FC = () => {
  const { transactions, setActivePage } = useFinance();

  const monthlyData = transactions.reduce((acc: any[], curr) => {
    const month = new Date(curr.date).toLocaleString('default', { month: 'short' });
    const existing = acc.find((item) => item.month === month);
    if (existing) {
      if (curr.type === 'income') existing.income += curr.amount;
      else existing.expense += curr.amount;
    } else {
      acc.push({
        month,
        income: curr.type === 'income' ? curr.amount : 0,
        expense: curr.type === 'expense' ? curr.amount : 0
      });
    }
    return acc;
  }, []);

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActivePage('insights')}
          className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-all font-bold group"
        >
          <div className="p-2 rounded-xl group-hover:bg-indigo-50 transition-colors">
            <ArrowLeft size={20} />
          </div>
          Back to Insights
        </button>
        <button className="btn-primary-3d bg-white text-slate-700 px-6 py-2.5 flex items-center gap-2 border border-slate-200 hover:bg-slate-50">
          <Download size={18} />
          Export PDF
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-3d p-10"
      >
        <div className="flex items-center gap-5 mb-12">
          <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center shadow-sm">
            <FileText size={28} />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Detailed Financial Report</h2>
            <p className="text-slate-400 font-bold mt-1">Comprehensive analysis of your income and spending patterns.</p>
          </div>
        </div>

        <div className="h-[420px] w-full mt-10">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="month" 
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
                cursor={{ fill: '#f8fafc', radius: 12 }}
                contentStyle={{
                  backgroundColor: '#fff',
                  borderRadius: '16px',
                  border: 'none',
                  boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
                  padding: '16px'
                }}
                itemStyle={{ fontWeight: 800, fontSize: '14px' }}
              />
              <Bar dataKey="income" fill="#10b981" radius={[8, 8, 0, 0]} name="Income" barSize={32} />
              <Bar dataKey="expense" fill="#f43f5e" radius={[8, 8, 0, 0]} name="Expense" barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="card-3d p-8"
        >
          <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mb-6">Key Findings</h3>
          <ul className="space-y-5">
            <li className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-lg transition-all duration-300">
              <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full mt-1.5 shrink-0 shadow-lg shadow-indigo-200" />
              <p className="text-slate-600 text-sm font-bold leading-relaxed">Your income has grown by <span className="text-indigo-600">8%</span> compared to the previous quarter.</p>
            </li>
            <li className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-lg transition-all duration-300">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full mt-1.5 shrink-0 shadow-lg shadow-emerald-200" />
              <p className="text-slate-600 text-sm font-bold leading-relaxed">Savings rate is currently at <span className="text-emerald-600">32%</span>, which is above your target of 25%.</p>
            </li>
          </ul>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="card-3d p-8"
        >
          <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mb-6">Recommendations</h3>
          <div className="p-6 rounded-2xl bg-indigo-50 border border-indigo-100">
            <p className="text-indigo-900 text-sm font-bold leading-relaxed">
              Based on your spending in the <span className="text-indigo-600 underline decoration-indigo-300 underline-offset-4">"Dining Out"</span> category, you could save an additional <span className="text-indigo-600">$200/month</span> by reducing restaurant visits by 20%. Consider allocating these savings to your emergency fund.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Reports;
