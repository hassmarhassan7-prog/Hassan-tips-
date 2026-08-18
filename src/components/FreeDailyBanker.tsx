import React, { useState } from 'react';
import { Sparkles, Trophy, Check, Copy, TrendingUp, Clock, ShieldCheck, Flame, Activity } from 'lucide-react';
import { TipPackage } from '../types';
import { WinProbabilityBar, TeamFormBadge } from './TipCard';

interface FreeDailyBankerProps {
  tip: TipPackage;
  currencySymbol: string;
}

export const FreeDailyBanker: React.FC<FreeDailyBankerProps> = ({ tip, currencySymbol }) => {
  const [revealed, setRevealed] = useState(true);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string, platform: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(platform);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const match = tip.matches[0];

  return (
    <div className="max-w-4xl mx-auto mb-10">
      <div className="relative rounded-3xl overflow-hidden border border-emerald-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 p-6 sm:p-8 shadow-2xl shadow-emerald-500/10">
        {/* Glowing badge */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-emerald-500 text-slate-950 font-black text-xs uppercase flex items-center gap-1.5 shadow-md shadow-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              100% Free Daily Gift
            </span>
            <span className="text-xs text-slate-400 font-medium">
              Experience Hassan’s Scouting Model Risk-Free
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Banker Odds: {tip.totalOdds.toFixed(2)}x</span>
          </div>
        </div>

        {/* Match Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7">
            <div className="flex items-center gap-2 text-xs text-slate-300 mb-1">
              <span>{match.leagueFlag}</span>
              <span className="font-semibold">{match.league}</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3" /> {match.kickoffTime}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
              {match.homeTeam} <span className="text-slate-500 text-base font-normal">vs</span> {match.awayTeam}
            </h2>

            {/* Team Recent Form */}
            <div className="my-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <TeamFormBadge teamName={match.homeTeam} form={match.homeForm} isHome={true} />
                <TeamFormBadge teamName={match.awayTeam} form={match.awayForm} isHome={false} />
              </div>
            </div>

            <div className="mt-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-3.5">
              <div className="text-[11px] font-black uppercase text-emerald-400 tracking-wider">
                Hassan’s Free Banker Selection:
              </div>
              <div className="text-base sm:text-lg font-black text-white mt-0.5">
                {match.prediction}
              </div>
              <div className="flex items-center gap-4 text-xs font-bold text-slate-300 mt-2">
                <span>Odds: <strong className="text-amber-400">{match.odds.toFixed(2)}</strong></span>
                <span>Confidence: <strong className="text-emerald-400">{match.confidencePercent}%</strong></span>
              </div>
            </div>

            {/* Visual AI Win Probability Percentage Bar */}
            <WinProbabilityBar match={match} />

            <p className="text-xs text-slate-300 mt-3 leading-relaxed bg-slate-800/60 p-3 rounded-xl border border-slate-700/50">
              <strong className="text-emerald-400">Tactical Insight:</strong> {match.analysis}
            </p>
          </div>

          <div className="md:col-span-5 bg-slate-800/80 rounded-2xl p-5 border border-slate-700/80 space-y-4">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Direct Bookmaker Booking Codes:
            </h3>

            {tip.bookingCodes && (
              <div className="space-y-2">
                {tip.bookingCodes.sportybet && (
                  <div className="flex items-center justify-between bg-slate-900 p-2.5 rounded-xl border border-slate-700">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-semibold">SportyBet Code</span>
                      <span className="font-mono font-black text-white text-xs">{tip.bookingCodes.sportybet}</span>
                    </div>
                    <button
                      onClick={() => handleCopy(tip.bookingCodes!.sportybet!, 'sportybet')}
                      className="bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
                    >
                      {copiedCode === 'sportybet' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCode === 'sportybet' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                )}

                {tip.bookingCodes.bet365 && (
                  <div className="flex items-center justify-between bg-slate-900 p-2.5 rounded-xl border border-slate-700">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-semibold">Bet365 Code</span>
                      <span className="font-mono font-black text-white text-xs">{tip.bookingCodes.bet365}</span>
                    </div>
                    <button
                      onClick={() => handleCopy(tip.bookingCodes!.bet365!, 'bet365')}
                      className="bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
                    >
                      {copiedCode === 'bet365' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCode === 'bet365' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 text-center">
              <span className="text-xs text-slate-300 block">Want 4.50+ Mega Odds with 2-in-1 combo value?</span>
              <span className="text-xs font-black text-emerald-400 mt-1 block">
                Check out the Epic & VIP Tier Drops below!
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
