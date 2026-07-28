import React, { useState } from 'react';
import { Sliders, Award, Info, Plus, Trash2 } from 'lucide-react';
import { ComparisonCriterion, OptionAnalysis } from '../../types';

interface ComparisonMatrixViewProps {
  criteria: ComparisonCriterion[];
  options: OptionAnalysis[];
}

export const ComparisonMatrixView: React.FC<ComparisonMatrixViewProps> = ({ criteria: initialCriteria, options }) => {
  const [criteria, setCriteria] = useState<ComparisonCriterion[]>(initialCriteria);

  const handleWeightChange = (criterionId: string, newWeight: number) => {
    setCriteria(prev =>
      prev.map(c => (c.id === criterionId ? { ...c, weight: newWeight } : c))
    );
  };

  // Calculate weighted total for each option
  // Score = sum(criterion.weight * score.rating) / sum(criterion.weight)
  const calculateOptionScore = (optionId: string) => {
    let totalWeightedScore = 0;
    let totalWeight = 0;

    criteria.forEach(crit => {
      const scoreObj = crit.scores[optionId];
      const rating = scoreObj ? scoreObj.rating : 5;
      totalWeightedScore += crit.weight * rating;
      totalWeight += crit.weight;
    });

    if (totalWeight === 0) return 0;
    return (totalWeightedScore / totalWeight).toFixed(1);
  };

  // Find top scoring option id
  const optionScoresMap = options.map(opt => ({
    id: opt.id,
    title: opt.title,
    score: parseFloat(calculateOptionScore(opt.id) as string),
  }));

  const maxScore = Math.max(...optionScoresMap.map(o => o.score));

  return (
    <div className="space-y-6">
      {/* Real-time Weighted Score Header Cards */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sliders className="w-5 h-5 text-indigo-400" />
              Weighted Decision Scorecard
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Adjust criterion weights below to reflect your personal priorities. Scores recalculate live.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {optionScoresMap.map((opt, i) => {
            const isLeader = opt.score === maxScore && opt.score > 0;
            return (
              <div
                key={opt.id}
                className={`p-4 rounded-xl border transition-all ${
                  isLeader
                    ? 'bg-indigo-950/40 border-indigo-500/50 shadow-lg shadow-indigo-500/10'
                    : 'bg-slate-950 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">
                    Option {String.fromCharCode(65 + i)}
                  </span>
                  {isLeader && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1">
                      <Award className="w-3 h-3 text-emerald-400" />
                      Highest Weighted Score
                    </span>
                  )}
                </div>
                <h4 className="text-sm font-semibold text-slate-200 truncate">
                  {opt.title}
                </h4>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-white">
                    {opt.score}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">/ 10</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Criteria Matrix Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[650px]">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-5 w-1/3">Decision Criterion</th>
                <th className="py-4 px-4 w-36 text-center">Importance Weight</th>
                {options.map((opt, i) => (
                  <th key={opt.id} className="py-4 px-5 text-left">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-indigo-400">
                        Option {String.fromCharCode(65 + i)}
                      </span>
                      <span className="text-slate-200 font-bold truncate">
                        {opt.title}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs">
              {criteria.map((crit) => (
                <tr key={crit.id} className="hover:bg-slate-850/50 transition-colors">
                  {/* Category Name */}
                  <td className="py-4 px-5">
                    <span className="font-bold text-slate-200 text-sm block">
                      {crit.category}
                    </span>
                  </td>

                  {/* Weight Slider */}
                  <td className="py-4 px-4 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <div className="flex items-center gap-2">
                        <input
                          type="range"
                          min="1"
                          max="5"
                          step="1"
                          value={crit.weight}
                          onChange={(e) =>
                            handleWeightChange(crit.id, parseInt(e.target.value, 10))
                          }
                          className="w-20 accent-indigo-500 cursor-pointer"
                        />
                        <span className="font-bold text-indigo-300 w-4 text-center">
                          {crit.weight}x
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500">
                        {crit.weight === 5 ? 'Critical' : crit.weight >= 3 ? 'Medium' : 'Low'}
                      </span>
                    </div>
                  </td>

                  {/* Option Scores */}
                  {options.map((opt) => {
                    const scoreObj = crit.scores[opt.id] || { rating: 5, detail: '-' };
                    const rating = scoreObj.rating;

                    return (
                      <td key={opt.id} className="py-4 px-5 align-top">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded text-xs font-bold ${
                                rating >= 8
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                  : rating >= 5
                                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                              }`}
                            >
                              {rating}/10
                            </span>
                          </div>
                          <p className="text-slate-400 text-[11px] leading-normal">
                            {scoreObj.detail}
                          </p>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
