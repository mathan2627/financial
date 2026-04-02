import React from 'react';
import { Search, Bell, User, Menu } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

interface NavbarProps {
  title: string;
  onMenuClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ title, onMenuClick }) => {
  const { searchQuery, setSearchQuery, setActivePage } = useFinance();

  return (
    <header className="h-20 glass-panel border-b border-slate-200/50 sticky top-0 z-30 px-4 lg:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2.5 hover:bg-slate-100 rounded-2xl text-slate-600 transition-all duration-300 active:scale-90"
        >
          <Menu size={24} />
        </button>
        <h1 className="text-xl lg:text-2xl font-extrabold text-slate-900 tracking-tight capitalize font-display">{title}</h1>
      </div>

      <div className="flex items-center gap-3 lg:gap-6">
        <div className="hidden md:flex items-center relative group">
          <Search className="absolute left-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
          <input
            type="text"
            placeholder="Search everything..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-11 pr-4 py-2.5 bg-slate-100/50 border border-transparent rounded-2xl text-sm font-medium focus:bg-white focus:border-indigo-200 focus:ring-4 focus:ring-indigo-500/10 w-72 transition-all duration-300 outline-none"
          />
        </div>

        <div className="flex items-center gap-2 lg:gap-4">
          <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-2xl relative transition-all duration-300 active:scale-90">
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white animate-pulse"></span>
          </button>
          <button 
            onClick={() => setActivePage('profile')}
            className="h-11 w-11 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer hover:ring-4 hover:ring-indigo-500/10 hover:bg-white border border-transparent hover:border-indigo-100 transition-all duration-300 active:scale-90 shadow-sm"
          >
            <User size={22} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
