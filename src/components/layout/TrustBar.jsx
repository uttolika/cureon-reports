import React from 'react';
import { NAVY } from '../../utils/constants';

const TrustBar = ({ dark }) => {
  return (
    <div className={`mt-8 flex items-center justify-center gap-4 sm:gap-8 px-6 py-3 rounded-2xl border max-w-sm mx-auto shadow-sm ${
      dark ? "bg-[#1A2B42] border-[#1E3A5F]" : "bg-white border-slate-100"
    }`}>
      <span className={`flex items-center gap-2 text-xs font-medium ${dark ? "text-slate-300" : "text-slate-600"}`}>
        <span className="w-2 h-2 rounded-full" style={{ background: NAVY }}/> 24/7 Support
      </span>
      <span className={`w-px h-4 ${dark ? "bg-slate-700" : "bg-slate-200"}`}/>
      <span className={`flex items-center gap-2 text-xs font-medium ${dark ? "text-slate-300" : "text-slate-600"}`}>
        <span className="w-2 h-2 rounded-full" style={{ background: NAVY }}/> 100% Secure
      </span>
    </div>
  );
};

export default TrustBar;