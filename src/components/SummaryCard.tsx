import React from 'react';
import { LucideIcon } from 'lucide-react';
import { formatCurrency } from '../utils/utils';
import { motion } from 'motion/react';

interface SummaryCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: 'blue' | 'green' | 'red';
  delay?: number;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, icon: Icon, color, delay = 0 }) => {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-600 shadow-blue-100",
    green: "bg-emerald-50 text-emerald-600 shadow-emerald-100",
    red: "bg-rose-50 text-rose-600 shadow-rose-100",
  };

  const iconBgClasses = {
    blue: "bg-blue-100",
    green: "bg-emerald-100",
    red: "bg-rose-100",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        scale: 1.02,
        rotateX: 2,
        rotateY: -2,
        transition: { duration: 0.2 }
      }}
      transition={{ delay }}
      className="card-3d p-6 flex items-center gap-5 cursor-default group perspective-1000"
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${iconBgClasses[color]} ${colorClasses[color].split(' ')[1]}`}>
        <Icon size={28} />
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{title}</p>
        <p className="text-3xl font-extrabold text-slate-800 tracking-tight">{formatCurrency(value)}</p>
      </div>
    </motion.div>
  );
};

export default SummaryCard;
