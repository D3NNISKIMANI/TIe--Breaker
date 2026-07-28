import React, { useState } from 'react';
import { Dices, Heart, AlertCircle, RefreshCw, Sparkles, Check, ThumbsUp, ThumbsDown } from 'lucide-react';
import { OptionAnalysis } from '../../types';

interface GutCheckToolProps {
  options: OptionAnalysis[];
}

export const GutCheckTool: React.FC<GutCheckToolProps> = ({ options }) => {
  const [isFlipping, setIsFlipping] = useState(false);
  const [selectedResult, setSelectedResult] = useState<OptionAnalysis | null>(null);
  const [gutReaction, setGutReaction] = useState<'relieved' | 'disappointed' | null>(null);

  const handleFlipCoin = () => {
    setIsFlipping(true);
    setGutReaction(null);
    setSelectedResult(null);

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * options.length);
      setSelectedResult(options[randomIndex]);
      setIsFlipping(false);
    }, 1200);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl max-w-3xl mx-auto text-center">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
          <Dices className="w-4 h-4 text-amber-400" />
          <span>The "Coin Flip" Behavioral Test</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-white">
          Still feeling 50/50 stuck? Try a Gut Check.
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
          Psychology shows that when a coin flips in the air, your mind instantly secretly hopes for one outcome over the other. Let's test your true intuition.
        </p>
      </div>

      {/* Coin Action */}
      <div className="py-6 flex flex-col items-center justify-center">
        {!selectedResult && !isFlipping && (
          <button
            onClick={handleFlipCoin}
            className="group relative px-8 py-5 rounded-2xl bg-gradient-to-tr from-amber-500 via-indigo-600 to-violet-600 text-white font-extrabold text-base shadow-xl shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
          >
            <Dices className="w-6 h-6 text-amber-200 group-hover:rotate-180 transition-transform duration-500" />
            <span>Flip the Decision Coin</span>
          </button>
        )}

        {isFlipping && (
          <div className="space-y-3">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500 to-amber-500 animate-spin flex items-center justify-center mx-auto border-4 border-slate-950">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <p className="text-sm font-bold text-indigo-300 animate-pulse">
              Flipping... Pay attention to what your gut wants to land on!
            </p>
          </div>
        )}

        {selectedResult && !isFlipping && (
          <div className="w-full space-y-6 animate-fadeIn">
            <div className="p-6 bg-slate-950 border border-indigo-500/40 rounded-2xl max-w-md mx-auto space-y-2 shadow-2xl">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 block">
                The Coin Forced
              </span>
              <h4 className="text-2xl font-extrabold text-white">
                {selectedResult.title}
              </h4>
            </div>

            {/* Intuition Reaction Probe */}
            <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800 space-y-4 max-w-md mx-auto">
              <p className="text-xs sm:text-sm font-bold text-slate-200">
                How did you feel the moment this option popped up?
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setGutReaction('relieved')}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    gutReaction === 'relieved'
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-emerald-500/50'
                  }`}
                >
                  <ThumbsUp className="w-4 h-4 text-emerald-400" />
                  <span>Relieved / Pleased</span>
                </button>

                <button
                  onClick={() => setGutReaction('disappointed')}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    gutReaction === 'disappointed'
                      ? 'bg-rose-500/20 border-rose-500 text-rose-300 shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-rose-500/50'
                  }`}
                >
                  <ThumbsDown className="w-4 h-4 text-rose-400" />
                  <span>Disappointed</span>
                </button>
              </div>

              {gutReaction === 'relieved' && (
                <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-lg text-xs text-emerald-300 text-left space-y-1">
                  <p className="font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-400" />
                    Intuition Confirmed!
                  </p>
                  <p className="text-[11px] text-emerald-200/80">
                    Your relief proves your subconscious mind leans toward <strong className="text-white">{selectedResult.title}</strong>.
                  </p>
                </div>
              )}

              {gutReaction === 'disappointed' && (
                <div className="p-3 bg-amber-950/40 border border-amber-500/30 rounded-lg text-xs text-amber-300 text-left space-y-1">
                  <p className="font-bold flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-amber-400" />
                    Insight Unlocked!
                  </p>
                  <p className="text-[11px] text-amber-200/80">
                    Your disappointment reveals that your true preference is actually <strong className="text-white">one of the OTHER options</strong>! The coin served its purpose by uncovering your hidden hesitation.
                  </p>
                </div>
              )}

              <button
                onClick={handleFlipCoin}
                className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white pt-2 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Try flipping again</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
