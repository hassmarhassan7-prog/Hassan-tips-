import React, { useState } from 'react';
import { X, Wallet, Plus, CheckCircle2, CreditCard, Smartphone, ShieldCheck, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface TopUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmTopUp: (amount: number) => void;
  currencySymbol: string;
}

export const TopUpModal: React.FC<TopUpModalProps> = ({
  isOpen,
  onClose,
  onConfirmTopUp,
  currencySymbol,
}) => {
  if (!isOpen) return null;

  const [amount, setAmount] = useState<number>(250);
  const [method, setMethod] = useState<'card' | 'mpesa' | 'crypto'>('mpesa');
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const predefinedAmounts = [50, 250, 500, 1000];

  const handleTopUp = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setSuccess(true);
      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.7 },
        });
      } catch (e) {
        console.log(e);
      }
      setTimeout(() => {
        onConfirmTopUp(amount);
        setSuccess(false);
        onClose();
      }, 1400);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base">Top Up Wallet</h3>
              <p className="text-xs text-slate-400">Instant Unlocks with Zero Friction</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Quick Preset Amounts */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">Select Amount:</label>
            <div className="grid grid-cols-4 gap-2">
              {predefinedAmounts.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setAmount(amt)}
                  className={`py-2.5 rounded-xl font-black text-xs border transition-all ${
                    amount === amt
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/20'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {currencySymbol}{amt}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Amount Input */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Or Enter Custom Deposit:</label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-slate-400 font-bold text-sm">
                {currencySymbol}
              </span>
              <input
                type="number"
                min="5"
                max="2000"
                value={amount}
                onChange={(e) => setAmount(Math.max(1, parseFloat(e.target.value) || 0))}
                className="w-full bg-slate-800 text-white font-black text-base pl-8 pr-4 py-2 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">Select Gateway:</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setMethod('card')}
                className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all ${
                  method === 'card'
                    ? 'bg-emerald-500/20 border-emerald-500 text-white'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                <CreditCard className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                <span>Card / Apple</span>
              </button>

              <button
                type="button"
                onClick={() => setMethod('mpesa')}
                className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all ${
                  method === 'mpesa'
                    ? 'bg-emerald-500/20 border-emerald-500 text-white'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                <Smartphone className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                <span>Mobile Money</span>
              </button>

              <button
                type="button"
                onClick={() => setMethod('crypto')}
                className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all ${
                  method === 'crypto'
                    ? 'bg-emerald-500/20 border-emerald-500 text-white'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                <Sparkles className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                <span>USDT / Crypto</span>
              </button>
            </div>
          </div>

          {/* Promo Bonus Notice */}
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-3 flex items-center gap-2.5 text-xs text-emerald-300">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Bonus Offer: Get +10% extra credit automatically on deposits $50 and above!</span>
          </div>

          {/* Action */}
          {success ? (
            <div className="bg-emerald-500 text-slate-950 font-black py-3 rounded-2xl flex items-center justify-center gap-2 text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>Wallet Credited Successfully!</span>
            </div>
          ) : (
            <button
              onClick={handleTopUp}
              disabled={isProcessing || amount <= 0}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3.5 rounded-2xl shadow-xl shadow-emerald-500/30 flex items-center justify-center gap-2 text-sm transition-all"
            >
              {isProcessing ? (
                <span>Adding Funds...</span>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Deposit {currencySymbol}{amount.toFixed(2)} to Wallet</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
