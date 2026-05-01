import React from 'react';
import Icon, { Icons } from '../common/Icon';
import { NAVY } from '../../utils/constants';

const FolderModal = ({ dark, folderName, setFolderName, onClose, onConfirm, folderInputRef }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }}>
      <div className={`${dark ? "bg-[#1A2B42]" : "bg-white"} rounded-2xl shadow-2xl w-full max-w-sm`}>
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: dark ? "#1E3A5F" : "#e2e8f0" }}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#EEF2FF" }}>
              <span className="text-lg">📁</span>
            </div>
            <h2 className={`text-sm font-semibold ${dark ? "text-slate-100" : "text-slate-800"}`}>New Folder</h2>
          </div>
          <button onClick={onClose} className={`p-1.5 rounded-lg ${dark ? "hover:bg-[#1E3A5F]/60" : "hover:bg-slate-50"} ${dark ? "text-slate-400" : "text-slate-500"}`}>
            <Icon d={Icons.close} size={16}/>
          </button>
        </div>

        <div className="px-5 py-5">
          <label className={`block text-xs font-medium mb-2 ${dark ? "text-slate-400" : "text-slate-500"}`}>Folder name</label>
          <input
            ref={folderInputRef}
            autoFocus
            type="text"
            placeholder="e.g. 2026 Reports"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onConfirm()}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#2D3580]/30 transition ${
              dark 
                ? "bg-[#1A2B42] border-[#1E3A5F] text-slate-100 placeholder:text-slate-500"
                : "bg-slate-50 border-slate-200 text-slate-700 placeholder:text-slate-400"
            }`}
          />
          <p className={`text-xs mt-1.5 ${dark ? "text-slate-500" : "text-slate-400"}`}>
            Folders help you organise your reports by category or date.
          </p>
        </div>

        <div className="px-5 pb-5 flex gap-3 justify-end">
          <button onClick={onClose}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition ${
              dark ? "border-[#1E3A5F] text-slate-300 hover:bg-[#1E3A5F]" : "border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}>
            Cancel
          </button>
          <button onClick={onConfirm} disabled={!folderName.trim()}
            className={`px-5 py-2 rounded-xl text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed`}
            style={{ background: NAVY }}>
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

export default FolderModal;