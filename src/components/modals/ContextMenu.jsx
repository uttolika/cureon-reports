import React from 'react';
import Icon, { Icons } from '../common/Icon';

const ContextMenu = ({ dark, x, y, report, onClose, onStar, onDelete }) => {
  return (
    <div className={`fixed z-50 rounded-xl shadow-xl py-1.5 w-44 border ${
      dark ? "bg-[#1A2B42] border-[#1E3A5F]" : "bg-white border-slate-200"
    }`} style={{ top: y, left: x }}>
      {[
        { icon: Icons.dl, label: "Download", action: onClose },
        { icon: Icons.share, label: "Share", action: onClose },
        { icon: Icons.star, label: report?.starred ? "Unstar" : "Star", action: () => { onStar(report.id); onClose(); } },
        { icon: Icons.trash, label: "Delete", action: () => { onDelete(report.id); onClose(); }, red: true },
      ].map((item, i) => (
        <button key={i} onClick={item.action}
          className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-sm transition
            ${item.red ? "text-red-500 hover:bg-red-50" : `${dark ? "text-slate-100" : "text-slate-800"} ${dark ? "hover:bg-[#1E3A5F]/60" : "hover:bg-slate-50"}`}`}>
          <Icon d={item.icon} size={14}/> {item.label}
        </button>
      ))}
    </div>
  );
};

export default ContextMenu;