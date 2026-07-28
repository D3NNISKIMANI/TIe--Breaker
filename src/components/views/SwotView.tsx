import React, { useState } from 'react';
import { ShieldCheck, AlertOctagon, TrendingUp, AlertTriangle } from 'lucide-react';
import { OptionAnalysis } from '../../types';

interface SwotViewProps {
  options: OptionAnalysis[];
}

export const SwotView: React.FC<SwotViewProps> = ({ options }) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string>(options[0]?.id || '');

  const currentOption = options.find(o => o.id === selectedOptionId) || options[0];

  if (!currentOption) return null;

  return (
    <div className="space-y-6">
      {/* Option Selection Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-slate-900 border border-slate-800 p-1.5 rounded-xl">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3">
          Select Option:
        </span>
        {options.map((opt, i) => (
          <button
            key={opt.id}
            onClick={() => setSelectedOptionId(opt.id)}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              selectedOptionId === opt.id
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Option {String.fromCharCode(65 + i)}: {opt.title}
          </button>
        ))}
      </div>

      {/* 4 Quadrants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-emerald-400 font-extrabold text-sm uppercase tracking-wider pb-3 border-b border-slate-800">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span>Strengths (Internal Advantages)</span>
          </div>
          <ul className="space-y-2.5">
            {currentOption.swot?.strengths?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="bg-slate-900 border border-rose-500/30 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-rose-400 font-extrabold text-sm uppercase tracking-wider pb-3 border-b border-slate-800">
            <AlertOctagon className="w-5 h-5 shrink-0" />
            <span>Weaknesses (Internal Drawbacks)</span>
          </div>
          <ul className="space-y-2.5">
            {currentOption.swot?.weaknesses?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="w-2 h-2 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Opportunities */}
        <div className="bg-slate-900 border border-sky-500/30 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-sky-400 font-extrabold text-sm uppercase tracking-wider pb-3 border-b border-slate-800">
            <TrendingUp className="w-5 h-5 shrink-0" />
            <span>Opportunities (External Upside)</span>
          </div>
          <ul className="space-y-2.5">
            {currentOption.swot?.opportunities?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="w-2 h-2 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Threats */}
        <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm uppercase tracking-wider pb-3 border-b border-slate-800">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>Threats (External Risks)</span>
          </div>
          <ul className="space-y-2.5">
            {currentOption.swot?.threats?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
