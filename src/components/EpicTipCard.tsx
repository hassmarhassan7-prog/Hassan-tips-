import React, { useState } from 'react';
import { 
  Flame, 
  Gift, 
  Lock, 
  Unlock, 
  ShieldCheck, 
  Copy, 
  Check, 
  TrendingUp, 
  Clock, 
  Star, 
  Calculator,
  ChevronDown,
  ChevronUp,
  Activity
} from 'lucide-react';
import { TipPackage } from '../types';
import { WinProbabilityBar, TeamFormBadge } from './TipCard';

interface EpicTipCardProps {
  tip: TipPackage;
  isUnlocked: boolean;
  onBuy: (tip: TipPackage) => void;
  currencySymbol: string;
  onCalculateOdds?: (odds: number, title: string) => void;
}

export const EpicTipCard: React.FC<EpicTipCardProps> = ({
  tip,
  isUnlocked,
  onBuy,
  currencySymbol,
  onCalculateOdds,
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [expandedAnalysis, setExpandedAnalysis] = useState<boolean>(true);

  const handleCopyCode = (code: string, platform: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(platform);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const match1 = tip.matches[0];
  const match2 = tip.matches[1] || tip.matches[0];

  return (
    <div 
      id={`tip-card-${tip.id}`}
      className={`relative rounded-3xl overflow-hidden border transition-all duration-300 ${
        isUnlocked
          ? 'bg-slate-900/95 border-emerald-500/50 shadow-2xl shadow-emerald-500/10'
          : 'bg-gradient-to-b from-slate-900 via-slate-900/95 to-purple-950/40 border-purple-500/40 hover:border-purple-400 shadow-xl'
      }`}
    >
      {/* Top Banner Ribbon */}
      <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-amber-500 text-white px-4 py-2 flex items-center justify-between flex-wrap gap-2 text-xs font-black tracking-wide">
        <div className="flex items-center gap-1.5 uppercase">
          <Gift className="w-4 h-4 text-amber-300 animate-bounce" />
          <span>EPIC DEAL: BUY 1 GET 2 TIPS (2 MATCHES INCLUDED)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-slate-950/40 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-white/20">
            Combined Odds: <span className="text-amber-300 font-extrabold text-sm">{tip.totalOdds.toFixed(2)}x</span>
          </span>
          {tip.featured && (
            <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded text-[10px] uppercase font-black">
              Top Pick
            </span>
          )}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {/* Title & Stats Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-pink-400" />
                {tip.categoryBadge}
              </span>
              <span className="text-slate-400 text-xs flex items-center gap-1">
                <Clock className="w-3 h-3" /> {tip.publishedAt}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white">{tip.title}</h3>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">{tip.description}</p>
          </div>

          <div className="text-right shrink-0">
            <div className="flex items-center justify-end gap-1 text-amber-400 text-xs font-bold mb-1">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{tip.rating}</span>
              <span className="text-slate-400">({tip.purchasedCount} bought)</span>
            </div>
            {onCalculateOdds && (
              <button
                onClick={() => onCalculateOdds(tip.totalOdds, tip.title)}
                className="text-[11px] text-purple-300 hover:text-purple-200 underline flex items-center justify-end gap-1 ml-auto"
              >
                <Calculator className="w-3 h-3" /> Calc Payout
              </button>
            )}
          </div>
        </div>

        {/* 2-IN-1 MATCHES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          {/* MATCH 1 BOX */}
          <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/80 relative">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2 pb-2 border-b border-slate-700/50">
              <div className="flex items-center gap-1.5 font-semibold text-slate-300">
                <span>{match1.leagueFlag}</span>
                <span>{match1.league}</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold">
                TIP 1 of 2
              </span>
            </div>

            {/* Teams Header */}
            <div className="py-2 text-center">
              <div className="text-base sm:text-lg font-black text-white">
                {match1.homeTeam} <span className="text-slate-500 font-light text-sm px-1">vs</span> {match1.awayTeam}
              </div>
              <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-center gap-1">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>Kickoff: {match1.kickoffTime}</span>
              </div>
            </div>

            {/* Team Recent Form */}
            <div className="my-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                <TeamFormBadge teamName={match1.homeTeam} form={match1.homeForm} isHome={true} />
                <TeamFormBadge teamName={match1.awayTeam} form={match1.awayForm} isHome={false} />
              </div>
            </div>

            {/* Market & Prediction Area */}
            <div className="mt-3 bg-slate-900/90 rounded-xl p-3 border border-slate-700/60">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-slate-400 font-medium">Market:</span>
                <span className="text-slate-200 font-semibold">{match1.market}</span>
              </div>

              {isUnlocked ? (
                <div className="mt-2 bg-emerald-500/15 border border-emerald-500/40 rounded-lg p-2.5 text-center">
                  <span className="text-[11px] text-emerald-400 uppercase font-black block tracking-wider">
                    Official Prediction
                  </span>
                  <span className="text-sm font-black text-white">{match1.prediction}</span>
                  <div className="flex items-center justify-center gap-3 mt-2 text-xs font-bold text-slate-300">
                    <span>Odds: <strong className="text-amber-400">{match1.odds.toFixed(2)}</strong></span>
                    <span>•</span>
                    <span>Confidence: <strong className="text-emerald-400">{match1.confidencePercent}%</strong></span>
                  </div>
                </div>
              ) : (
                <div className="mt-2 bg-slate-950/60 border border-dashed border-purple-500/40 rounded-lg p-3 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-purple-300 text-xs font-bold mb-1">
                    <Lock className="w-3.5 h-3.5" />
                    <span>PREDICTION LOCKED</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Individual Odds: <strong className="text-amber-300 font-bold">{match1.odds.toFixed(2)}</strong> | Confidence: {match1.confidencePercent}%
                  </p>
                </div>
              )}

              {/* Visual AI Win Probability Percentage Bar */}
              <WinProbabilityBar match={match1} />
            </div>

            {/* If Unlocked, show Tactical Analysis & Key Stats */}
            {isUnlocked && match1.analysis && (
              <div className="mt-3 text-xs text-slate-300 space-y-2">
                <p className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-700/50 text-[11px] leading-relaxed">
                  <strong className="text-purple-300">Hassan’s Note:</strong> {match1.analysis}
                </p>
                {match1.keyStats && (
                  <ul className="space-y-1 text-[10px] text-slate-400">
                    {match1.keyStats.map((st, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <TrendingUp className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>{st}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* MATCH 2 BOX */}
          <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/80 relative">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2 pb-2 border-b border-slate-700/50">
              <div className="flex items-center gap-1.5 font-semibold text-slate-300">
                <span>{match2.leagueFlag}</span>
                <span>{match2.league}</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 text-[10px] font-bold">
                TIP 2 of 2 (FREE BUNDLE)
              </span>
            </div>

            {/* Teams Header */}
            <div className="py-2 text-center">
              <div className="text-base sm:text-lg font-black text-white">
                {match2.homeTeam} <span className="text-slate-500 font-light text-sm px-1">vs</span> {match2.awayTeam}
              </div>
              <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-center gap-1">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>Kickoff: {match2.kickoffTime}</span>
              </div>
            </div>

            {/* Team Recent Form */}
            <div className="my-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                <TeamFormBadge teamName={match2.homeTeam} form={match2.homeForm} isHome={true} />
                <TeamFormBadge teamName={match2.awayTeam} form={match2.awayForm} isHome={false} />
              </div>
            </div>

            {/* Market & Prediction Area */}
            <div className="mt-3 bg-slate-900/90 rounded-xl p-3 border border-slate-700/60">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-slate-400 font-medium">Market:</span>
                <span className="text-slate-200 font-semibold">{match2.market}</span>
              </div>

              {isUnlocked ? (
                <div className="mt-2 bg-emerald-500/15 border border-emerald-500/40 rounded-lg p-2.5 text-center">
                  <span className="text-[11px] text-emerald-400 uppercase font-black block tracking-wider">
                    Official Prediction
                  </span>
                  <span className="text-sm font-black text-white">{match2.prediction}</span>
                  <div className="flex items-center justify-center gap-3 mt-2 text-xs font-bold text-slate-300">
                    <span>Odds: <strong className="text-amber-400">{match2.odds.toFixed(2)}</strong></span>
                    <span>•</span>
                    <span>Confidence: <strong className="text-emerald-400">{match2.confidencePercent}%</strong></span>
                  </div>
                </div>
              ) : (
                <div className="mt-2 bg-slate-950/60 border border-dashed border-pink-500/40 rounded-lg p-3 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-pink-300 text-xs font-bold mb-1">
                    <Lock className="w-3.5 h-3.5" />
                    <span>PREDICTION LOCKED</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Individual Odds: <strong className="text-amber-300 font-bold">{match2.odds.toFixed(2)}</strong> | Confidence: {match2.confidencePercent}%
                  </p>
                </div>
              )}

              {/* Visual AI Win Probability Percentage Bar */}
              <WinProbabilityBar match={match2} />
            </div>

            {/* If Unlocked, show Tactical Analysis & Key Stats */}
            {isUnlocked && match2.analysis && (
              <div className="mt-3 text-xs text-slate-300 space-y-2">
                <p className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-700/50 text-[11px] leading-relaxed">
                  <strong className="text-pink-300">Hassan’s Note:</strong> {match2.analysis}
                </p>
                {match2.keyStats && (
                  <ul className="space-y-1 text-[10px] text-slate-400">
                    {match2.keyStats.map((st, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <TrendingUp className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>{st}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Unlocked Booking Codes Section */}
        {isUnlocked && tip.bookingCodes && (
          <div className="bg-slate-800/90 rounded-2xl p-4 border border-emerald-500/30 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> 1-Click Bookmaker Slip Codes:
              </span>
              <span className="text-[11px] text-slate-400">Loads both matches in 1 slip</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {tip.bookingCodes.sportybet && (
                <button
                  onClick={() => handleCopyCode(tip.bookingCodes!.sportybet!, 'sportybet')}
                  className="bg-slate-900 hover:bg-slate-950 border border-slate-700 p-2 rounded-xl text-left flex items-center justify-between text-xs transition-all"
                >
                  <div>
                    <span className="text-[10px] text-slate-400 block">SportyBet</span>
                    <span className="font-mono font-bold text-white text-xs">{tip.bookingCodes.sportybet}</span>
                  </div>
                  {copiedCode === 'sportybet' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                </button>
              )}

              {tip.bookingCodes.bet365 && (
                <button
                  onClick={() => handleCopyCode(tip.bookingCodes!.bet365!, 'bet365')}
                  className="bg-slate-900 hover:bg-slate-950 border border-slate-700 p-2 rounded-xl text-left flex items-center justify-between text-xs transition-all"
                >
                  <div>
                    <span className="text-[10px] text-slate-400 block">Bet365</span>
                    <span className="font-mono font-bold text-white text-xs">{tip.bookingCodes.bet365}</span>
                  </div>
                  {copiedCode === 'bet365' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                </button>
              )}

              {tip.bookingCodes.oneXBet && (
                <button
                  onClick={() => handleCopyCode(tip.bookingCodes!.oneXBet!, '1xbet')}
                  className="bg-slate-900 hover:bg-slate-950 border border-slate-700 p-2 rounded-xl text-left flex items-center justify-between text-xs transition-all"
                >
                  <div>
                    <span className="text-[10px] text-slate-400 block">1xBet</span>
                    <span className="font-mono font-bold text-white text-xs">{tip.bookingCodes.oneXBet}</span>
                  </div>
                  {copiedCode === '1xbet' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                </button>
              )}

              {tip.bookingCodes.betway && (
                <button
                  onClick={() => handleCopyCode(tip.bookingCodes!.betway!, 'betway')}
                  className="bg-slate-900 hover:bg-slate-950 border border-slate-700 p-2 rounded-xl text-left flex items-center justify-between text-xs transition-all"
                >
                  <div>
                    <span className="text-[10px] text-slate-400 block">Betway</span>
                    <span className="font-mono font-bold text-white text-xs">{tip.bookingCodes.betway}</span>
                  </div>
                  {copiedCode === 'betway' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Bottom CTA / Action Bar */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800 flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">
              {tip.guaranteeNote || 'Hassan VIP Money-Back Warranty Protected'}
            </span>
          </div>

          {isUnlocked ? (
            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-400 text-xs font-black border border-emerald-500/40 flex items-center gap-1.5">
                <Unlock className="w-4 h-4" /> UNLOCKED & ACTIVE
              </span>
            </div>
          ) : (
            <button
              id={`buy-epic-btn-${tip.id}`}
              onClick={() => onBuy(tip)}
              className="bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white font-black text-sm px-6 py-3 rounded-2xl shadow-xl shadow-purple-600/30 flex items-center gap-2 transition-transform transform active:scale-95"
            >
              <Gift className="w-4 h-4 text-amber-300" />
              <span>Unlock Both 2 Tips For {currencySymbol}{tip.price.toFixed(2)}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
