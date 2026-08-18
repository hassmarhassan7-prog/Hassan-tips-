import React, { useState } from 'react';
import { 
  X, 
  Phone, 
  MessageSquare, 
  MessageCircle, 
  Copy, 
  CheckCircle2, 
  Headphones, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Sparkles,
  Smartphone,
  ExternalLink
} from 'lucide-react';

interface CustomerServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CustomerServiceModal: React.FC<CustomerServiceModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const PHONE_NUMBER = '+254 140508004';
  const RAW_PHONE = '0140508004';
  const WHATSAPP_LINK = `https://wa.me/254140508004?text=${encodeURIComponent(
    'Hello Hassan Tips Customer Support, I need assistance with match predictions / M-Pesa payment.'
  )}`;

  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(PHONE_NUMBER);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div 
        id="customer-service-modal-container"
        className="relative w-full max-w-lg bg-slate-900 border-2 border-emerald-500/60 rounded-3xl shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 px-5 py-4 flex items-center justify-between border-b border-emerald-500/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-emerald-500/30">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase">
                  24/7 Live Support
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">
                  Kenya 🇰🇪
                </span>
              </div>
              <h3 className="font-extrabold text-white text-base mt-0.5">
                Hassan Tips Customer Service
              </h3>
            </div>
          </div>

          <button
            id="close-customer-service-modal-btn"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-5">
          {/* Main Number Feature Card */}
          <div className="bg-gradient-to-br from-emerald-950/60 via-slate-800 to-slate-900 border-2 border-emerald-500/50 rounded-2xl p-5 text-center space-y-3 shadow-xl">
            <span className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center justify-center gap-1.5">
              <Smartphone className="w-4 h-4" />
              Official Customer Care Helpline
            </span>

            <div className="bg-slate-950 py-3.5 px-4 rounded-2xl border border-emerald-500/40 flex items-center justify-between gap-3">
              <div className="text-left">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">
                  Customer Service Line:
                </span>
                <span className="text-xl sm:text-2xl font-black text-emerald-300 font-mono tracking-wider">
                  {PHONE_NUMBER}
                </span>
                <span className="text-[11px] text-slate-400 block font-medium">
                  Local: {RAW_PHONE} • Safaricom Kenya
                </span>
              </div>

              <button
                type="button"
                id="copy-customer-care-phone-btn"
                onClick={handleCopy}
                className="bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-black text-xs px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 transition-all shadow-md shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Direct Communication Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {/* WhatsApp */}
            <a
              id="whatsapp-support-btn"
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 hover:border-emerald-400 p-3.5 rounded-2xl text-center space-y-1.5 transition-all group flex flex-col items-center justify-center"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-bold mx-auto group-hover:scale-105 transition-transform">
                <MessageCircle className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xs text-white block">WhatsApp Chat</span>
              <span className="text-[10px] text-emerald-300">Instant Reply</span>
            </a>

            {/* Direct Call */}
            <a
              id="call-support-btn"
              href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
              className="bg-sky-600/20 hover:bg-sky-600/30 border border-sky-500/40 hover:border-sky-400 p-3.5 rounded-2xl text-center space-y-1.5 transition-all group flex flex-col items-center justify-center"
            >
              <div className="w-9 h-9 rounded-xl bg-sky-500 text-slate-950 flex items-center justify-center font-bold mx-auto group-hover:scale-105 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xs text-white block">Direct Voice Call</span>
              <span className="text-[10px] text-sky-300">Speak With Hassan</span>
            </a>

            {/* Direct SMS */}
            <a
              id="sms-support-btn"
              href={`sms:${PHONE_NUMBER.replace(/\s+/g, '')}`}
              className="bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/40 hover:border-amber-400 p-3.5 rounded-2xl text-center space-y-1.5 transition-all group flex flex-col items-center justify-center"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold mx-auto group-hover:scale-105 transition-transform">
                <MessageSquare className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xs text-white block">Send SMS</span>
              <span className="text-[10px] text-amber-300">M-Pesa Inquiries</span>
            </a>
          </div>

          {/* Assistance FAQs / Service Coverage */}
          <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/80 space-y-2.5 text-xs text-slate-300">
            <span className="font-bold text-slate-200 block text-xs flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              What Customer Service Can Help You With:
            </span>
            <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
              <li>Instant manual verification of Safaricom <strong>M-Pesa payment</strong> codes</li>
              <li>Receiving direct <strong>SportyBet, Betika, 1xBet</strong> booking codes on WhatsApp</li>
              <li>Questions about today’s VIP Diamond and 2-for-1 Epic combo packages</li>
              <li>Replacement match passes under the Hassan 100% Win Guarantee</li>
            </ul>
          </div>

          {/* Operating Times */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Available 24 Hours • 7 Days a Week (Matchdays & Weekends)</span>
            </div>
            <div className="flex items-center gap-1 text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Online Now</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
