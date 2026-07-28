import React, { useState } from 'react';
import { CheckCircle2, XCircle, Plus, Trash2 } from 'lucide-react';
import { OptionAnalysis, ProConItem, ImpactWeight } from '../../types';

interface ProsConsViewProps {
  options: OptionAnalysis[];
  onUpdateOptions?: (updatedOptions: OptionAnalysis[]) => void;
}

export const ProsConsView: React.FC<ProsConsViewProps> = ({ options, onUpdateOptions }) => {
  const [newPointText, setNewPointText] = useState<Record<string, { proText: string; conText: string }>>({});

  const calculateNetScore = (pros: ProConItem[], cons: ProConItem[]) => {
    const weightVal = (w: ImpactWeight) => (w === 'High' ? 3 : w === 'Medium' ? 2 : 1);
    const proScore = pros.reduce((acc, p) => acc + weightVal(p.weight), 0);
    const conScore = cons.reduce((acc, c) => acc + weightVal(c.weight), 0);
    return proScore - conScore;
  };

  const handleAddPro = (optionId: string) => {
    const text = newPointText[optionId]?.proText?.trim();
    if (!text) return;

    const updated = options.map(opt => {
      if (opt.id === optionId) {
        const newItem: ProConItem = {
          id: `pro-${Date.now()}`,
          point: text,
          weight: 'Medium',
          reasoning: 'User added point',
        };
        return { ...opt, pros: [...opt.pros, newItem] };
      }
      return opt;
    });

    if (onUpdateOptions) onUpdateOptions(updated);
    setNewPointText(prev => ({
      ...prev,
      [optionId]: { ...(prev[optionId] || { conText: '' }), proText: '' },
    }));
  };

  const handleAddCon = (optionId: string) => {
    const text = newPointText[optionId]?.conText?.trim();
    if (!text) return;

    const updated = options.map(opt => {
      if (opt.id === optionId) {
        const newItem: ProConItem = {
          id: `con-${Date.now()}`,
          point: text,
          weight: 'Medium',
          reasoning: 'User added point',
        };
        return { ...opt, cons: [...opt.cons, newItem] };
      }
      return opt;
    });

    if (onUpdateOptions) onUpdateOptions(updated);
    setNewPointText(prev => ({
      ...prev,
      [optionId]: { ...(prev[optionId] || { proText: '' }), conText: '' },
    }));
  };

  const handleDeleteItem = (optionId: string, itemId: string, type: 'pro' | 'con') => {
    const updated = options.map(opt => {
      if (opt.id === optionId) {
        if (type === 'pro') {
          return { ...opt, pros: opt.pros.filter(p => p.id !== itemId) };
        } else {
          return { ...opt, cons: opt.cons.filter(c => c.id !== itemId) };
        }
      }
      return opt;
    });
    if (onUpdateOptions) onUpdateOptions(updated);
  };

  const getWeightBadge = (weight: ImpactWeight) => {
    switch (weight) {
      case 'High':
        return <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">High Impact</span>;
      case 'Medium':
        return <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300">Med</span>;
      case 'Low':
        return <span className="text-[10px] font-normal uppercase px-2 py-0.5 rounded bg-slate-900 text-slate-500">Low</span>;
    }
  };

  return (
    <div className="space-y-8">
      {/* Cards Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {options.map((option, idx) => {
          const netScore = calculateNetScore(option.pros, option.cons);
          const optionProText = newPointText[option.id]?.proText || '';
          const optionConText = newPointText[option.id]?.conText || '';

          return (
            <div
              key={option.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-xl"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between pb-4 mb-4 border-b border-slate-800">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                      Option {String.fromCharCode(65 + idx)}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-0.5">
                      {option.title}
                    </h3>
                    {option.description && (
                      <p className="text-xs text-slate-400 mt-1">
                        {option.description}
                      </p>
                    )}
                  </div>

                  {/* Net Score Badge */}
                  <div className="text-right shrink-0">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                      Net Score
                    </span>
                    <span
                      className={`text-lg font-extrabold ${
                        netScore > 0
                          ? 'text-emerald-400'
                          : netScore < 0
                          ? 'text-rose-400'
                          : 'text-slate-400'
                      }`}
                    >
                      {netScore > 0 ? `+${netScore}` : netScore}
                    </span>
                  </div>
                </div>

                {/* Pros List */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-xs font-bold uppercase text-emerald-400 tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Pros ({option.pros.length})
                    </span>
                  </div>

                  <div className="space-y-2">
                    {option.pros.map((pro) => (
                      <div
                        key={pro.id}
                        className="group bg-slate-950/80 border border-slate-800/80 hover:border-emerald-500/30 rounded-xl p-3 text-xs transition-all flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-100">
                              {pro.point}
                            </span>
                            {getWeightBadge(pro.weight)}
                          </div>
                          {pro.reasoning && (
                            <p className="text-slate-400 text-[11px]">
                              {pro.reasoning}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => handleDeleteItem(option.id, pro.id, 'pro')}
                          className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 p-1 transition-opacity"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Add Pro input */}
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={optionProText}
                      onChange={(e) =>
                        setNewPointText((prev) => ({
                          ...prev,
                          [option.id]: {
                            ...(prev[option.id] || { conText: '' }),
                            proText: e.target.value,
                          },
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleAddPro(option.id);
                      }}
                      placeholder="+ Add custom Pro point..."
                      className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                    <button
                      onClick={() => handleAddPro(option.id)}
                      disabled={!optionProText.trim()}
                      className="px-2.5 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/30 disabled:opacity-40"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Cons List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold uppercase text-rose-400 tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <XCircle className="w-4 h-4" />
                      Cons ({option.cons.length})
                    </span>
                  </div>

                  <div className="space-y-2">
                    {option.cons.map((con) => (
                      <div
                        key={con.id}
                        className="group bg-slate-950/80 border border-slate-800/80 hover:border-rose-500/30 rounded-xl p-3 text-xs transition-all flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-100">
                              {con.point}
                            </span>
                            {getWeightBadge(con.weight)}
                          </div>
                          {con.reasoning && (
                            <p className="text-slate-400 text-[11px]">
                              {con.reasoning}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => handleDeleteItem(option.id, con.id, 'con')}
                          className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 p-1 transition-opacity"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Add Con input */}
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={optionConText}
                      onChange={(e) =>
                        setNewPointText((prev) => ({
                          ...prev,
                          [option.id]: {
                            ...(prev[option.id] || { proText: '' }),
                            conText: e.target.value,
                          },
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleAddCon(option.id);
                      }}
                      placeholder="+ Add custom Con point..."
                      className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                    <button
                      onClick={() => handleAddCon(option.id)}
                      disabled={!optionConText.trim()}
                      className="px-2.5 py-1.5 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-semibold hover:bg-rose-500/30 disabled:opacity-40"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
