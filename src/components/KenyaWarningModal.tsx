import React from 'react';
import { AlertTriangle, ShieldCheck, MapPin, CheckCircle, ArrowRight, Headphones, Phone } from 'lucide-react';

interface KenyaWarningModalProps {
  isOpen: boolean;
  onAccept: () => void;
}

export const KenyaWarningModal: React.FC<KenyaWarningModalProps> = ({
  isOpen,
  onAccept,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-emerald-500/50 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 text-center space-y-6 animate-in zoom-in-95 duration-200">
        
        {/* Kenya Flag & Location Badge */}
        <div className="flex justify-center items-center gap-2">
          <span className="text-3xl">🇰🇪</span>
          <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            Official Kenya Portal
          </span>
        </div>

        {/* Warning Icon */}
        <div className="w-16 h-16 bg-amber-500/20 text-amber-400 rounded-3xl flex items-center justify-center mx-auto border border-amber-500/40 shadow-xl shadow-amber-500/10">
          <AlertTriangle className="w-8 h-8 text-amber-400" />
        </div>

        {/* Notice Content */}
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
            Notice: For Kenya Use Only 🇰🇪
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed max-w-md mx-auto">
            Hassan Tips services and instant M-Pesa automated unlock settlements are strictly calibrated for clients residing in <strong className="text-white">Kenya</strong>.
          </p>
        </div>

        {/* Key Features Pill */}
        <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 text-left space-y-2 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Instant Safaricom <strong>M-Pesa payment integration</strong> in KSh</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Direct receiver & M-Pesa line: <strong className="text-emerald-300 font-mono">+254 140508004</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Tips remain strictly locked until M-Pesa payment is completed</span>
          </div>
          <div className="flex items-center gap-2">
            <Headphones className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>24/7 Customer Service Helpline: <strong className="text-emerald-300 font-mono">+254 140508004</strong></span>
          </div>
        </div>

        {/* Confirmation Button */}
        <button
          id="accept-kenya-terms-btn"
          onClick={onAccept}
          className="w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm py-4 px-6 rounded-2xl shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 transition-transform transform active:scale-98 cursor-pointer"
        >
          <span>I Am in Kenya — Enter Hassan Tips</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Strictly 18+. Responsible football analysis & prediction.</span>
        </div>
      </div>
    </div>
  );
};
