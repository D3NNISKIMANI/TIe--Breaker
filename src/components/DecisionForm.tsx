import React, { useState } from 'react';
import { 
  Sparkles, 
  Plus, 
  Trash2, 
  Briefcase, 
  MapPin, 
  Home, 
  Code, 
  ArrowRight,
  HelpCircle,
  Zap,
  Loader2,
  SlidersHorizontal
} from 'lucide-react';
import { PRESET_DILEMMAS } from '../data/presets';
import { PresetDilemma } from '../types';

interface DecisionFormProps {
  onSubmit: (title: string, options: string[], context: string) => void;
  isLoading: boolean;
}

export const DecisionForm: React.FC<DecisionFormProps> = ({ onSubmit, isLoading }) => {
  const [title, setTitle] = useState('');
  const [options, setOptions] = useState<string[]>(['', '']);
  const [context, setContext] = useState('');
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingMessages = [
    'Analyzing decision parameters & trade-offs...',
    'Generating comprehensive Pros & Cons list for each option...',
    'Constructing Strengths, Weaknesses, Opportunities & Threats (SWOT)...',
    'Calculating weighted comparison matrix scores...',
    'Formulating AI Tie-Breaker verdict and pivot conditions...'
  ];

  const handleAddOption = () => {
    if (options.length < 5) {
      setOptions([...options, '']);
    }
  };

  const handleRemoveOption = (index: number) => {
    if (options.length > 2) {
      const newOptions = [...options];
      newOptions.splice(index, 1);
      setOptions(newOptions);
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSelectPreset = (preset: PresetDilemma) => {
    setTitle(preset.title);
    setOptions(preset.options);
    setContext(preset.context);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validOptions = options.map(o => o.trim()).filter(Boolean);
    if (!title.trim()) return;
    if (validOptions.length < 2) return;

    // Cycle loading message steps
    setLoadingStep(0);
    const interval = setInterval(() => {
      setLoadingStep(prev => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
    }, 1800);

    onSubmit(title.trim(), validOptions, context.trim());

    setTimeout(() => clearInterval(interval), 12000);
  };

  const renderPresetIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase': return <Briefcase className="w-4 h-4 text-indigo-400" />;
      case 'MapPin': return <MapPin className="w-4 h-4 text-emerald-400" />;
      case 'Home': return <Home className="w-4 h-4 text-amber-400" />;
      case 'Code': return <Code className="w-4 h-4 text-sky-400" />;
      default: return <Zap className="w-4 h-4 text-purple-400" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Intro Banner */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Objective AI Decision Engine</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Facing a tough choice? Let’s break the tie.
        </h2>
        <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
          Enter your dilemma and options below. AI will construct detailed <strong className="text-slate-200">Pros & Cons</strong>, <strong className="text-slate-200">SWOT Matrix</strong>, <strong className="text-slate-200">Weighted Decision Table</strong>, and a decisive <strong className="text-indigo-400">Verdict</strong>.
        </p>
      </div>

      {/* Preset Quick Starters */}
      <div className="mb-8 bg-slate-900/60 border border-slate-800 rounded-xl p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            Quick Example Dilemmas (1-Click Fill)
          </span>
          <span className="text-[11px] text-slate-500">Click to load</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {PRESET_DILEMMAS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className="flex items-start gap-3 p-3 text-left rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-indigo-500/50 transition-all group"
            >
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-700/60 group-hover:scale-105 transition-transform">
                {renderPresetIcon(preset.icon)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-200 group-hover:text-indigo-300 transition-colors truncate">
                    {preset.title}
                  </p>
                  <span className="text-[10px] text-slate-400 px-1.5 py-0.5 rounded bg-slate-900">
                    {preset.category}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">
                  {preset.options.join(' vs ')}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Dilemma Title */}
        <div>
          <label htmlFor="dilemma-title" className="block text-sm font-semibold text-slate-200 mb-2">
            What decision do you need to make? <span className="text-rose-400">*</span>
          </label>
          <div className="relative">
            <input
              id="dilemma-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Should I move to Chicago vs stay in Austin? or Which cloud database to pick?"
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm sm:text-base transition-all"
            />
          </div>
        </div>

        {/* Options List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-semibold text-slate-200">
              Options to Compare <span className="text-rose-400">*</span>
            </label>
            <span className="text-xs text-slate-400">
              {options.length}/5 options
            </span>
          </div>

          <div className="space-y-2.5">
            {options.map((option, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold flex items-center justify-center shrink-0">
                  {String.fromCharCode(65 + index)}
                </span>
                <input
                  type="text"
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  placeholder={`Option ${String.fromCharCode(65 + index)} (e.g. ${
                    index === 0 ? 'Accept Offer A ($170k Remote)' : 'Accept Offer B ($190k Hybrid)'
                  })`}
                  required
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all"
                />
                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveOption(index)}
                    className="p-2.5 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    title="Remove option"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {options.length < 5 && (
            <button
              type="button"
              onClick={handleAddOption}
              className="mt-2 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Another Option</span>
            </button>
          )}
        </div>

        {/* Additional Context & Constraints */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="context-input" className="block text-sm font-semibold text-slate-200">
              Personal Context, Priorities or Constraints <span className="text-slate-500 font-normal">(Optional)</span>
            </label>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
              Guides AI scoring
            </span>
          </div>
          <textarea
            id="context-input"
            rows={3}
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="e.g., Care most about career growth over next 2 years, budget under $3000/month, prefer remote work, low tolerance for financial risk..."
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all resize-none"
          />
        </div>

        {/* Submit Button & Loading State */}
        <div className="pt-2">
          {isLoading ? (
            <div className="bg-indigo-950/40 border border-indigo-500/30 rounded-xl p-6 text-center space-y-3">
              <div className="flex items-center justify-center gap-3">
                <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
                <span className="text-sm font-bold text-indigo-200">
                  {loadingMessages[loadingStep]}
                </span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-500 h-full transition-all duration-700 ease-out"
                  style={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
                />
              </div>
              <p className="text-xs text-slate-400">
                Building Pros/Cons, SWOT, Comparison Matrix & Tie-Breaker Verdict...
              </p>
            </div>
          ) : (
            <button
              type="submit"
              disabled={!title.trim() || options.map(o => o.trim()).filter(Boolean).length < 2}
              className="w-full py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-indigo-600/25 active:scale-[0.99] transition-all flex items-center justify-center gap-2 text-base"
            >
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>Analyze Options & Break Tie</span>
              <ArrowRight className="w-5 h-5 ml-1" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
