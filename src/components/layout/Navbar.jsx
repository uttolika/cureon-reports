import React from 'react';
import Icon, { Icons } from '../common/Icon';
import { NAVY } from '../../utils/constants';

const Navbar = ({ dark, setDark, search, setSearch, sideOpen, setSideOpen }) => {
  return (
    <nav className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
      dark ? "bg-[#111C2E] border-[#1E3A5F]" : "bg-white border-slate-100"
    }`}>
      <div className="max-w-[1400px] mx-auto px-4 h-14 flex items-center gap-3">
        <button 
          onClick={() => setSideOpen(!sideOpen)} 
          className={`lg:hidden p-2 rounded-lg ${dark ? "text-slate-400" : "text-slate-500"}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
        
        <span style={{ color: NAVY }} className="font-bold text-xl tracking-tight select-none mr-2">Cureon</span>
        
        <div className="flex-1 max-w-xl relative">
          <span className={`absolute left-3.5 top-2.5 ${dark ? "text-slate-500" : "text-slate-400"}`}>
            <Icon d={Icons.search} size={16}/>
          </span>
          <input 
            type="text" 
            placeholder="Search reports…"
            value={search} 
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full pl-10 pr-4 py-2 rounded-full border text-sm focus:outline-none focus:ring-2 focus:ring-[#2D3580]/30 transition ${
              dark 
                ? "bg-[#1A2B42] border-[#1E3A5F] text-slate-100 placeholder:text-slate-500"
                : "bg-slate-50 border-slate-200 text-slate-700 placeholder:text-slate-400"
            }`}
          />
        </div>
        
        <div className="flex items-center gap-2 ml-auto">
          <button 
            style={{ background: NAVY }}
            className="hidden sm:flex items-center gap-1.5 text-white text-xs font-medium px-4 py-2 rounded-full hover:opacity-90"
          >
            <Icon d={Icons.mail} size={14}/> Contact Us
          </button>
          
          <button className={`flex items-center gap-1 text-xs font-medium px-3 py-2 rounded-full border ${
            dark ? "border-[#1E3A5F] text-slate-300" : "border-slate-200 text-slate-600"
          } hover:opacity-80`}>
            <Icon d={Icons.help} size={14}/><span className="hidden sm:inline ml-0.5">Help</span>
          </button>
          
          <button 
            onClick={() => setDark(!dark)}
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
              dark ? "border-[#1E3A5F] text-yellow-300" : "border-slate-200 text-slate-600"
            }`}
          >
            <Icon d={dark ? Icons.sun : Icons.moon} size={17}/>
          </button>
          
          <button className={`w-9 h-9 rounded-full flex items-center justify-center border ${
            dark ? "border-[#1E3A5F] text-slate-300" : "border-slate-200 text-slate-500"
          }`}>
            <Icon d={Icons.user} size={17}/>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;