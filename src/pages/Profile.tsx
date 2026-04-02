import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { User, Mail, Shield, Settings, LogOut, Bell, Lock, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const Profile: React.FC = () => {
  const { role } = useFinance();

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-3d p-10 flex flex-col md:flex-row items-center gap-10 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
        
        <div className="relative">
          <div className="w-36 h-36 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 border-8 border-white shadow-2xl relative z-10">
            <User size={72} />
          </div>
          <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg border-4 border-white z-20">
            <Settings size={20} />
          </div>
        </div>

        <div className="text-center md:text-left space-y-4 relative z-10">
          <div>
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">Mathan Kumar</h2>
            <p className="text-slate-400 font-bold flex items-center justify-center md:justify-start gap-2 mt-1">
              <Mail size={18} className="text-indigo-400" />
              mathankumar05112006@gmail.com
            </p>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-xl text-[10px] font-extrabold uppercase tracking-widest shadow-sm">
              {role}
            </span>
            <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-xl text-[10px] font-extrabold uppercase tracking-widest shadow-sm">
              Active
            </span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="card-3d p-8 space-y-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center shadow-sm">
              <Settings size={24} />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Account Settings</h3>
          </div>

          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-400 group-hover:text-indigo-600 shadow-sm transition-colors">
                  <Bell size={20} />
                </div>
                <span className="text-sm font-bold text-slate-700">Notifications</span>
              </div>
              <div className="w-12 h-6 bg-indigo-600 rounded-full relative shadow-inner">
                <motion.div 
                  layout
                  className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-md" 
                />
              </div>
            </button>
            <button className="w-full flex items-center justify-between p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-400 group-hover:text-indigo-600 shadow-sm transition-colors">
                  <Lock size={20} />
                </div>
                <span className="text-sm font-bold text-slate-700">Security & Privacy</span>
              </div>
              <ArrowRight size={18} className="text-slate-300 group-hover:text-indigo-600 transition-colors" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="card-3d p-8 space-y-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shadow-sm">
              <Shield size={24} />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Data Privacy</h3>
          </div>

          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-100">
              <p className="text-sm font-bold text-emerald-900 leading-relaxed">
                Your financial data is stored locally in your browser. We do not transmit your transaction details to any external servers.
              </p>
            </div>
            <button className="w-full py-4 border-2 border-rose-100 text-rose-600 rounded-2xl font-extrabold hover:bg-rose-50 hover:border-rose-200 transition-all flex items-center justify-center gap-3 active:scale-95">
              <LogOut size={20} />
              Sign Out Securely
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
