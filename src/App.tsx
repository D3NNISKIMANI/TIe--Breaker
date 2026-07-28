import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { DecisionForm } from './components/DecisionForm';
import { AnalysisResults } from './components/AnalysisResults';
import { SavedDecisionsModal } from './components/SavedDecisionsModal';
import { DecisionAnalysis } from './types';
import { AlertCircle, RefreshCw, Scale } from 'lucide-react';

export default function App() {
  const [activeAnalysis, setActiveAnalysis] = useState<DecisionAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedDecisions, setSavedDecisions] = useState<DecisionAnalysis[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Load saved decisions from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('tie_breaker_saved_decisions');
      if (stored) {
        setSavedDecisions(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load saved decisions from localStorage:', e);
    }
  }, []);

  // Save decision to localStorage
  const handleSaveDecision = (decision: DecisionAnalysis) => {
    const exists = savedDecisions.some(d => d.id === decision.id);
    if (!exists) {
      const updated = [decision, ...savedDecisions];
      setSavedDecisions(updated);
      try {
        localStorage.setItem('tie_breaker_saved_decisions', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to write to localStorage:', e);
      }
    }
  };

  const handleDeleteSavedDecision = (id: string) => {
    const updated = savedDecisions.filter(d => d.id !== id);
    setSavedDecisions(updated);
    try {
      localStorage.setItem('tie_breaker_saved_decisions', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to update localStorage:', e);
    }
  };

  const handleAnalyzeDecision = async (title: string, options: string[], context: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/analyze-decision', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, options, context }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error (${res.status})`);
      }

      const data: DecisionAnalysis = await res.json();
      setActiveAnalysis(data);
    } catch (err: any) {
      console.error('Analysis error:', err);
      setError(err.message || 'Failed to analyze decision. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const isCurrentSaved = activeAnalysis
    ? savedDecisions.some(d => d.id === activeAnalysis.id)
    : false;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white flex flex-col">
      {/* Navigation Header */}
      <Header
        onNewDecision={() => {
          setActiveAnalysis(null);
          setError(null);
        }}
        onOpenHistory={() => setIsHistoryOpen(true)}
        savedCount={savedDecisions.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {error && (
          <div className="max-w-3xl mx-auto mt-6 px-4">
            <div className="p-4 bg-rose-950/60 border border-rose-500/30 rounded-2xl flex items-start gap-3 text-rose-200 text-sm">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-bold text-rose-300">Decision Analysis Error</p>
                <p className="mt-0.5 text-xs text-rose-200/80">{error}</p>
                <button
                  onClick={() => setError(null)}
                  className="mt-2 text-xs font-semibold text-rose-400 hover:underline flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> Dismiss & Retry
                </button>
              </div>
            </div>
          </div>
        )}

        {!activeAnalysis ? (
          <DecisionForm onSubmit={handleAnalyzeDecision} isLoading={isLoading} />
        ) : (
          <AnalysisResults
            analysis={activeAnalysis}
            onReset={() => setActiveAnalysis(null)}
            onSave={handleSaveDecision}
            isSaved={isCurrentSaved}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-indigo-400" />
            <span className="font-semibold text-slate-400">Tie Breaker AI Studio</span>
          </div>
          <p>© {new Date().getFullYear()} Tie Breaker • Powered by Gemini AI</p>
        </div>
      </footer>

      {/* Saved Decisions Modal */}
      <SavedDecisionsModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        savedDecisions={savedDecisions}
        onSelectDecision={decision => setActiveAnalysis(decision)}
        onDeleteDecision={handleDeleteSavedDecision}
      />
    </div>
  );
}
