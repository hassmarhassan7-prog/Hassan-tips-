import React, { useState } from 'react';
import { X, Plus, Sparkles, Gift, Crown, Zap, Check, AlertCircle } from 'lucide-react';
import { TipPackage, TipTier, SingleTipMatch } from '../types';

interface AdminTipModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTip: (newTip: TipPackage) => void;
}

export const AdminTipModal: React.FC<AdminTipModalProps> = ({
  isOpen,
  onClose,
  onAddTip,
}) => {
  if (!isOpen) return null;

  const [tier, setTier] = useState<TipTier>('epic');
  const [title, setTitle] = useState('Epic Weekend 2-for-1 Special');
  const [price, setPrice] = useState<number>(500);
  const [categoryBadge, setCategoryBadge] = useState('2-in-1 Combo');
  const [description, setDescription] = useState('Get two elite scouted matches for the price of one!');

  // Match 1
  const [m1Home, setM1Home] = useState('Liverpool');
  const [m1Away, setM1Away] = useState('Tottenham');
  const [m1League, setM1League] = useState('English Premier League');
  const [m1Flag, setM1Flag] = useState('🏴󠁧󠁢󠁥󠁮󠁧󠁿');
  const [m1Time, setM1Time] = useState('Today, 19:00 GMT');
  const [m1Odds, setM1Odds] = useState<number>(2.15);
  const [m1Market, setM1Market] = useState('Home Win & Over 2.5 Goals');
  const [m1Prediction, setM1Prediction] = useState('Liverpool to Win & Over 2.5 Goals');
  const [m1Confidence, setM1Confidence] = useState<number>(92);
  const [m1Analysis, setM1Analysis] = useState('Anfield atmosphere is electric. Liverpool create 2.4+ xG per home game while Spurs concede heavily on transitions.');

  // Match 2 (For Epic Tier)
  const [m2Home, setM2Home] = useState('AC Milan');
  const [m2Away, setM2Away] = useState('Roma');
  const [m2League, setM2League] = useState('Italian Serie A');
  const [m2Flag, setM2Flag] = useState('🇮🇹');
  const [m2Time, setM2Time] = useState('Today, 20:45 GMT');
  const [m2Odds, setM2Odds] = useState<number>(2.20);
  const [m2Market, setM2Market] = useState('Both Teams To Score (BTTS: Yes)');
  const [m2Prediction, setM2Prediction] = useState('BTTS: Yes & Over 8.5 Corners');
  const [m2Confidence, setM2Confidence] = useState<number>(90);
  const [m2Analysis, setM2Analysis] = useState('Both Milan and Roma have scored in 8 of their last 9 head-to-head fixtures with open end-to-end attacks.');

  const [sportyCode, setSportyCode] = useState('BC-NEW888');
  const [bet365Code, setBet365Code] = useState('B365-NEW');

  const calculatedTotalOdds = tier === 'epic' ? parseFloat((m1Odds * m2Odds).toFixed(2)) : m1Odds;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const matches: SingleTipMatch[] = [
      {
        id: `match-1-${Date.now()}`,
        homeTeam: m1Home,
        awayTeam: m1Away,
        league: m1League,
        leagueFlag: m1Flag,
        kickoffTime: m1Time,
        odds: m1Odds,
        market: m1Market,
        prediction: m1Prediction,
        confidencePercent: m1Confidence,
        analysis: m1Analysis,
        status: 'upcoming',
      },
    ];

    if (tier === 'epic') {
      matches.push({
        id: `match-2-${Date.now()}`,
        homeTeam: m2Home,
        awayTeam: m2Away,
        league: m2League,
        leagueFlag: m2Flag,
        kickoffTime: m2Time,
        odds: m2Odds,
        market: m2Market,
        prediction: m2Prediction,
        confidencePercent: m2Confidence,
        analysis: m2Analysis,
        status: 'upcoming',
      });
    }

    const newPackage: TipPackage = {
      id: `tip-${tier}-${Date.now()}`,
      title,
      tier,
      price,
      originalPrice: tier === 'epic' ? price * 2 : price * 1.5,
      totalOdds: calculatedTotalOdds,
      publishedAt: 'Just Now',
      status: 'upcoming',
      categoryBadge,
      description,
      matches,
      bookingCodes: {
        sportybet: sportyCode,
        bet365: bet365Code,
      },
      purchasedCount: 1,
      rating: 5.0,
      featured: tier === 'epic' || tier === 'vip',
    };

    onAddTip(newPackage);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">Hassan Studio: Post New Football Tip</h3>
              <p className="text-xs text-slate-400">Publish to Standard, VIP, or Epic 2-for-1 Feed</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Tier Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">Select Tier & Structure:</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  setTier('standard');
                  setPrice(50);
                  setTitle('Standard Value Banker');
                  setCategoryBadge('Daily Single');
                }}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  tier === 'standard'
                    ? 'bg-blue-500/20 border-blue-500 text-white'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold text-xs">
                  <Zap className="w-3.5 h-3.5 text-blue-400" /> Standard
                </div>
                <span className="text-[10px] text-slate-400 block mt-1">1 Match Tip (KSh 50)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTier('vip');
                  setPrice(250);
                  setTitle('Hassan VIP Diamond Single');
                  setCategoryBadge('VIP Lock');
                }}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  tier === 'vip'
                    ? 'bg-amber-500/20 border-amber-500 text-white'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold text-xs">
                  <Crown className="w-3.5 h-3.5 text-amber-400" /> VIP Diamond
                </div>
                <span className="text-[10px] text-slate-400 block mt-1">1 Elite Lock (KSh 250)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTier('epic');
                  setPrice(500);
                  setTitle('Epic 2-for-1 Mega Combo');
                  setCategoryBadge('2-in-1 Combo');
                }}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  tier === 'epic'
                    ? 'bg-pink-500/20 border-pink-500 text-white'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400'
                }`}
              >
                <div className="flex items-center gap-1.5 font-black text-xs text-pink-300">
                  <Gift className="w-3.5 h-3.5 text-pink-400" /> Epic (2-for-1)
                </div>
                <span className="text-[10px] text-pink-200/70 block mt-1">2 Tips in 1 (KSh 500)</span>
              </button>
            </div>
          </div>

          {/* Package Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Package Title:</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-800 text-white text-xs px-3 py-2 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Unlock Price ($):</label>
              <input
                type="number"
                step="0.01"
                required
                value={price}
                onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-800 text-white text-xs px-3 py-2 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* MATCH 1 DETAILS */}
          <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-400 pb-2 border-b border-slate-700">
              <span>{tier === 'epic' ? 'Match 1 (Tip #1 of 2)' : 'Match Details'}</span>
              <span className="text-slate-400 font-normal">Single Odds: {m1Odds}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Home Team:</label>
                <input
                  type="text"
                  value={m1Home}
                  onChange={(e) => setM1Home(e.target.value)}
                  className="w-full bg-slate-900 text-white text-xs px-3 py-2 rounded-xl border border-slate-700"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Away Team:</label>
                <input
                  type="text"
                  value={m1Away}
                  onChange={(e) => setM1Away(e.target.value)}
                  className="w-full bg-slate-900 text-white text-xs px-3 py-2 rounded-xl border border-slate-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">League:</label>
                <input
                  type="text"
                  value={m1League}
                  onChange={(e) => setM1League(e.target.value)}
                  className="w-full bg-slate-900 text-white text-xs px-3 py-2 rounded-xl border border-slate-700"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Kickoff Time:</label>
                <input
                  type="text"
                  value={m1Time}
                  onChange={(e) => setM1Time(e.target.value)}
                  className="w-full bg-slate-900 text-white text-xs px-3 py-2 rounded-xl border border-slate-700"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Odds:</label>
                <input
                  type="number"
                  step="0.01"
                  value={m1Odds}
                  onChange={(e) => setM1Odds(parseFloat(e.target.value) || 1.0)}
                  className="w-full bg-slate-900 text-white text-xs px-3 py-2 rounded-xl border border-slate-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Official Prediction (Revealed upon purchase):</label>
              <input
                type="text"
                value={m1Prediction}
                onChange={(e) => setM1Prediction(e.target.value)}
                className="w-full bg-slate-900 text-white text-xs px-3 py-2 rounded-xl border border-slate-700 font-bold"
              />
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Hassan Tactical Reasoning:</label>
              <textarea
                rows={2}
                value={m1Analysis}
                onChange={(e) => setM1Analysis(e.target.value)}
                className="w-full bg-slate-900 text-white text-xs p-2.5 rounded-xl border border-slate-700"
              />
            </div>
          </div>

          {/* MATCH 2 DETAILS (ONLY IF EPIC TIER) */}
          {tier === 'epic' && (
            <div className="bg-slate-800/80 rounded-2xl p-4 border border-pink-500/40 space-y-3">
              <div className="flex items-center justify-between text-xs font-black text-pink-300 pb-2 border-b border-pink-500/30">
                <span className="flex items-center gap-1">
                  <Gift className="w-3.5 h-3.5 text-pink-400" /> Match 2 (Tip #2 of 2 - 2nd Free Tip)
                </span>
                <span className="text-slate-400 font-normal">Single Odds: {m2Odds}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Home Team:</label>
                  <input
                    type="text"
                    value={m2Home}
                    onChange={(e) => setM2Home(e.target.value)}
                    className="w-full bg-slate-900 text-white text-xs px-3 py-2 rounded-xl border border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Away Team:</label>
                  <input
                    type="text"
                    value={m2Away}
                    onChange={(e) => setM2Away(e.target.value)}
                    className="w-full bg-slate-900 text-white text-xs px-3 py-2 rounded-xl border border-slate-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">League:</label>
                  <input
                    type="text"
                    value={m2League}
                    onChange={(e) => setM2League(e.target.value)}
                    className="w-full bg-slate-900 text-white text-xs px-3 py-2 rounded-xl border border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Kickoff Time:</label>
                  <input
                    type="text"
                    value={m2Time}
                    onChange={(e) => setM2Time(e.target.value)}
                    className="w-full bg-slate-900 text-white text-xs px-3 py-2 rounded-xl border border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Odds:</label>
                  <input
                    type="number"
                    step="0.01"
                    value={m2Odds}
                    onChange={(e) => setM2Odds(parseFloat(e.target.value) || 1.0)}
                    className="w-full bg-slate-900 text-white text-xs px-3 py-2 rounded-xl border border-slate-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Official Prediction (Revealed upon purchase):</label>
                <input
                  type="text"
                  value={m2Prediction}
                  onChange={(e) => setM2Prediction(e.target.value)}
                  className="w-full bg-slate-900 text-white text-xs px-3 py-2 rounded-xl border border-slate-700 font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Hassan Tactical Reasoning:</label>
                <textarea
                  rows={2}
                  value={m2Analysis}
                  onChange={(e) => setM2Analysis(e.target.value)}
                  className="w-full bg-slate-900 text-white text-xs p-2.5 rounded-xl border border-slate-700"
                />
              </div>
            </div>
          )}

          {/* Booking Codes */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">SportyBet Booking Code:</label>
              <input
                type="text"
                value={sportyCode}
                onChange={(e) => setSportyCode(e.target.value)}
                className="w-full bg-slate-800 text-white text-xs px-3 py-2 rounded-xl border border-slate-700 uppercase"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Bet365 Booking Code:</label>
              <input
                type="text"
                value={bet365Code}
                onChange={(e) => setBet365Code(e.target.value)}
                className="w-full bg-slate-800 text-white text-xs px-3 py-2 rounded-xl border border-slate-700 uppercase"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-6 py-2.5 rounded-xl shadow-lg shadow-emerald-500/20 flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Tip Drop</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
