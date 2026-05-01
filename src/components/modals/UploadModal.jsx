import React from 'react';
import Icon, { Icons } from '../common/Icon';
import { NAVY, ACCEPTED } from '../../utils/constants';
import { formatFileSize, getFileIcon } from '../../utils/helpers';

const UploadModal = ({ dark, show, onClose, onConfirm, uploadFiles, setUploadFiles, uploading, uploadDone, dragOver, setDragOver, onDrop, onDragOver, onDragLeave, fileInputRef }) => {
  const stageFiles = (files) => {
    const valid = Array.from(files).filter(f => ACCEPTED.includes(f.type));
    if (!valid.length) return;
    setUploadFiles(prev => {
      const names = prev.map(f => f.name);
      return [...prev, ...valid.filter(f => !names.includes(f.name))];
    });
  };

  const removeStaged = (name) => setUploadFiles(prev => prev.filter(f => f.name !== name));

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }}>
      <div className={`${dark ? "bg-[#1A2B42]" : "bg-white"} rounded-2xl shadow-2xl w-full max-w-md`}>
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: dark ? "#1E3A5F" : "#e2e8f0" }}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#EEF2FF" }}>
              <Icon d={Icons.upload} size={16} stroke={NAVY}/>
            </div>
            <h2 className={`text-sm font-semibold ${dark ? "text-slate-100" : "text-slate-800"}`}>Upload Report</h2>
          </div>
          <button onClick={onClose} className={`p-1.5 rounded-lg ${dark ? "hover:bg-[#1E3A5F]/60" : "hover:bg-slate-50"} ${dark ? "text-slate-400" : "text-slate-500"}`}>
            <Icon d={Icons.close} size={16}/>
          </button>
        </div>

        <div className="px-5 py-5 space-y-4">
          <div
            onDrop={(e) => { e.preventDefault(); setDragOver(false); stageFiles(e.dataTransfer.files); }}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-2xl flex flex-col items-center justify-center py-10 px-6 text-center cursor-pointer transition-all select-none
              ${dragOver
                ? "border-[#2D3580] scale-[1.01]"
                : dark ? "border-[#1E3A5F] hover:border-[#2D3580]" : "border-slate-300 hover:border-[#2D3580]"}`}
            style={dragOver ? { background: dark ? "rgba(45,53,128,0.12)" : "rgba(45,53,128,0.05)" } : {}}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 transition-all ${dragOver ? "scale-110" : ""}`}
              style={{ background: dragOver ? "#EEF2FF" : dark ? "#0F1B2D" : "#F8FAFF" }}>
              <Icon d={Icons.upload} size={26} stroke={dragOver ? NAVY : dark ? "#4A6FA5" : "#94a3b8"}/>
            </div>
            <p className={`text-sm font-semibold mb-1 ${dragOver ? "text-[#2D3580]" : dark ? "text-slate-100" : "text-slate-800"}`}>
              {dragOver ? "Drop files here" : "Drag & drop files here"}
            </p>
            <p className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>
              or <span className="underline" style={{ color: NAVY }}>click to browse</span>
            </p>
            <p className={`text-xs mt-2 ${dark ? "text-slate-500" : "text-slate-400"}`}>Supports PDF, JPG, PNG</p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              multiple
              className="hidden"
              onChange={(e) => stageFiles(e.target.files)}
            />
          </div>

          {uploadFiles.length > 0 && (
            <div className={`rounded-xl border overflow-hidden ${dark ? "border-[#1E3A5F]" : "border-slate-100"}`}>
              <div className={`px-3 py-2 border-b text-xs font-semibold ${dark ? "text-slate-400" : "text-slate-500"} ${
                dark ? "border-[#1E3A5F] bg-[#111C2E]" : "border-slate-100 bg-slate-50"
              }`}>
                {uploadFiles.length} file{uploadFiles.length > 1 ? "s" : ""} selected
              </div>
              <div className="divide-y" style={{ borderColor: dark ? "#1E3A5F" : "#f1f5f9" }}>
                {uploadFiles.map(f => (
                  <div key={f.name} className={`flex items-center gap-3 px-3 py-2.5 ${dark ? "bg-[#1A2B42]" : "bg-white"}`}>
                    <span className="shrink-0 text-lg">{getFileIcon(f.name.split(".").pop().toLowerCase())}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-medium truncate ${dark ? "text-slate-100" : "text-slate-800"}`}>{f.name}</p>
                      <p className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{formatFileSize(f.size)}</p>
                    </div>
                    {uploadDone
                      ? <span className="text-emerald-500 shrink-0"><Icon d={Icons.check} size={15} stroke="#10b981"/></span>
                      : !uploading && (
                          <button onClick={() => removeStaged(f.name)}
                            className={`shrink-0 p-1 rounded-lg ${dark ? "hover:bg-[#1E3A5F]/60" : "hover:bg-slate-50"} ${dark ? "text-slate-400" : "text-slate-500"}`}>
                            <Icon d={Icons.close} size={14}/>
                          </button>
                        )
                    }
                  </div>
                ))}
              </div>
            </div>
          )}

          {uploading && (
            <div>
              <div className={`w-full h-1.5 rounded-full overflow-hidden ${dark ? "bg-[#0F1B2D]" : "bg-slate-100"}`}>
                <div className="h-full rounded-full animate-progress-bar" style={{ background: NAVY, width: "100%" }}/>
              </div>
              <p className={`text-xs text-center mt-2 ${dark ? "text-slate-400" : "text-slate-500"}`}>Uploading…</p>
            </div>
          )}
          
          {uploadDone && (
            <p className="text-xs text-center text-emerald-600 font-medium flex items-center justify-center gap-1">
              <Icon d={Icons.check} size={13} stroke="#16a34a"/> Uploaded successfully!
            </p>
          )}
        </div>

        <div className="px-5 pb-5 flex gap-3 justify-end">
          <button onClick={onClose}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition ${
              dark ? "border-[#1E3A5F] text-slate-300 hover:bg-[#1E3A5F]" : "border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}>
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={!uploadFiles.length || uploading || uploadDone}
            className="px-5 py-2 rounded-xl text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
            style={{ background: NAVY }}>
            <Icon d={Icons.upload} size={14}/> Upload
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;