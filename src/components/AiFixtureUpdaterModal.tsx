import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  RefreshCw, 
  X, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Clock, 
  ArrowRight,
  Flame,
  Globe,
  Sliders,
  Layers,
  Cpu
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TipPackage } from '../types';

interface AiFixtureUpdaterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyNewPredictions: (newTips: TipPackage[]) => void;
  currentTipCount: number;
}

export const AiFixtureUpdaterModal: React.FC<AiFixtureUpdaterModalProps> = ({
  isOpen,
  onClose,
  onApplyNewPredictions,
  currentTipCount,
}) => {
  if (!isOpen) return null;

  const [isLoading, setIsLoading] = useState(false);
  const [selectedLeague, setSelectedLeague] = useState<string>('all');
  const [generatedTips, setGeneratedTips] = useState<TipPackage[] | null>(null);
  const [modelSource, setModelSource] = useState<string>('');
  const [summaryText, setSummaryText] = useState<string>('');
  const [autoSyncEnabled, setAutoSyncEnabled] = useState<boolean>(true);
  const [analysisStep, setAnalysisStep] = useState<string>('');

  const handleRunAiUpdate = async () => {
    setIsLoading(true);
    setAnalysisStep('Scanning upcoming global & Kenyan football fixtures...');

    const stepTimers = [
      setTimeout(() => setAnalysisStep('Extracting team form, injuries, and expected goals (xG)...'), 600),
      setTimeout(() => setAnalysisStep('Synthesizing high-probability betting markets & calculated odds...'), 1200),
      setTimeout(() => setAnalysisStep('Gemini 3.7 Flash finalizing match tactical breakdown...'), 1800),
    ];

    try {
      const response = await fetch('/api/ai/update-fixtures', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          league: selectedLeague,
          fixtureType: 'upcoming',
        }),
      });

      const data = await response.json();
      
      stepTimers.forEach(clearTimeout);
      setIsLoading(false);

      if (data.success && data.fixtures) {
        setGeneratedTips(data.fixtures);
        setModelSource(data.source || 'Gemini 3.7 Flash');
        setSummaryText(
          data.summary ||
            'Successfully synthesized incoming match forms and recalibrated tactical odds with high-conviction predictions.'
        );
      }
    } catch (err) {
      stepTimers.forEach(clearTimeout);
      setIsLoading(false);
      console.error('Error fetching AI predictions:', err);
    }
  };

  const handleApplyAll = () => {
    if (!generatedTips || generatedTips.length === 0) return;

    try {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'],
      });
    } catch (e) {
      console.log('Confetti err', e);
    }

    onApplyNewPredictions(generatedTips);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div 
        id="ai-fixture-updater-modal"
        className="relative w-full max-w-2xl bg-slate-900 border-2 border-emerald-500/60 rounded-3xl shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 px-5 py-4 flex items-center justify-between border-b border-emerald-500/30 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-indigo-600 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-emerald-500/20 border border-emerald-400/40">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 uppercase flex items-center gap-1">
                  <Cpu className="w-3 h-3 text-indigo-400" />
                  Gemini 3.7 Flash Engine
                </span>
                <span className="text-[10px] text-emerald-400 font-bold uppercase flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  Live Fixture Scanner
                </span>
              </div>
              <h3 className="font-extrabold text-white text-lg mt-0.5">
                AI Match Prediction Auto-Updater
              </h3>
            </div>
          </div>

          <button
            id="close-ai-updater-modal-btn"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Engine Description & Controls Card */}
          <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700 space-y-4">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Automated Multi-League Fixture Analysis
                </span>
                <p className="text-xs text-slate-400">
                  Scan upcoming matches across the Premier League, Champions League, La Liga, Serie A, and KPL to generate data-backed tactical picks.
                </p>
              </div>

              {/* League Selector */}
              <div className="flex items-center gap-2">
                <select
                  value={selectedLeague}
                  onChange={(e) => setSelectedLeague(e.target.value)}
                  className="bg-slate-900 text-slate-200 text-xs font-semibold py-2 px-3 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="all">🌍 All Top Leagues</option>
                  <option value="Premier League">🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League</option>
                  <option value="UEFA Champions League">🏆 Champions League</option>
                  <option value="La Liga">🇪🇸 La Liga</option>
                  <option value="Serie A">🇮🇹 Serie A</option>
                  <option value="Bundesliga">🇩🇪 Bundesliga</option>
                  <option value="Kenya Premier League">🇰🇪 Kenya Premier League</option>
                </select>
              </div>
            </div>

            {/* Run Button */}
            <button
              id="trigger-ai-update-btn"
              onClick={handleRunAiUpdate}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 hover:from-emerald-400 hover:to-indigo-500 text-slate-950 font-black py-3.5 px-6 rounded-2xl shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2.5 transition-all transform active:scale-98 cursor-pointer text-sm"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  <span>{analysisStep || 'Analyzing Incoming Fixtures with Gemini AI...'}</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 text-slate-950" />
                  <span>Scan & Auto-Update Incoming Fixture Predictions Now</span>
                </>
              )}
            </button>
          </div>

          {/* If Loading Animation State */}
          {isLoading && (
            <div className="bg-slate-950/80 rounded-2xl p-6 border border-emerald-500/40 text-center space-y-3 animate-pulse">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <Bot className="w-6 h-6 animate-bounce" />
              </div>
              <h4 className="font-extrabold text-white text-sm">
                AI Fixture Neural Engine Running
              </h4>
              <p className="text-xs text-emerald-300 font-mono">
                {analysisStep}
              </p>
              <div className="w-48 h-1.5 bg-slate-800 rounded-full mx-auto overflow-hidden">
                <div className="w-full h-full bg-emerald-500 animate-indeterminate"></div>
              </div>
            </div>
          )}

          {/* Generated Predictions Display */}
          {generatedTips && generatedTips.length > 0 && !isLoading && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-black text-emerald-400 uppercase tracking-wider block">
                    ⚡ {generatedTips.length} Incoming Fixture Packages Recalibrated
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Engine: <strong className="text-slate-200">{modelSource}</strong>
                  </span>
                </div>

                <button
                  onClick={handleApplyAll}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-4 py-2 rounded-xl transition-all shadow-md shadow-emerald-500/20 flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Publish All To Live Feed</span>
                </button>
              </div>

              {summaryText && (
                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed">
                  <span className="text-emerald-400 font-bold">AI Tactical Summary: </span>
                  {summaryText}
                </div>
              )}

              {/* List of Generated Packages */}
              <div className="space-y-3">
                {generatedTips.map((tip, idx) => (
                  <div
                    key={tip.id || idx}
                    className="bg-slate-950/70 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-4 transition-all space-y-3"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                            tip.tier === 'epic'
                              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                              : tip.tier === 'vip'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          }`}
                        >
                          {tip.categoryBadge || `${tip.tier.toUpperCase()} Lock`}
                        </span>
                        <h5 className="font-bold text-white text-sm">{tip.title}</h5>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400">Total Odds:</span>
                        <span className="text-amber-400 font-black text-sm">
                          {tip.totalOdds?.toFixed(2)}x
                        </span>
                      </div>
                    </div>

                    {/* Matches List in package */}
                    <div className="space-y-2">
                      {tip.matches.map((m) => (
                        <div
                          key={m.id}
                          className="bg-slate-900 p-3 rounded-xl border border-slate-800/80 text-xs space-y-1.5"
                        >
                          <div className="flex items-center justify-between font-bold text-white">
                            <span className="flex items-center gap-1.5">
                              <span>{m.leagueFlag}</span>
                              <span>{m.homeTeam} vs {m.awayTeam}</span>
                            </span>
                            <span className="text-emerald-400 font-mono">{m.odds?.toFixed(2)}x</span>
                          </div>

                          <div className="flex items-center justify-between text-[11px] text-slate-400">
                            <span className="text-emerald-300 font-semibold">
                              🎯 Pick: {m.prediction || m.market}
                            </span>
                            <span className="text-indigo-300 font-bold">
                              Confidence: {m.confidencePercent}%
                            </span>
                          </div>

                          <p className="text-[11px] text-slate-300 leading-relaxed italic bg-slate-950/60 p-2 rounded-lg">
                            "{m.analysis}"
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Background Auto-Sync Settings Info */}
          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <span className="font-bold text-white block">Auto-Sync Incoming Fixture Recalibration</span>
                <span className="text-[11px] text-slate-400">
                  Automatically detects starting XI line-ups and recalibrates predictions before kickoff
                </span>
              </div>
            </div>

            <button
              onClick={() => setAutoSyncEnabled(!autoSyncEnabled)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                autoSyncEnabled
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {autoSyncEnabled ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="bg-slate-950 px-5 py-4 border-t border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <span className="text-[11px] text-slate-500 hidden sm:inline">
            Powered by Google Gemini 3.7 Flash & Hassan Tips Tactical Analytics
          </span>

          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={onClose}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>

            {generatedTips && generatedTips.length > 0 && (
              <button
                onClick={handleApplyAll}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-5 py-2.5 rounded-xl transition-all shadow-md shadow-emerald-500/20 flex items-center gap-1.5 cursor-pointer"
              >
                <span>Apply {generatedTips.length} AI Fixtures</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
