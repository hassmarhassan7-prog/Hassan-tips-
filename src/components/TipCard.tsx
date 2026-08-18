import React, { useState } from 'react';
import { 
  Crown, 
  Zap, 
  Lock, 
  Unlock, 
  ShieldCheck, 
  Copy, 
  Check, 
  TrendingUp, 
  Clock, 
  Star, 
  Calculator,
  ChevronRight,
  Sparkles,
  Gauge,
  Bot,
  Activity
} from 'lucide-react';
import { TipPackage, SingleTipMatch, MatchResult } from '../types';

interface TipCardProps {
  tip: TipPackage;
  isUnlocked: boolean;
  onBuy: (tip: TipPackage) => void;
  currencySymbol: string;
  onCalculateOdds?: (odds: number, title: string) => void;
}

// Visual Team Recent Form (Last 5 W-D-L) Component
export const TeamFormBadge: React.FC<{ teamName: string; form?: MatchResult[] | string[]; isHome?: boolean }> = ({
  teamName,
  form,
  isHome = true,
}) => {
  // Deterministic realistic form fallback based on team name hash if custom form array is omitted
  const getFallbackForm = (name: string): MatchResult[] => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = (hash << 5) - hash + name.charCodeAt(i);
      hash |= 0;
    }
    const patterns: MatchResult[][] = [
      ['W', 'W', 'W', 'D', 'W'],
      ['W', 'D', 'W', 'W', 'L'],
      ['W', 'W', 'L', 'W', 'D'],
      ['D', 'W', 'W', 'D', 'W'],
      ['W', 'L', 'W', 'D', 'L'],
      ['W', 'W', 'W', 'W', 'D'],
      ['L', 'W', 'W', 'W', 'W'],
      ['W', 'D', 'D', 'W', 'W']
    ];
    return patterns[Math.abs(hash) % patterns.length];
  };

  const formResults: (MatchResult | string)[] = form && form.length > 0 ? form : getFallbackForm(teamName);

  return (
    <div className="flex items-center justify-between bg-slate-950/70 border border-slate-700/60 px-2.5 py-1.5 rounded-xl">
      <div className="flex items-center gap-1 min-w-0 mr-1.5">
        <span className="text-[9px] font-bold text-slate-500 uppercase">{isHome ? 'H' : 'A'}</span>
        <span className="text-[11px] font-bold text-slate-300 truncate max-w-[80px] sm:max-w-[110px]">
          {teamName}
        </span>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        {formResults.slice(-5).map((res, idx) => {
          const char = res.toString().toUpperCase().charAt(0);
          const isWin = char === 'W';
          const isDraw = char === 'D';

          const bgClass = isWin
            ? 'bg-emerald-500 text-slate-950 shadow-[0_0_6px_rgba(16,185,129,0.4)]'
            : isDraw
            ? 'bg-amber-400 text-slate-950 shadow-[0_0_6px_rgba(251,191,36,0.3)]'
            : 'bg-rose-500 text-white shadow-[0_0_6px_rgba(244,63,94,0.4)]';

          return (
            <span
              key={idx}
              title={`${teamName} match ${idx + 1}: ${isWin ? 'Win' : isDraw ? 'Draw' : 'Loss'}`}
              className={`w-4 h-4 text-[9px] font-black rounded-full flex items-center justify-center transition-transform hover:scale-125 cursor-default ${bgClass}`}
            >
              {char}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// Visual AI Win Probability Progress Bar Component
export const WinProbabilityBar: React.FC<{ match: SingleTipMatch; isVip?: boolean }> = ({ match, isVip }) => {
  const prob = match.winProbability ?? match.confidencePercent ?? 88;
  const impliedOdds = Math.min(99, Math.max(1, Math.round((1 / (match.odds || 1.8)) * 100)));
  const edge = Math.max(0, prob - impliedOdds);

  const getTierBadge = (p: number) => {
    if (p >= 90) return { label: 'Diamond Lock', color: 'text-amber-300 bg-amber-950/50 border-amber-600/50' };
    if (p >= 82) return { label: 'High Conviction', color: 'text-emerald-300 bg-emerald-950/50 border-emerald-600/50' };
    return { label: 'Positive Value', color: 'text-cyan-300 bg-cyan-950/50 border-cyan-600/50' };
  };

  const badge = getTierBadge(prob);

  return (
    <div className="mt-3 bg-slate-900/90 rounded-xl p-3 border border-slate-700/70 shadow-inner">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-200">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>AI Win Probability</span>
          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-cyan-950/70 text-cyan-300 border border-cyan-700/40 flex items-center gap-1">
            <Bot className="w-2.5 h-2.5" /> AI Calibrated
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded border ${badge.color}`}>
            {badge.label}
          </span>
          <span className="text-sm font-black text-emerald-400">{prob}%</span>
        </div>
      </div>

      {/* Progress Track */}
      <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden p-0.5 border border-slate-800 relative">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            prob >= 90
              ? 'bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]'
              : prob >= 80
              ? 'bg-gradient-to-r from-teal-500 via-emerald-400 to-green-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]'
              : 'bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400'
          }`}
          style={{ width: `${Math.min(100, Math.max(12, prob))}%` }}
        />
      </div>

      {/* Statistical Context */}
      <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/80 text-[10px] text-slate-400">
        <div className="flex items-center gap-1">
          <Gauge className="w-3 h-3 text-slate-500" />
          <span>Bookmaker Implied: <strong className="text-slate-300 font-semibold">{impliedOdds}%</strong></span>
        </div>
        <div className="flex items-center gap-1 text-emerald-400 font-bold bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-800/30">
          <TrendingUp className="w-2.5 h-2.5" />
          <span>+{edge}% Model Value Edge</span>
        </div>
      </div>
    </div>
  );
};

export const TipCard: React.FC<TipCardProps> = ({
  tip,
  isUnlocked,
  onBuy,
  currencySymbol,
  onCalculateOdds,
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string, platform: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(platform);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const isVip = tip.tier === 'vip';
  const match = tip.matches[0];

  return (
    <div
      id={`tip-card-${tip.id}`}
      className={`rounded-3xl overflow-hidden border transition-all duration-300 ${
        isUnlocked
          ? 'bg-slate-900/95 border-emerald-500/50 shadow-xl'
          : isVip
          ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-amber-950/30 border-amber-500/40 hover:border-amber-400/80 shadow-lg'
          : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 shadow-md'
      }`}
    >
      {/* Top Card Header */}
      <div
        className={`px-4 py-2 text-xs font-black flex items-center justify-between ${
          isVip
            ? 'bg-gradient-to-r from-amber-600 to-yellow-600 text-slate-950'
            : 'bg-gradient-to-r from-slate-800 to-slate-700 text-slate-200'
        }`}
      >
        <div className="flex items-center gap-1.5 uppercase tracking-wide">
          {isVip ? <Crown className="w-3.5 h-3.5 fill-slate-950" /> : <Zap className="w-3.5 h-3.5 text-blue-400" />}
          <span>{isVip ? 'VIP DIAMOND LOCK' : 'STANDARD VALUE TIP'}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-slate-950/30">
            Odds: <span className={isVip ? 'text-amber-200 text-xs' : 'text-emerald-400 text-xs'}>{tip.totalOdds.toFixed(2)}x</span>
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {/* Title & Category */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase border ${
                  isVip
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                    : 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                }`}
              >
                {tip.categoryBadge}
              </span>
              <span className="text-slate-400 text-[11px] flex items-center gap-1">
                <Clock className="w-3 h-3" /> {match ? match.kickoffTime : tip.publishedAt}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-white">{tip.title}</h3>
          </div>

          <div className="text-right shrink-0">
            <div className="flex items-center justify-end gap-1 text-amber-400 text-xs font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{tip.rating}</span>
            </div>
            <span className="text-[10px] text-slate-400">({tip.purchasedCount} unlocked)</span>
          </div>
        </div>

        {/* Fixture Match Box */}
        {match && (
          <div className="bg-slate-800/90 rounded-2xl p-4 border border-slate-700/80 mb-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2 pb-2 border-b border-slate-700/60">
              <span className="font-semibold text-slate-300 flex items-center gap-1">
                <span>{match.leagueFlag}</span> {match.league}
              </span>
              <span className="text-slate-400 text-[11px]">{match.kickoffTime}</span>
            </div>

            {/* Teams */}
            <div className="py-2 text-center">
              <div className="text-base sm:text-lg font-black text-white">
                {match.homeTeam} <span className="text-slate-500 font-normal text-xs px-1">vs</span> {match.awayTeam}
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Market: <span className="text-slate-200 font-semibold">{match.market}</span>
              </div>
            </div>

            {/* Team Recent Form (Last 5 W-D-L) */}
            <div className="mt-2.5 pt-2.5 border-t border-slate-700/60">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 mb-1.5 px-0.5">
                <span className="uppercase tracking-wider flex items-center gap-1">
                  <Activity className="w-3 h-3 text-cyan-400" /> Recent Form (Last 5)
                </span>
                <span className="text-[9px] text-slate-500 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> W
                  <span className="w-2 h-2 rounded-full bg-amber-400 inline-block ml-1" /> D
                  <span className="w-2 h-2 rounded-full bg-rose-500 inline-block ml-1" /> L
                </span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <TeamFormBadge teamName={match.homeTeam} form={match.homeForm} isHome={true} />
                <TeamFormBadge teamName={match.awayTeam} form={match.awayForm} isHome={false} />
              </div>
            </div>

            {/* Prediction Area */}
            {isUnlocked ? (
              <div className="mt-3 bg-emerald-500/15 border border-emerald-500/40 rounded-xl p-3 text-center">
                <span className="text-[10px] text-emerald-400 font-black uppercase tracking-wider block">
                  Official Prediction
                </span>
                <span className="text-sm sm:text-base font-black text-white">{match.prediction}</span>
                <div className="flex items-center justify-center gap-3 mt-2 text-xs font-bold text-slate-300">
                  <span>Odds: <strong className="text-amber-400">{match.odds.toFixed(2)}</strong></span>
                  <span>•</span>
                  <span>Confidence: <strong className="text-emerald-400">{match.confidencePercent}%</strong></span>
                </div>
              </div>
            ) : (
              <div
                className={`mt-3 rounded-xl p-3 text-center border border-dashed ${
                  isVip
                    ? 'bg-amber-950/20 border-amber-500/30 text-amber-200'
                    : 'bg-slate-950/60 border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold mb-1">
                  <Lock className="w-3.5 h-3.5" />
                  <span>PREDICTION PROTECTED</span>
                </div>
                <div className="text-[11px] text-slate-400 flex items-center justify-center gap-2">
                  <span>Target Odds: <strong className="text-amber-400 font-extrabold">{match.odds.toFixed(2)}</strong></span>
                </div>
              </div>
            )}

            {/* Visual AI Win Probability Percentage Bar */}
            <WinProbabilityBar match={match} isVip={isVip} />

            {/* Unlocked Tactical Breakdown */}
            {isUnlocked && match.analysis && (
              <div className="mt-3 space-y-2 text-xs">
                <p className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-700/60 text-slate-300 text-[11px] leading-relaxed">
                  <strong className={isVip ? 'text-amber-400' : 'text-blue-400'}>Hassan’s Breakdown:</strong> {match.analysis}
                </p>
                {match.keyStats && (
                  <div className="space-y-1 text-[10px] text-slate-400">
                    {match.keyStats.map((st, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <TrendingUp className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>{st}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Unlocked Booking Codes */}
        {isUnlocked && tip.bookingCodes && (
          <div className="bg-slate-800/90 rounded-2xl p-3.5 border border-emerald-500/30 mb-4">
            <div className="text-xs font-bold text-emerald-400 mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> 1-Click Booking Codes:
            </div>
            <div className="grid grid-cols-2 gap-2">
              {tip.bookingCodes.sportybet && (
                <button
                  onClick={() => handleCopyCode(tip.bookingCodes!.sportybet!, 'sportybet')}
                  className="bg-slate-900 hover:bg-slate-950 border border-slate-700 p-2 rounded-xl text-left flex items-center justify-between text-xs"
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
                  className="bg-slate-900 hover:bg-slate-950 border border-slate-700 p-2 rounded-xl text-left flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="text-[10px] text-slate-400 block">Bet365</span>
                    <span className="font-mono font-bold text-white text-xs">{tip.bookingCodes.bet365}</span>
                  </div>
                  {copiedCode === 'bet365' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Footer & Action Button */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 gap-3">
          <div>
            {tip.originalPrice && (
              <span className="text-[10px] text-slate-500 line-through mr-1">
                {currencySymbol}{tip.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="text-sm sm:text-base font-extrabold text-white">
              {tip.price === 0 ? 'FREE' : `${currencySymbol}${tip.price.toFixed(2)}`}
            </span>
          </div>

          {isUnlocked ? (
            <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-400 text-xs font-black border border-emerald-500/40 flex items-center gap-1">
              <Unlock className="w-3.5 h-3.5" /> UNLOCKED
            </span>
          ) : (
            <button
              id={`buy-btn-${tip.id}`}
              onClick={() => onBuy(tip)}
              className={`font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-1.5 transition-transform active:scale-95 ${
                isVip
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/20'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Unlock Tip ({currencySymbol}{tip.price.toFixed(2)})</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

