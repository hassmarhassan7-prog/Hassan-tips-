import React from 'react';
import { ShieldCheck, TrendingUp, CheckCircle, XCircle, Award, Star, Flame, Trophy } from 'lucide-react';
import { TRACK_RECORD_HISTORY, REVIEWS } from '../data/mockTips';

export const StatsTrackRecord: React.FC = () => {
  const wonCount = TRACK_RECORD_HISTORY.filter((item) => item.result === 'won').length;
  const totalCount = TRACK_RECORD_HISTORY.length;
  const winRate = ((wonCount / totalCount) * 100).toFixed(1);
  const totalUnitsProfit = TRACK_RECORD_HISTORY.reduce((acc, curr) => acc + curr.pnlUnits, 0).toFixed(2);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header Stat Cards */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-black text-xs uppercase border border-emerald-500/30">
          100% Transparent Record
        </span>
        <h2 className="text-3xl font-extrabold text-white mt-2">
          Hassan’s Verified Betting Record
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Every single tip released across Standard, VIP, and Epic tiers is logged and tracked in public ledger.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 text-center">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2">
            <Trophy className="w-5 h-5" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">{winRate}%</div>
          <div className="text-xs text-slate-400 font-semibold mt-1">Overall Strike Rate</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 text-center">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-2">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-400">+{totalUnitsProfit}u</div>
          <div className="text-xs text-slate-400 font-semibold mt-1">Total Net Profit Units</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 text-center">
          <div className="w-10 h-10 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center mx-auto mb-2">
            <Flame className="w-5 h-5" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">4.85x</div>
          <div className="text-xs text-slate-400 font-semibold mt-1">Avg Epic Combo Odds</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 text-center">
          <div className="w-10 h-10 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center mx-auto mb-2">
            <Award className="w-5 h-5" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">1,840+</div>
          <div className="text-xs text-slate-400 font-semibold mt-1">Winning Slips Delivered</div>
        </div>
      </div>

      {/* Track Record Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
          <h3 className="font-extrabold text-white text-base flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            Recent Past Slips Settlement Log
          </h3>
          <span className="text-xs text-slate-400 font-medium">Updated 30 mins ago</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-800/80 text-slate-400 uppercase font-black text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Tier</th>
                <th className="py-3 px-4">Match / Selections</th>
                <th className="py-3 px-4">Odds</th>
                <th className="py-3 px-4">Result</th>
                <th className="py-3 px-4 text-right">Net Profit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {TRACK_RECORD_HISTORY.map((item) => {
                const isWon = item.result === 'won';
                return (
                  <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 text-slate-400 font-medium">{item.date}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                          item.tier === 'epic'
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : item.tier === 'vip'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        }`}
                      >
                        {item.tier === 'epic' ? 'Epic 2-for-1' : item.tier}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-bold text-white max-w-xs">{item.matchesSummary}</td>
                    <td className="py-3 px-4 font-black text-amber-400">{item.odds.toFixed(2)}x</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          isWon
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        }`}
                      >
                        {isWon ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        {item.result}
                      </span>
                    </td>
                    <td className={`py-3 px-4 text-right font-black ${isWon ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {isWon ? `+$${item.profitAmount}` : `-$${Math.abs(item.profitAmount)}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Real Verified Reviews */}
      <div>
        <div className="text-center mb-6">
          <h3 className="text-xl font-black text-white">What Hassan Tips Members Are Saying</h3>
          <p className="text-xs text-slate-400 mt-0.5">Real feedback from daily tip purchasers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {REVIEWS.map((rev) => (
            <div key={rev.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-9 h-9 rounded-full object-cover border border-slate-700"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white">{rev.name}</h4>
                    <span className="text-[10px] text-slate-400">{rev.location}</span>
                  </div>
                </div>
                <div className="flex text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400" />
                  ))}
                </div>
              </div>

              <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-400">
                {rev.tier}
              </span>

              <p className="text-xs text-slate-300 leading-relaxed italic">
                "{rev.comment}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
