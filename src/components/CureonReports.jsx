import React, { useState, useRef, useEffect, useCallback } from 'react';
import Navbar from './layout/Navbar';
import Sidebar from './layout/Sidebar';
import TrustBar from './layout/TrustBar';
import ReportCard from './reports/ReportCard';
import ReportRow from './reports/ReportRow';
import DetailPanel from './reports/DetailPanel';
import FolderModal from './modals/FolderModal';
import UploadModal from './modals/UploadModal';
import ContextMenu from './modals/ContextMenu';
import { SEED } from '../data/sampleData';
import { SKYBG } from '../utils/constants';
import { getTodayDate, formatFileSize } from '../utils/helpers';

const CureonReports = () => {
  const [dark, setDark] = useState(false);
  const [view, setView] = useState("grid");
  const [navKey, setNavKey] = useState("all");
  const [search, setSearch] = useState("");
  const [reports, setReports] = useState(SEED);
  const [selected, setSelected] = useState(null);
  const [newOpen, setNewOpen] = useState(false);
  const [ctxMenu, setCtxMenu] = useState(null);
  const [sideOpen, setSideOpen] = useState(false);
  const [sortBy, setSortBy] = useState("date");
  const [showFolder, setShowFolder] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [showUpload, setShowUpload] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [uploadFiles, setUploadFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadDone, setUploadDone] = useState(false);

  const newRef = useRef(null);
  const fileInputRef = useRef(null);
  const folderInputRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (newRef.current && !newRef.current.contains(e.target)) setNewOpen(false);
      setCtxMenu(null);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const closeUpload = () => {
    setShowUpload(false);
    setUploadFiles([]);
    setUploading(false);
    setUploadDone(false);
    setDragOver(false);
  };

  const confirmUpload = () => {
    if (!uploadFiles.length) return;
    setUploading(true);
    setTimeout(() => {
      const newReports = uploadFiles.map((f, i) => ({
        id: Date.now() + i,
        name: f.name.replace(/\.[^.]+$/, ""),
        date: getTodayDate(),
        doctor: "Uploaded by you",
        status: "Ready",
        type: "Uploaded",
        size: formatFileSize(f.size),
        starred: false,
        fileType: f.name.split(".").pop().toLowerCase(),
        results: [],
      }));
      setReports(prev => [...newReports, ...prev]);
      setUploading(false);
      setUploadDone(true);
      setTimeout(closeUpload, 1200);
    }, 1600);
  };

  const confirmFolder = () => {
    const name = folderName.trim();
    if (!name) return;
    setReports(prev => [{
      id: Date.now(),
      name,
      date: getTodayDate(),
      doctor: "—",
      status: "Folder",
      type: "Folder",
      size: "—",
      starred: false,
      results: [],
    }, ...prev]);
    setFolderName("");
    setShowFolder(false);
  };

  const toggleStar = (id) => setReports(rs => rs.map(r => r.id === id ? { ...r, starred: !r.starred } : r));
  const deleteReport = (id) => {
    setReports(rs => rs.filter(r => r.id !== id));
    if (selected?.id === id) setSelected(null);
    setCtxMenu(null);
  };

  const handleContextMenu = (e, id) => {
    e.preventDefault();
    setCtxMenu({ id, x: e.clientX, y: e.clientY });
  };

  const visible = reports
    .filter(r => {
      if (navKey === "starred") return r.starred;
      if (navKey === "uploaded") return r.type === "Uploaded";
      if (navKey !== "all") return r.type.toLowerCase() === navKey;
      return true;
    })
    .filter(r => r.name.toLowerCase().includes(search.toLowerCase()) || r.doctor.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sortBy === "name" ? a.name.localeCompare(b.name) : new Date(b.date) - new Date(a.date));

  return (
    <div className={`min-h-screen transition-colors duration-300 ${dark ? "bg-[#0F1B2D]" : ""}`}
      style={!dark ? { background: SKYBG } : {}}>
      
      <Navbar dark={dark} setDark={setDark} search={search} setSearch={setSearch} 
        sideOpen={sideOpen} setSideOpen={setSideOpen} />
      
      {/* Main layout with proper sidebar and content spacing */}
      <div className="relative">
        <Sidebar dark={dark} navKey={navKey} setNavKey={setNavKey} reports={reports}
          sideOpen={sideOpen} setSideOpen={setSideOpen} newOpen={newOpen} setNewOpen={setNewOpen}
          setShowUpload={setShowUpload} setShowFolder={setShowFolder} folderInputRef={folderInputRef} />
        
        {/* Main content - offset for sidebar on desktop */}
        <main className="lg:ml-64 transition-all duration-300 min-h-[calc(100vh-56px)]">
          <div className="max-w-[1400px] mx-auto p-4 lg:p-6">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <h1 className={`text-base font-semibold ${dark ? "text-slate-100" : "text-slate-800"}`}>
                {navKey === "all" ? "All Reports" : navKey === "starred" ? "Starred" : 
                 navKey === "uploaded" ? "Uploaded" : `${navKey.charAt(0).toUpperCase() + navKey.slice(1)} Tests`}
                <span className={`ml-2 text-xs font-normal ${dark ? "text-slate-500" : "text-slate-400"}`}>({visible.length})</span>
              </h1>
              <div className="flex items-center gap-2">
                <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                  className={`text-xs px-3 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${
                    dark ? "bg-[#1A2B42] border-[#1E3A5F] text-slate-300" : "bg-white border-slate-200 text-slate-600"
                  }`}>
                  <option value="date">Date</option>
                  <option value="name">Name</option>
                </select>
                <div className={`flex rounded-lg border overflow-hidden ${dark ? "border-[#1E3A5F]" : "border-slate-200"}`}>
                  {["grid", "list"].map(v => (
                    <button key={v} onClick={() => setView(v)}
                      className={`px-3 py-1.5 transition ${view === v ? "text-white" : dark ? "text-slate-400" : "text-slate-500"}`}
                      style={view === v ? { background: "#2D3580" } : {}}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {v === "grid" 
                          ? <path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
                          : <path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>}
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Empty State */}
            {visible.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${dark ? "bg-[#1A2B42]" : "bg-white"} shadow`}>
                  <span className="text-2xl">📋</span>
                </div>
                <p className={`text-sm font-medium ${dark ? "text-slate-100" : "text-slate-800"}`}>No reports found</p>
                <p className={`text-xs mt-1 ${dark ? "text-slate-500" : "text-slate-400"}`}>Try a different search or upload a report</p>
              </div>
            )}

            {/* Grid View */}
            {view === "grid" && visible.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {visible.map(r => <ReportCard key={r.id} report={r} dark={dark} 
                  onSelect={setSelected} onStar={toggleStar} onContextMenu={handleContextMenu} />)}
              </div>
            )}

            {/* List View */}
            {view === "list" && visible.length > 0 && (
              <div className={`${dark ? "bg-[#1A2B42]" : "bg-white"} rounded-2xl border ${dark ? "border-[#1E3A5F]" : "border-slate-100"} overflow-hidden shadow-sm`}>
                <div className={`flex items-center gap-3 px-4 py-2 border-b ${dark ? "border-[#1E3A5F]" : "border-slate-100"} ${dark ? "bg-[#111C2E]" : "bg-slate-50"}`}>
                  <div className="w-8 shrink-0"/>
                  <p className={`flex-1 text-xs font-semibold uppercase tracking-wide ${dark ? "text-slate-400" : "text-slate-500"}`}>Name</p>
                  <p className={`text-xs font-semibold uppercase tracking-wide hidden sm:block w-24 ${dark ? "text-slate-400" : "text-slate-500"}`}>Type</p>
                  <p className={`text-xs font-semibold uppercase tracking-wide hidden md:block w-24 text-right ${dark ? "text-slate-400" : "text-slate-500"}`}>Date</p>
                  <p className={`text-xs font-semibold uppercase tracking-wide hidden lg:block w-16 text-right ${dark ? "text-slate-400" : "text-slate-500"}`}>Size</p>
                  <div className="w-6 shrink-0"/>
                </div>
                {visible.map(r => <ReportRow key={r.id} report={r} dark={dark} 
                  onSelect={setSelected} onStar={toggleStar} onContextMenu={handleContextMenu} />)}
              </div>
            )}

            {/* Trust Bar */}
            <TrustBar dark={dark} />
          </div>
        </main>
      </div>

      {/* Modals */}
      {selected && <DetailPanel report={selected} dark={dark} onClose={() => setSelected(null)} />}
      {showFolder && <FolderModal dark={dark} folderName={folderName} setFolderName={setFolderName}
        onClose={() => { setShowFolder(false); setFolderName(""); }}
        onConfirm={confirmFolder} folderInputRef={folderInputRef} />}
      {showUpload && <UploadModal dark={dark} show={showUpload} onClose={closeUpload}
        onConfirm={confirmUpload} uploadFiles={uploadFiles} setUploadFiles={setUploadFiles}
        uploading={uploading} uploadDone={uploadDone} dragOver={dragOver} setDragOver={setDragOver}
        fileInputRef={fileInputRef} />}
      {ctxMenu && <ContextMenu dark={dark} x={ctxMenu.x} y={ctxMenu.y}
        report={reports.find(r => r.id === ctxMenu.id)} onClose={() => setCtxMenu(null)}
        onStar={toggleStar} onDelete={deleteReport} />}
    </div>
  );
};

export default CureonReports;