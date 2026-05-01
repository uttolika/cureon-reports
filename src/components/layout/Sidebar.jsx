import React from 'react';
import Icon, { Icons } from '../common/Icon';
import { NAVY, NAV_ITEMS } from '../../utils/constants';

const Sidebar = ({ dark, navKey, setNavKey, reports, sideOpen, setSideOpen, newOpen, setNewOpen, setShowUpload, setShowFolder, folderInputRef }) => {
  return (
    <>
      {/* Mobile overlay */}
      {sideOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setSideOpen(false)}/>
      )}
      
      {/* Sidebar - Full height, fixed on left */}
      <aside className={`
        fixed top-14 left-0 z-30 lg:z-auto
        h-[calc(100vh-56px)] w-64
        flex-shrink-0 border-r 
        overflow-y-auto overflow-x-hidden
        transition-transform duration-300 ease-in-out
        ${dark ? "bg-[#111C2E] border-[#1E3A5F]" : "bg-white border-slate-200"}
        ${sideOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0
      `}>
        
        <div className="p-4 h-full flex flex-col">
          {/* New Button */}
          <div className="relative mb-5">
            <button
              onClick={(e) => { e.stopPropagation(); setNewOpen(!newOpen); }}
              className="flex items-center gap-2 text-sm font-semibold px-5 py-3 rounded-2xl shadow-md hover:shadow-lg active:scale-95 transition-all w-full text-white"
              style={{ background: NAVY }}
            >
              <Icon d={Icons.plus} size={16}/> New
              <span className="ml-auto"><Icon d={Icons.chevD} size={14}/></span>
            </button>

            {newOpen && (
              <div className={`absolute top-14 left-0 z-50 rounded-2xl shadow-xl w-56 py-2 overflow-hidden border ${
                dark ? "bg-[#1A2B42] border-[#1E3A5F]" : "bg-white border-slate-200"
              }`}>
                {[
                  { 
                    icon: Icons.upload, 
                    label: "Upload Report", 
                    desc: "PDF, JPG or PNG", 
                    action: () => { setNewOpen(false); setShowUpload(true); } 
                  },
                  { 
                    icon: Icons.folder, 
                    label: "New Folder", 
                    desc: "Organise your reports", 
                    action: () => { 
                      setNewOpen(false); 
                      setShowFolder(true); 
                      setTimeout(() => folderInputRef.current?.focus(), 50); 
                    } 
                  },
                ].map((item, i) => (
                  <button key={i} onClick={item.action}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition ${
                      dark ? "hover:bg-[#1E3A5F]/60" : "hover:bg-slate-50"
                    }`}
                  >
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      dark ? "bg-[#0F1B2D]" : "bg-slate-100"
                    }`}>
                      <span className={dark ? "text-slate-400" : "text-slate-500"}>
                        <Icon d={item.icon} size={16}/>
                      </span>
                    </span>
                    <div className="text-left">
                      <p className={`font-medium text-xs ${dark ? "text-slate-100" : "text-slate-800"}`}>{item.label}</p>
                      <p className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{item.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Navigation - Takes remaining space */}
          <nav className="flex-1 space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const active = navKey === item.key;
              const count = item.key === "starred" 
                ? reports.filter(r => r.starred).length 
                : item.key === "uploaded" 
                  ? reports.filter(r => r.type === "Uploaded").length 
                  : null;
              
              return (
                <button
                  key={item.key}
                  onClick={() => { setNavKey(item.key); setSideOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left
                    ${active ? "text-white" : `${dark ? "text-slate-400" : "text-slate-600"} ${dark ? "hover:bg-[#1E3A5F]/40" : "hover:bg-slate-100"}`}`}
                  style={active ? { background: NAVY } : {}}
                >
                  <span className="text-base flex-shrink-0">{item.icon}</span>
                  <span className="flex-1 text-left">{item.label}</span>
                  {count !== null && count > 0 && (
                    <span className={`flex-shrink-0 text-xs px-1.5 py-0.5 rounded-full min-w-[20px] text-center ${
                      active ? "bg-white/20 text-white" : `${dark ? "bg-slate-700 text-slate-300" : "bg-slate-100 text-slate-600"}`
                    }`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Optional: Add bottom section if needed 
          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
            <div className="text-xs text-slate-500 dark:text-slate-400 text-center">
              <p>Storage: 2.1 GB / 5 GB</p>
              <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mt-2 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: '42%', background: NAVY }} />
              </div>
            </div>
          </div>*/}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;