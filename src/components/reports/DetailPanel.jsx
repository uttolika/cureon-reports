import React from 'react';
import Icon, { Icons } from '../common/Icon';
import { NAVY, FLAG, TYPE_ICON } from '../../utils/constants';

const DetailPanel = ({ report, dark, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }}>
      <div className={`${dark ? "bg-[#1A2B42]" : "bg-white"} rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto`}>
        <div className="px-6 py-5 text-white rounded-t-2xl" style={{ background: NAVY }}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-blue-200 text-xs mb-1">{report.date} · {report.size}</p>
              <h2 className="text-lg font-semibold">{report.name}</h2>
              <p className="text-blue-200 text-sm mt-0.5">{report.doctor}</p>
            </div>
            <button onClick={onClose} className="text-blue-200 hover:text-white p-1">
              <Icon d={Icons.close} size={18}/>
            </button>
          </div>
        </div>
        
        <div className="p-6">
          {report.results.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-3xl mb-3">{TYPE_ICON[report.type] || "📄"}</div>
              <p className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>
                {report.type === "Uploaded"
                  ? "This is an uploaded file. Download to view the original."
                  : "Report is being processed…"}
              </p>
            </div>
          ) : (
            <>
              <h3 className={`text-sm font-semibold mb-4 ${dark ? "text-slate-100" : "text-slate-800"}`}>Test Results</h3>
              <div className="space-y-2.5">
                {report.results.map((res, i) => {
                  const fc = FLAG[res.flag];
                  return (
                    <div key={i} className={`flex items-center justify-between p-3 rounded-xl border ${
                      dark ? "bg-[#0F1B2D] border-[#1E3A5F]" : "bg-slate-50 border-slate-100"
                    }`}>
                      <div className="flex-1 min-w-0 mr-3">
                        <p className={`text-sm font-medium ${dark ? "text-slate-100" : "text-slate-800"}`}>{res.param}</p>
                        <p className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>Ref: {res.ref} {res.unit}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`text-sm font-semibold ${dark ? "text-slate-100" : "text-slate-800"}`}>
                          {res.value} <span className={`text-xs font-normal ${dark ? "text-slate-500" : "text-slate-400"}`}>{res.unit}</span>
                        </span>
                        <span className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${fc.bg} ${fc.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${fc.dot}`}/>
                          {fc.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className={`mt-4 p-4 rounded-xl border ${
                dark ? "bg-blue-900/20 border-blue-800/40" : "bg-blue-50 border-blue-100"
              }`}>
                <p className={`text-xs font-semibold mb-1 flex items-center gap-1 ${dark ? "text-blue-300" : "text-blue-700"}`}>
                  <Icon d={Icons.bolt} size={13}/> AI Health Insight
                </p>
                <p className={`text-xs leading-relaxed ${dark ? "text-blue-300" : "text-blue-700"}`}>
                  {report.results.some(x => x.flag !== "normal")
                    ? "One or more values are outside normal range. Please consult your doctor."
                    : "All values are within normal range. Keep up your healthy lifestyle!"}
                </p>
              </div>
            </>
          )}
          
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 text-white py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition"
              style={{ background: NAVY }}>
              <Icon d={Icons.dl} size={15}/> Download
            </button>
            <button className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium border transition ${
              dark ? "border-[#1E3A5F] text-slate-200 hover:bg-[#1E3A5F]" : "border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}>
              <Icon d={Icons.share} size={15}/> Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPanel;