import React, { useState } from 'react';
import { X, Calculator, TrendingUp, DollarSign, Sparkles } from 'lucide-react';

interface OddsCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialOdds?: number;
  initialTitle?: string;
  currencySymbol: string;
}

export const OddsCalculatorModal: React.FC<OddsCalculatorModalProps> = ({
  isOpen,
  onClose,
  initialOdds = 4.85,
  initialTitle = 'Epic 2-for-1 Slip',
  currencySymbol,
}) => {
  if (!isOpen) return null;

  const [odds, setOdds] = useState<number>(initialOdds);
  const [stake, setStake] = useState<number>(50);

  const potentialPayout = (stake * odds).toFixed(2);
  const netProfit = (stake * odds - stake).toFixed(2);

  const presetStakes = [10, 25, 50, 100, 250];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base">Odds & Payout Calculator</h3>
              <p className="text-xs text-slate-400">{initialTitle}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Slip Odds Input */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Total Decimal Odds (x):</label>
            <input
              type="number"
              step="0.01"
              value={odds}
              onChange={(e) => setOdds(Math.max(1.01, parseFloat(e.target.value) || 1.01))}
              className="w-full bg-slate-800 text-amber-400 font-black text-xl px-4 py-2.5 rounded-xl border border-slate-700 focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Stake Input */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">Stake / Bet Amount:</label>
            <div className="grid grid-cols-5 gap-1.5 mb-2">
              {presetStakes.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setStake(amt)}
                  className={`py-1.5 rounded-lg text-xs font-bold border transition-all ${
                    stake === amt
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                      : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  {currencySymbol}{amt}
                </button>
              ))}
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-slate-400 font-bold text-sm">
                {currencySymbol}
              </span>
              <input
                type="number"
                min="1"
                value={stake}
                onChange={(e) => setStake(Math.max(1, parseFloat(e.target.value) || 0))}
                className="w-full bg-slate-800 text-white font-black text-base pl-8 pr-4 py-2 rounded-xl border border-slate-700"
              />
            </div>
          </div>

          {/* Results Display */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-850 rounded-2xl p-5 border border-slate-700 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Potential Total Payout:</span>
              <span className="text-xl font-black text-emerald-400">
                {currencySymbol}{potentialPayout}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-700/60">
              <span className="font-semibold text-slate-300">Clean Net Profit:</span>
              <span className="text-base font-black text-amber-400">
                +{currencySymbol}{netProfit}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
              <span>ROI Multiplier:</span>
              <span className="text-xs font-bold text-purple-300">
                +{((odds - 1) * 100).toFixed(0)}% Return
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-3 rounded-2xl text-xs border border-slate-700"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
