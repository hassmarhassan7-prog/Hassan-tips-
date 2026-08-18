import React, { useState } from 'react';
import { 
  Lock, 
  Unlock, 
  Copy, 
  Check, 
  Gift, 
  Sparkles, 
  TrendingUp, 
  Clock, 
  Calendar, 
  ShieldCheck, 
  ExternalLink,
  Flame,
  ArrowRight
} from 'lucide-react';
import { TipPackage } from '../types';

interface MyUnlockedTipsViewProps {
  unlockedTips: TipPackage[];
  onBrowseTips: () => void;
  currencySymbol: string;
}

export const MyUnlockedTipsView: React.FC<MyUnlockedTipsViewProps> = ({
  unlockedTips,
  onBrowseTips,
  currencySymbol,
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  if (unlockedTips.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16 px-4">
        <div className="w-16 h-16 bg-slate-800 text-slate-400 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-slate-700 shadow-xl">
          <Lock className="w-8 h-8 text-amber-400" />
        </div>
        <h2 className="text-2xl font-black text-white">No Unlocked Slips Yet</h2>
        <p className="text-slate-400 text-sm mt-2 max-w-md mx-auto">
          You haven't unlocked any football tips yet. Explore Hassan’s Standard, VIP, or our popular{' '}
          <strong className="text-pink-400">Epic 2-for-1 Bundle</strong> to start winning today!
        </p>
        <button
          onClick={onBrowseTips}
          className="mt-6 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-3 rounded-2xl shadow-lg shadow-emerald-500/20 text-sm inline-flex items-center gap-2"
        >
          <Flame className="w-4 h-4" />
          <span>Browse Available Tips</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Summary */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs border border-emerald-500/30">
              Active Slips Vault
            </span>
            <span className="text-xs text-slate-400">Personal Unlocks</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">
            My Unlocked Predictions ({unlockedTips.length})
          </h2>
        </div>

        <button
          onClick={onBrowseTips}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-4 py-2.5 rounded-xl border border-slate-700 flex items-center gap-1.5"
        >
          <span>Unlock More Tips</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* List of Unlocked Tips */}
      <div className="space-y-6">
        {unlockedTips.map((tip) => {
          const isEpic = tip.tier === 'epic';
          return (
            <div
              key={tip.id}
              className={`rounded-3xl border overflow-hidden transition-all shadow-xl ${
                isEpic
                  ? 'bg-slate-900/95 border-pink-500/40 shadow-pink-500/5'
                  : tip.tier === 'vip'
                  ? 'bg-slate-900/95 border-amber-500/40 shadow-amber-500/5'
                  : 'bg-slate-900/95 border-emerald-500/40'
              }`}
            >
              {/* Slip Card Top Bar */}
              <div
                className={`px-5 py-3 flex items-center justify-between text-xs font-bold ${
                  isEpic
                    ? 'bg-gradient-to-r from-purple-900/80 to-pink-900/80 text-pink-200 border-b border-pink-500/30'
                    : tip.tier === 'vip'
                    ? 'bg-amber-950/70 text-amber-300 border-b border-amber-500/30'
                    : 'bg-slate-800 text-emerald-300 border-b border-slate-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Unlock className="w-4 h-4 text-emerald-400" />
                  <span className="uppercase tracking-wider">
                    {isEpic ? 'EPIC 2-IN-1 UNLOCKED PASS' : `${tip.tier.toUpperCase()} UNLOCKED`}
                  </span>
                  {isEpic && (
                    <span className="bg-pink-500 text-slate-950 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                      2 Matches Included
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <span>Total Odds: <strong className="text-white text-sm">{tip.totalOdds.toFixed(2)}x</strong></span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px]">
                    Status: UPCOMING
                  </span>
                </div>
              </div>

              {/* Slip Content */}
              <div className="p-6">
                <h3 className="text-lg font-black text-white mb-2">{tip.title}</h3>
                <p className="text-xs text-slate-400 mb-4">{tip.description}</p>

                {/* Match Cards */}
                <div className={`grid grid-cols-1 ${isEpic ? 'md:grid-cols-2' : ''} gap-4 mb-5`}>
                  {tip.matches.map((m, idx) => (
                    <div
                      key={m.id || idx}
                      className="bg-slate-800/90 rounded-2xl p-4 border border-slate-700/80"
                    >
                      <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-700/60 mb-3">
                        <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                          <span>{m.leagueFlag}</span> {m.league}
                        </span>
                        <span className="text-[11px] text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {m.kickoffTime}
                        </span>
                      </div>

                      <div className="text-base font-black text-white text-center py-1">
                        {m.homeTeam} <span className="text-slate-500 font-light text-sm px-1">vs</span> {m.awayTeam}
                      </div>

                      {/* Official Prediction Highlight */}
                      <div className="mt-3 bg-emerald-500/15 border border-emerald-500/40 rounded-xl p-3 text-center">
                        <span className="text-[10px] text-emerald-400 font-extrabold uppercase tracking-wider block">
                          Official Verified Selection
                        </span>
                        <span className="text-base font-black text-white block mt-0.5">
                          {m.prediction}
                        </span>
                        <div className="flex items-center justify-center gap-3 text-xs font-bold text-slate-300 mt-2">
                          <span>Market: <strong className="text-slate-200">{m.market}</strong></span>
                          <span>•</span>
                          <span>Odds: <strong className="text-amber-400">{m.odds.toFixed(2)}</strong></span>
                          <span>•</span>
                          <span>Hit: <strong className="text-emerald-400">{m.confidencePercent}%</strong></span>
                        </div>
                      </div>

                      {/* Tactical Breakdown */}
                      <div className="mt-3 text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-700/50">
                        <strong className="text-emerald-400">Tactical Insight:</strong> {m.analysis}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Copyable Booking Codes */}
                {tip.bookingCodes && (
                  <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700">
                    <div className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      Copy Slip Booking Code for Instant Load:
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {tip.bookingCodes.sportybet && (
                        <button
                          onClick={() => handleCopy(tip.bookingCodes!.sportybet!, `${tip.id}-sporty`)}
                          className="bg-slate-900 hover:bg-slate-950 border border-slate-700 p-2.5 rounded-xl text-left flex items-center justify-between text-xs"
                        >
                          <div>
                            <span className="text-[10px] text-slate-400 block font-semibold">SportyBet</span>
                            <span className="font-mono font-bold text-white text-xs">{tip.bookingCodes.sportybet}</span>
                          </div>
                          {copiedCode === `${tip.id}-sporty` ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4 text-slate-400" />
                          )}
                        </button>
                      )}

                      {tip.bookingCodes.bet365 && (
                        <button
                          onClick={() => handleCopy(tip.bookingCodes!.bet365!, `${tip.id}-bet365`)}
                          className="bg-slate-900 hover:bg-slate-950 border border-slate-700 p-2.5 rounded-xl text-left flex items-center justify-between text-xs"
                        >
                          <div>
                            <span className="text-[10px] text-slate-400 block font-semibold">Bet365</span>
                            <span className="font-mono font-bold text-white text-xs">{tip.bookingCodes.bet365}</span>
                          </div>
                          {copiedCode === `${tip.id}-bet365` ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4 text-slate-400" />
                          )}
                        </button>
                      )}

                      {tip.bookingCodes.oneXBet && (
                        <button
                          onClick={() => handleCopy(tip.bookingCodes!.oneXBet!, `${tip.id}-1xbet`)}
                          className="bg-slate-900 hover:bg-slate-950 border border-slate-700 p-2.5 rounded-xl text-left flex items-center justify-between text-xs"
                        >
                          <div>
                            <span className="text-[10px] text-slate-400 block font-semibold">1xBet</span>
                            <span className="font-mono font-bold text-white text-xs">{tip.bookingCodes.oneXBet}</span>
                          </div>
                          {copiedCode === `${tip.id}-1xbet` ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4 text-slate-400" />
                          )}
                        </button>
                      )}

                      {tip.bookingCodes.betway && (
                        <button
                          onClick={() => handleCopy(tip.bookingCodes!.betway!, `${tip.id}-betway`)}
                          className="bg-slate-900 hover:bg-slate-950 border border-slate-700 p-2.5 rounded-xl text-left flex items-center justify-between text-xs"
                        >
                          <div>
                            <span className="text-[10px] text-slate-400 block font-semibold">Betway</span>
                            <span className="font-mono font-bold text-white text-xs">{tip.bookingCodes.betway}</span>
                          </div>
                          {copiedCode === `${tip.id}-betway` ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4 text-slate-400" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
