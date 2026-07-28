import React from 'react';
import { Award, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Sparkles, RefreshCw, Zap } from 'lucide-react';
import { DecisionVerdict, OptionAnalysis } from '../../types';

interface VerdictViewProps {
  verdict: DecisionVerdict;
  options: OptionAnalysis[];
  onSelectOptionManually?: (optionId: string) => void;
}

export const VerdictView: React.FC<VerdictViewProps> = ({ verdict, options }) => {
  const winningOption = options.find(o => o.id === verdict.winningOptionId) || options[0];

  return (
    <div className="space-y-6">
      {/* Top Banner Winner Announcement */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-48 h-48 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4 text-amber-400" />
              AI Tie Breaker Recommendation
            </div>

            {/* Confidence Score */}
            <div className="flex items-center gap-2 bg-slate-900/80 border border-slate-700/80 px-3.5 py-1.5 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs text-slate-400 font-medium">Confidence:</span>
              <span className="text-sm font-extrabold text-emerald-400">
                {verdict.confidenceScore}%
              </span>
            </div>
          </div>

          <div className="mb-6">
            <span className="text-xs text-indigo-300 font-semibold uppercase tracking-widest block mb-1">
              Recommended Choice
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
              <span>{verdict.winningOptionTitle}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                Winner
              </span>
            </h3>
            <p className="mt-2 text-base text-indigo-200 font-medium leading-relaxed">
              "{verdict.headline}"
            </p>
          </div>

          {/* Rationale Body */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 text-sm text-slate-300 leading-relaxed space-y-3">
            <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              Strategic Decision Rationale
            </h4>
            <p className="whitespace-pre-line text-slate-200">
              {verdict.detailedRationale}
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Key Trade-Offs & Pivot Conditions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Trade-Offs */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Accepted Trade-offs & Risks</span>
          </div>
          <p className="text-xs text-slate-400">
            By choosing this option, you are deliberately accepting these drawbacks:
          </p>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {verdict.keyTradeOffs.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pivot Conditions */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
            <RefreshCw className="w-4 h-4 shrink-0" />
            <span>When Should You Pivot?</span>
          </div>
          <p className="text-xs text-slate-400">
            Switch your decision if any of the following conditions become true:
          </p>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {verdict.pivotConditions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Actionable Next Steps */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6">
        <h4 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
          <Zap className="w-4 h-4 text-emerald-400" />
          Recommended Action Steps
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {verdict.nextSteps.map((step, idx) => (
            <div key={idx} className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <p className="text-xs text-slate-300 font-medium leading-normal">
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
