import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { LayoutDashboard, ReceiptText, TrendingUp, ShieldCheck, Shield, Menu, X, RotateCcw, FileText, User } from 'lucide-react';
import { cn } from '../utils/utils';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const { role, setRole, clearAllData, activePage, setActivePage } = useFinance();

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all data to defaults? This cannot be undone.')) {
      clearAllData();
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ReceiptText },
    { id: 'insights', label: 'Insights', icon: TrendingUp },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : -280 }}
        className={cn(
          "fixed top-0 left-0 h-full w-64 glass-panel border-r border-slate-200/50 z-50 flex flex-col transition-all duration-300",
          !isOpen && "-translate-x-full"
        )}
      >
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 rotate-3">
              <TrendingUp size={24} />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-900 font-display">FinTrack</span>
          </div>
          <button 
            onClick={() => setIsOpen(false)} 
            className="lg:hidden p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id);
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-300 group relative overflow-hidden",
                  isActive 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 translate-x-1" 
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <Icon size={20} className={cn(
                  "transition-transform duration-300",
                  isActive ? "scale-110" : "group-hover:scale-110"
                )} />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200/50 space-y-4 bg-slate-50/50">
          <div className="bg-white p-4 rounded-2xl border border-slate-200/50 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Access Level</p>
            <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-xl border border-slate-100">
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center",
                role === 'admin' ? "bg-indigo-100 text-indigo-600" : "bg-slate-100 text-slate-600"
              )}>
                {role === 'admin' ? <ShieldCheck size={18} /> : <Shield size={18} />}
              </div>
              <select 
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="flex-1 bg-transparent border-none text-sm font-bold text-slate-700 focus:ring-0 cursor-pointer"
              >
                <option value="admin">Administrator</option>
                <option value="viewer">Viewer Only</option>
              </select>
            </div>
          </div>

          <button 
            onClick={handleReset}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all duration-300"
          >
            <RotateCcw size={18} />
            Reset Data
          </button>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
