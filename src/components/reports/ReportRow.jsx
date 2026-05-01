import React from 'react';
import Icon, { Icons } from '../common/Icon';
import { TYPE_ICON } from '../../utils/constants';

const ReportRow = ({ report, dark, onSelect, onStar, onContextMenu }) => {
  // Function to get type badge color
  const getTypeColor = (type) => {
    const colors = {
      Blood: "bg-red-100 text-red-700",
      Thyroid: "bg-purple-100 text-purple-700",
      Cardiology: "bg-pink-100 text-pink-700",
      Diabetes: "bg-blue-100 text-blue-700",
      Liver: "bg-green-100 text-green-700",
      Vitamins: "bg-orange-100 text-orange-700",
      Uploaded: "bg-gray-100 text-gray-700",
      Folder: "bg-yellow-100 text-yellow-700",
      default: "bg-slate-100 text-slate-700"
    };
    return colors[type] || colors.default;
  };

  return (
    <div
      onContextMenu={(e) => onContextMenu(e, report.id)}
      onClick={() => report.type !== "Folder" && onSelect(report)}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
        dark ? "hover:bg-[#1E3A5F]/60" : "hover:bg-slate-50"
      } group`}
    >
      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
        style={{ background: dark ? "#0F1B2D" : "#EEF2FF" }}>
        {TYPE_ICON[report.type] || TYPE_ICON.default}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate ${dark ? "text-slate-100" : "text-slate-800"}`}>{report.name}</p>
        <p className={`text-xs truncate ${dark ? "text-slate-500" : "text-slate-400"}`}>{report.doctor}</p>
      </div>
      {/* Changed: Show Report Type instead of Status */}
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium hidden sm:inline-flex ${getTypeColor(report.type)}`}>
        {report.type}
      </span>
      <span className={`text-xs hidden md:block w-24 text-right ${dark ? "text-slate-500" : "text-slate-400"}`}>
        {report.date}
      </span>
      <span className={`text-xs hidden lg:block w-16 text-right ${dark ? "text-slate-500" : "text-slate-400"}`}>
        {report.size}
      </span>
      <button 
        onClick={(e) => { e.stopPropagation(); onStar(report.id); }}
        className={`opacity-0 group-hover:opacity-100 transition-opacity p-1 ${
          report.starred ? "!opacity-100 text-yellow-400" : "text-slate-300"
        }`}
      >
        <Icon d={Icons.star} size={14} fill={report.starred ? "#facc15" : "none"} 
          stroke={report.starred ? "#facc15" : "currentColor"}/>
      </button>
    </div>
  );
};

export default ReportRow;