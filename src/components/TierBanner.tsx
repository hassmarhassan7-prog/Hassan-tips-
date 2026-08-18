import React from 'react';
import { Zap, Crown, Flame, CheckCircle, Gift } from 'lucide-react';
import { TipTier } from '../types';

interface TierBannerProps {
  selectedTier: TipTier | 'all';
  setSelectedTier: (tier: TipTier | 'all') => void;
}

export const TierBanner: React.FC<TierBannerProps> = ({
  selectedTier,
  setSelectedTier,
}) => {
  return (
    <div className="w-full mb-8">
      {/* Tier Explanation Header */}
      <div className="text-center max-w-3xl mx-auto mb-6">
        <span className="text-xs font-black tracking-widest text-emerald-400 uppercase bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          Professional Football Tips by Hassan
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-2.5 tracking-tight">
          Select Your Tier & Start Winning
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mt-2">
          From high-confidence Standard singles to VIP Diamond Locks, and our flagship{' '}
          <strong className="text-amber-300 font-bold">Epic 2-for-1 Bundle</strong> where every single purchase unlocks two distinct tips!
        </p>
      </div>

      {/* 3 Tier Interactive Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
        {/* STANDARD TIER */}
        <div
          id="tier-card-standard"
          onClick={() => setSelectedTier('standard')}
          className={`relative rounded-2xl p-5 cursor-pointer transition-all duration-200 border ${
            selectedTier === 'standard'
              ? 'bg-slate-800/90 border-emerald-400 shadow-xl shadow-emerald-500/10 ring-2 ring-emerald-400/50 scale-[1.02]'
              : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-extrabold text-white text-base uppercase tracking-wide">Standard Tier</h2>
                <span className="text-[11px] text-slate-400">Daily Core Value</span>
              </div>
            </div>
            <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-blue-500/20 text-blue-300 border border-blue-500/30">
              1 Tip / Slip
            </span>
          </div>

          <p className="text-xs text-slate-300 mb-4 min-h-[32px]">
            Affordable, reliable everyday football predictions with steady 1.70 - 1.95 odds and high statistical hit rates.
          </p>

          <div className="space-y-1.5 text-[11px] text-slate-300 border-t border-slate-800/80 pt-3">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Full match prediction & outcome</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Tactical stats & head-to-head breakdown</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Direct SportyBet & Bet365 booking codes</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300">Price: <strong className="text-emerald-400 font-extrabold text-sm">KSh 50</strong></span>
            <button
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
                selectedTier === 'standard'
                  ? 'bg-blue-500 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {selectedTier === 'standard' ? 'Active Filter' : 'View Standard'}
            </button>
          </div>
        </div>

        {/* VIP TIER */}
        <div
          id="tier-card-vip"
          onClick={() => setSelectedTier('vip')}
          className={`relative rounded-2xl p-5 cursor-pointer transition-all duration-200 border ${
            selectedTier === 'vip'
              ? 'bg-slate-800/90 border-amber-400 shadow-xl shadow-amber-500/10 ring-2 ring-amber-400/50 scale-[1.02]'
              : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                <Crown className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-extrabold text-white text-base uppercase tracking-wide">VIP Diamond</h2>
                <span className="text-[11px] text-amber-400/80 font-medium">High Stakes Singles</span>
              </div>
            </div>
            <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Elite 92%+ Hit
            </span>
          </div>

          <p className="text-xs text-slate-300 mb-4 min-h-[32px]">
            Hassan’s premier individual high-confidence predictions with 2.20 - 3.00+ odds and 100% loss-replacement guarantee.
          </p>

          <div className="space-y-1.5 text-[11px] text-slate-300 border-t border-slate-800/80 pt-3">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Deep insider tactical scout report</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Higher odds yield (2.20x - 3.00x+)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Free replacement tip if slip loses</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300">Price: <strong className="text-amber-400 font-extrabold text-sm">KSh 250</strong></span>
            <button
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
                selectedTier === 'vip'
                  ? 'bg-amber-500 text-slate-950 font-extrabold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {selectedTier === 'vip' ? 'Active Filter' : 'View VIP'}
            </button>
          </div>
        </div>

        {/* EPIC TIER (BUY 1 GET 2 TIPS) */}
        <div
          id="tier-card-epic"
          onClick={() => setSelectedTier('epic')}
          className={`relative rounded-2xl p-5 cursor-pointer transition-all duration-200 border ${
            selectedTier === 'epic'
              ? 'bg-gradient-to-b from-purple-950/80 to-slate-900 border-purple-400 shadow-2xl shadow-purple-500/20 ring-2 ring-purple-400 scale-[1.03]'
              : 'bg-gradient-to-b from-purple-950/40 to-slate-900/80 border-purple-500/40 hover:border-purple-400/80'
          }`}
        >
          {/* Highlight Badge */}
          <div className="absolute -top-3 right-4 bg-gradient-to-r from-amber-400 to-pink-500 text-slate-950 font-black text-[10px] uppercase px-3 py-0.5 rounded-full shadow-lg flex items-center gap-1">
            <Gift className="w-3 h-3" /> Buy 1 Get 2 Tips!
          </div>

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center font-bold shadow-md">
                <Flame className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h2 className="font-extrabold text-white text-base uppercase tracking-wide">Epic Bundle</h2>
                </div>
                <span className="text-[11px] text-pink-300 font-bold">2-in-1 Combo Value</span>
              </div>
            </div>
            <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-purple-500/30 text-purple-200 border border-purple-400/40 animate-pulse">
              2 TIPS IN 1
            </span>
          </div>

          <p className="text-xs text-purple-100/90 mb-4 min-h-[32px] font-medium">
            🔥 <strong>Hassan’s flagship offer:</strong> Purchase one Epic pass and instantly receive <strong>TWO complete match predictions</strong> with combined 4.50+ odds!
          </p>

          <div className="space-y-1.5 text-[11px] text-purple-200 border-t border-purple-800/60 pt-3">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-pink-400 shrink-0" />
              <span className="font-semibold text-white">2 Distinct Matches included per purchase</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-pink-400 shrink-0" />
              <span>Play as 2 heavy singles OR high-yield combo slip</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-pink-400 shrink-0" />
              <span>Full double breakdown + Auto win-back warranty</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-purple-900/60 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-400 line-through mr-1.5">KSh 1,000</span>
              <span className="text-xs font-black text-amber-300">Only KSh 500 (2 Tips)</span>
            </div>
            <button
              className={`text-xs font-black px-3 py-1.5 rounded-lg transition-all shadow-md ${
                selectedTier === 'epic'
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-pink-500/30'
                  : 'bg-purple-900/60 text-purple-200 hover:bg-purple-800'
              }`}
            >
              {selectedTier === 'epic' ? 'Active Filter' : 'View Epic 2-for-1'}
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs Bar */}
      <div className="flex items-center justify-between mt-6 max-w-6xl mx-auto px-1 flex-wrap gap-3">
        <div className="flex items-center gap-2 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setSelectedTier('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedTier === 'all'
                ? 'bg-slate-700 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Drops
          </button>
          <button
            onClick={() => setSelectedTier('epic')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
              selectedTier === 'epic'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                : 'text-purple-300 hover:text-white'
            }`}
          >
            <Gift className="w-3.5 h-3.5" /> Epic (Buy 1 Get 2)
          </button>
          <button
            onClick={() => setSelectedTier('vip')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedTier === 'vip'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30 font-extrabold'
                : 'text-amber-400 hover:text-amber-300'
            }`}
          >
            VIP Diamond
          </button>
          <button
            onClick={() => setSelectedTier('standard')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedTier === 'standard'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'text-blue-300 hover:text-white'
            }`}
          >
            Standard
          </button>
        </div>

        <div className="text-xs text-slate-400 flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-semibold text-slate-300">Live Analyst Scouting Active</span>
        </div>
      </div>
    </div>
  );
};
