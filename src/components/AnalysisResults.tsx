import React, { useState } from 'react';
import { 
  Award, 
  Scale, 
  Table, 
  Grid, 
  Dices, 
  Share2, 
  Download, 
  Bookmark, 
  Check, 
  RotateCcw,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { DecisionAnalysis, AnalysisViewMode, OptionAnalysis } from '../types';
import { VerdictView } from './views/VerdictView';
import { ProsConsView } from './views/ProsConsView';
import { ComparisonMatrixView } from './views/ComparisonMatrixView';
import { SwotView } from './views/SwotView';
import { GutCheckTool } from './views/GutCheckTool';

interface AnalysisResultsProps {
  analysis: DecisionAnalysis;
  onReset: () => void;
  onSave: (analysis: DecisionAnalysis) => void;
  isSaved: boolean;
}

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({
  analysis: initialAnalysis,
  onReset,
  onSave,
  isSaved
}) => {
  const [analysis, setAnalysis] = useState<DecisionAnalysis>(initialAnalysis);
  const [viewMode, setViewMode] = useState<AnalysisViewMode>('verdict');
  const [copied, setCopied] = useState(false);

  const handleUpdateOptions = (updatedOptions: OptionAnalysis[]) => {
    setAnalysis(prev => ({ ...prev, options: updatedOptions }));
  };

  const handleCopyMarkdown = () => {
    const markdown = `# Tie Breaker Decision Report: ${analysis.title}
Category: ${analysis.category}
Date: ${new Date(analysis.createdAt).toLocaleDateString()}

${analysis.context ? `## Context & Priorities:\n${analysis.context}\n` : ''}
## AI Tie-Breaker Verdict:
🏆 Winner: **${analysis.verdict.winningOptionTitle}** (Confidence: ${analysis.verdict.confidenceScore}%)
Headline: "${analysis.verdict.headline}"

### Rationale:
${analysis.verdict.detailedRationale}

### Key Trade-Offs Accepted:
${analysis.verdict.keyTradeOffs.map(t => `- ${t}`).join('\n')}

### Pivot Conditions:
${analysis.verdict.pivotConditions.map(p => `- ${p}`).join('\n')}

## Pros & Cons Breakdown:
${analysis.options
  .map(
    opt => `### ${opt.title}
Pros:
${opt.pros.map(p => `- [${p.weight}] ${p.point}: ${p.reasoning}`).join('\n')}

Cons:
${opt.cons.map(c => `- [${c.weight}] ${c.point}: ${c.reasoning}`).join('\n')}
`
  )
  .join('\n')}

Generated via Tie Breaker AI Studio.
`;

    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs: { id: AnalysisViewMode; label: string; icon: React.ReactNode }[] = [
    { id: 'verdict', label: 'AI Verdict', icon: <Award className="w-4 h-4 text-amber-400" /> },
    { id: 'proscons', label: 'Pros & Cons', icon: <Scale className="w-4 h-4 text-indigo-400" /> },
    { id: 'table', label: 'Comparison Table', icon: <Table className="w-4 h-4 text-emerald-400" /> },
    { id: 'swot', label: 'SWOT Analysis', icon: <Grid className="w-4 h-4 text-sky-400" /> },
    { id: 'matrix', label: 'Gut Check Coin', icon: <Dices className="w-4 h-4 text-violet-400" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Header Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-bold uppercase">
              {analysis.category}
            </span>
            <span className="text-xs text-slate-400">
              {new Date(analysis.createdAt).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {analysis.title}
          </h2>

          {analysis.context && (
            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              <strong className="text-slate-300">Context:</strong> {analysis.context}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          <button
            onClick={() => onSave(analysis)}
            disabled={isSaved}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              isSaved
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20 active:scale-95'
            }`}
          >
            {isSaved ? <Check className="w-4 h-4 text-emerald-400" /> : <Bookmark className="w-4 h-4" />}
            <span>{isSaved ? 'Saved in History' : 'Save Decision'}</span>
          </button>

          <button
            onClick={handleCopyMarkdown}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all flex items-center gap-2"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4 text-slate-300" />}
            <span>{copied ? 'Copied Markdown!' : 'Copy Summary'}</span>
          </button>

          <button
            onClick={onReset}
            className="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all flex items-center gap-1.5"
            title="Start a new decision"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">New</span>
          </button>
        </div>
      </div>

      {/* Navigation View Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-800">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setViewMode(tab.id)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shrink-0 transition-all ${
              viewMode === tab.id
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800/80'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Active Tab View Content */}
      <div className="pt-2">
        {viewMode === 'verdict' && (
          <VerdictView verdict={analysis.verdict} options={analysis.options} />
        )}

        {viewMode === 'proscons' && (
          <ProsConsView options={analysis.options} onUpdateOptions={handleUpdateOptions} />
        )}

        {viewMode === 'table' && (
          <ComparisonMatrixView criteria={analysis.comparisonCriteria} options={analysis.options} />
        )}

        {viewMode === 'swot' && (
          <SwotView options={analysis.options} />
        )}

        {viewMode === 'matrix' && (
          <GutCheckTool options={analysis.options} />
        )}
      </div>
    </div>
  );
};
