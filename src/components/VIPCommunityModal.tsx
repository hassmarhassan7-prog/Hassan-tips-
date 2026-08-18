import React from 'react';
import { X, Send, ShieldCheck, Sparkles, MessageCircle, Crown, CheckCircle2, ArrowRight } from 'lucide-react';

interface VIPCommunityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VIPCommunityModal: React.FC<VIPCommunityModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-sky-900 to-slate-900 border-b border-sky-700/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-sky-500/20 text-sky-400 rounded-xl">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base">Hassan VIP Telegram & Chat</h3>
              <p className="text-xs text-sky-200">Over 38,500+ Active Members</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div className="bg-sky-500/10 border border-sky-500/30 rounded-2xl p-4 text-xs text-sky-200 space-y-2">
            <span className="font-black text-white text-sm block">What's Inside Hassan's VIP Channel?</span>
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Instant In-Play Live Betting Alerts (Half Time value signals)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Daily Voice Note Analysis from Hassan 1 hour before kickoff</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Exclusive Free Weekend Mega-Acca Slip</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Priority 1-on-1 Customer Support & Slip Replacements</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              className="w-full bg-sky-500 hover:bg-sky-400 text-white font-black py-3.5 px-4 rounded-2xl shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 text-sm transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Join Official Hassan VIP Telegram Channel</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </a>

            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3.5 px-4 rounded-2xl shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 text-sm transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Join WhatsApp VIP Broadcast List</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          <div className="text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Official verified channels. Beware of fake impersonators.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
