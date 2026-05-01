import React from 'react';
import Icon, { Icons } from '../common/Icon';
import { NAVY, TYPE_ICON } from '../../utils/constants';

const ReportCard = ({ report, dark, onSelect, onStar, onContextMenu }) => {
  return (
    <div
      onContextMenu={(e) => onContextMenu(e, report.id)}
      onClick={() => report.type !== "Folder" && onSelect(report)}
      className={`${dark ? "bg-[#1A2B42] border-[#1E3A5F]" : "bg-white border-slate-100"} 
        rounded-2xl border shadow-sm hover:shadow-md cursor-pointer transition-all group relative`}
    >
      <div className="h-1.5 rounded-t-2xl" style={{ background: NAVY }}/>
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ background: dark ? "#0F1B2D" : "#EEF2FF" }}>
            {TYPE_ICON[report.type] || TYPE_ICON.default}
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); onStar(report.id); }}
            className={`opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full
              ${report.starred ? "!opacity-100 text-yellow-400" : "text-slate-300"}`}
          >
            <Icon d={Icons.star} size={15} fill={report.starred ? "#facc15" : "none"} 
              stroke={report.starred ? "#facc15" : "currentColor"}/>
          </button>
        </div>
        <h3 className={`text-sm font-semibold leading-snug mb-1 truncate ${dark ? "text-slate-100" : "text-slate-800"}`}>
          {report.name}
        </h3>
        <p className={`text-xs mb-3 truncate ${dark ? "text-slate-500" : "text-slate-400"}`}>
          {report.doctor}
        </p>
        <div className="flex items-center justify-between">
          {/* Changed: Show Report Type instead of Status */}
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            dark ? "bg-[#2D3580] text-white" : "bg-[#EEF2FF] text-[#2D3580]"
          }`}>
            {report.type}
          </span>
          <span className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{report.date}</span>
        </div>
      </div>
    </div>
  );
};

export default ReportCard;