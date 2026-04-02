import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { TrendingUp, TrendingDown, Target, Zap, PieChart, ArrowRight } from 'lucide-react';
import { formatCurrency, cn } from '../utils/utils';
import { motion } from 'motion/react';

const Insights: React.FC = () => {
  const { transactions, setActivePage } = useFinance();

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const savings = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? (savings / totalIncome) * 100 : 0;

  const categorySpending = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc: Record<string, number>, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});

  const categoryEntries = Object.entries(categorySpending);
  const highestCategory = categoryEntries.length > 0 
    ? categoryEntries.sort((a, b) => (b[1] as number) - (a[1] as number))[0] 
    : null;

  const insights = [
    {
      title: "Highest Spending",
      value: highestCategory ? highestCategory[0] : 'N/A',
      subValue: highestCategory ? formatCurrency(highestCategory[1] as number) : '$0.00',
      icon: PieChart,
      color: "text-rose-600",
      bg: "bg-rose-50",
      desc: "This is your largest expense category this period."
    },
    {
      title: "Total Savings",
      value: formatCurrency(savings),
      subValue: `${savingsRate.toFixed(1)}% savings rate`,
      icon: Target,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      desc: "The amount you've kept after all expenses."
    },
    {
      title: "Monthly Comparison",
      value: "+15%",
      subValue: "vs last month",
      icon: Zap,
      color: "text-blue-600",
      bg: "bg-blue-50",
      desc: "Your spending has increased compared to last month."
    }
  ];

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {insights.map((insight, index) => (
          <motion.div
            key={insight.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ delay: index * 0.1 }}
            className="card-3d p-8 group cursor-default"
          >
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3", insight.bg, insight.color)}>
              <insight.icon size={28} />
            </div>
            <h3 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-2">{insight.title}</h3>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{insight.value}</span>
              <span className={cn("text-xs font-bold", insight.color)}>{insight.subValue}</span>
            </div>
            <p className="text-slate-500 text-sm font-medium leading-relaxed opacity-80">{insight.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card-3d bg-indigo-600 p-10 text-white shadow-2xl shadow-indigo-200 overflow-hidden relative group"
      >
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight mb-8 font-display">Smart Financial Insights</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-5 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0 shadow-lg">
                <TrendingUp size={20} />
              </div>
              <p className="text-indigo-50 font-bold leading-relaxed">
                You spent <span className="text-white underline decoration-indigo-400 underline-offset-4">40% more</span> on Food this month. Consider setting a budget for dining out.
              </p>
            </div>
            <div className="flex items-start gap-5 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0 shadow-lg">
                <TrendingDown size={20} />
              </div>
              <p className="text-indigo-50 font-bold leading-relaxed">
                Your utility bills are <span className="text-white underline decoration-indigo-400 underline-offset-4">12% lower</span> than last month. Great job on energy saving!
              </p>
            </div>
          </div>
          <button 
            onClick={() => setActivePage('reports')}
            className="btn-primary-3d bg-white text-indigo-600 px-8 py-4 mt-10 hover:bg-indigo-50 flex items-center gap-3 text-lg"
          >
            View Detailed Report
            <ArrowRight size={22} />
          </button>
        </div>
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:scale-110 transition-transform duration-1000" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
      </motion.div>
    </div>
  );
};

export default Insights;
