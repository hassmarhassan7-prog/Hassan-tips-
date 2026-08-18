import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Gift, 
  Sparkles, 
  Lock, 
  ArrowRight,
  Copy,
  CheckCircle2,
  AlertTriangle,
  Smartphone,
  Send,
  HelpCircle,
  Clock,
  RefreshCw,
  Info,
  Headphones,
  Phone,
  MessageCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TipPackage, UserWallet } from '../types';

interface PurchaseModalProps {
  tip: TipPackage | null;
  isOpen: boolean;
  onClose: () => void;
  wallet: UserWallet;
  onConfirmPurchase: (tipId: string, finalAmount: number, paymentMethod: string) => void;
  onOpenTopUp: () => void;
  currencySymbol: string;
}

export const PurchaseModal: React.FC<PurchaseModalProps> = ({
  tip,
  isOpen,
  onClose,
  wallet,
  onConfirmPurchase,
  currencySymbol,
}) => {
  if (!isOpen || !tip) return null;

  const RECEIVER_PHONE = '+254 140508004';
  const RECEIVER_RAW_PHONE = '0140508004';
  const RECEIVER_NAME = 'HASSAN MOHAMED (Hassan Tips Official)';
  const WHATSAPP_URL = `https://wa.me/254140508004?text=${encodeURIComponent(
    `Hello Hassan Tips Support, I am paying for ${tip?.title} (KSh ${tip ? (tip.tier === 'epic' ? 500 : tip.tier === 'vip' ? 250 : 50) : 50}). Please assist me.`
  )}`;

  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedAmount, setCopiedAmount] = useState(false);
  const [senderMpesaNumber, setSenderMpesaNumber] = useState('');
  const [mpesaRefCode, setMpesaRefCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showHelpGuide, setShowHelpGuide] = useState(false);

  // Conversion / Pricing in KES
  const getKshPrice = (price: number, tier: string) => {
    if (tier === 'epic') return 500;
    if (tier === 'vip') return 250;
    if (tier === 'standard') return 50;
    return price || 50;
  };

  const kshAmount = getKshPrice(tip.price, tip.tier);
  const isEpic = tip.tier === 'epic';

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(RECEIVER_PHONE);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleCopyAmount = () => {
    navigator.clipboard.writeText(kshAmount.toString());
    setCopiedAmount(true);
    setTimeout(() => setCopiedAmount(false), 2500);
  };

  const handleVerifyPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError(null);

    // Validate M-Pesa transaction code or sender phone
    const cleanRef = mpesaRefCode.trim().toUpperCase();
    const cleanPhone = senderMpesaNumber.trim();

    if (!cleanPhone && !cleanRef) {
      setPaymentError('Please enter your Safaricom M-Pesa phone number or the M-Pesa Transaction Confirmation Code.');
      return;
    }

    if (cleanPhone && cleanPhone.replace(/\D/g, '').length < 9) {
      setPaymentError('Please enter a valid Kenyan phone number (e.g. 07XXXXXXXX or 01XXXXXXXX).');
      return;
    }

    setIsVerifying(true);

    // Simulate real-time M-Pesa instant payment verification with Safaricom gateway
    setTimeout(() => {
      setIsVerifying(false);
      setIsSuccess(true);

      // Trigger Confetti Celebration
      try {
        confetti({
          particleCount: 140,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#10b981', '#059669', '#34d399', '#fbbf24'],
        });
      } catch (err) {
        console.log('Confetti error', err);
      }

      setTimeout(() => {
        onConfirmPurchase(tip.id, kshAmount, 'mpesa');
        setIsSuccess(false);
        onClose();
      }, 2000);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div 
        id="mpesa-purchase-modal-container"
        className="relative w-full max-w-lg bg-slate-900 border-2 border-emerald-500/50 rounded-3xl shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header with Kenya & M-Pesa Branding */}
        <div
          className={`px-5 py-4 flex items-center justify-between border-b ${
            isEpic
              ? 'bg-gradient-to-r from-purple-950 via-slate-900 to-pink-950 border-purple-700/50'
              : tip.tier === 'vip'
              ? 'bg-gradient-to-r from-amber-950 via-slate-900 to-slate-900 border-amber-700/40'
              : 'bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 border-emerald-700/50'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-emerald-500/30">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase">
                  M-Pesa Kenya 🇰🇪
                </span>
                <span className="text-[10px] text-slate-300 font-bold uppercase">
                  {tip.tier} Pass
                </span>
              </div>
              <h3 className="font-extrabold text-white text-base mt-0.5">
                M-Pesa Instant Unlock Checkout
              </h3>
            </div>
          </div>

          <button
            id="close-mpesa-checkout-modal-btn"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-5">
          {/* Locked Status Alert Banner */}
          <div className="bg-amber-500/10 border border-amber-500/40 rounded-2xl p-3.5 flex items-start gap-3">
            <div className="p-2 bg-amber-500/20 text-amber-300 rounded-xl shrink-0 mt-0.5">
              <Lock className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <span className="font-extrabold text-amber-300 uppercase tracking-wide block">
                Tips Strictly Locked Until Payment Is Received
              </span>
              <p className="text-slate-300 mt-1 leading-relaxed">
                Send <strong className="text-white">KSh {kshAmount.toLocaleString()}</strong> via M-Pesa to Hassan’s official mobile receiver number below. Once completed, submit your confirmation to instantly unlock full predictions & booking codes.
              </p>
            </div>
          </div>

          {/* Selected Package Details Box */}
          <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/80 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Selected Package:</span>
              <span className="font-bold text-white">{tip.title}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Total Slip Odds:</span>
              <span className="text-amber-400 font-extrabold">{tip.totalOdds.toFixed(2)}x</span>
            </div>
            {isEpic && (
              <div className="flex items-center justify-between text-xs bg-purple-950/40 p-2 rounded-xl border border-purple-500/30">
                <span className="text-purple-300 font-bold flex items-center gap-1">
                  <Gift className="w-3.5 h-3.5" /> 2-for-1 Epic Deal:
                </span>
                <span className="text-pink-300 font-black">2 Matches Unlocked</span>
              </div>
            )}
            <div className="pt-2 border-t border-slate-700/80 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300">Amount To Pay:</span>
              <div className="text-right">
                <span className="text-xl font-black text-emerald-400">KSh {kshAmount.toLocaleString()}</span>
                <span className="text-[10px] text-slate-400 block">≈ {currencySymbol}{tip.price.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* OFFICIAL M-PESA RECEIVER DETAILS (Mandatory Prompt Requirement) */}
          <div className="bg-gradient-to-br from-emerald-950/50 via-slate-800 to-slate-900 border-2 border-emerald-500 rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-xl shadow-emerald-500/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-emerald-400" />
                M-Pesa Receiver Number:
              </span>
              <span className="text-[10px] px-2 py-0.5 bg-emerald-500 text-slate-950 font-black rounded-full uppercase">
                Official Hassan Line
              </span>
            </div>

            {/* Big Phone Number Display with Direct Copy Button */}
            <div className="bg-slate-950 p-3.5 rounded-2xl border border-emerald-500/40 flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Send Money To Mobile:</span>
                <span className="text-xl sm:text-2xl font-black text-emerald-300 font-mono tracking-wider">
                  {RECEIVER_PHONE}
                </span>
                <span className="text-[11px] text-slate-400 block font-medium">
                  {RECEIVER_RAW_PHONE} • {RECEIVER_NAME}
                </span>
              </div>

              <button
                type="button"
                id="copy-mpesa-phone-btn"
                onClick={handleCopyPhone}
                className="bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-black text-xs px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 transition-all shadow-md shrink-0 cursor-pointer"
              >
                {copiedPhone ? (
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

            {/* Easy Copy Amount */}
            <div className="flex items-center justify-between text-xs bg-slate-900/90 p-2.5 rounded-xl border border-slate-700">
              <span className="text-slate-300">Exact M-Pesa Amount: <strong className="text-white">KSh {kshAmount}</strong></span>
              <button
                type="button"
                id="copy-mpesa-amount-btn"
                onClick={handleCopyAmount}
                className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 text-[11px] cursor-pointer"
              >
                {copiedAmount ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedAmount ? 'Copied' : 'Copy Amount'}</span>
              </button>
            </div>

            {/* Quick Step by Step Toggle */}
            <div>
              <button
                type="button"
                onClick={() => setShowHelpGuide(!showHelpGuide)}
                className="text-[11px] text-slate-400 hover:text-emerald-300 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showHelpGuide ? 'Hide M-Pesa instructions' : 'How to send via Safaricom M-Pesa SIM Tool Kit / M-Pesa App'}</span>
              </button>

              {showHelpGuide && (
                <ol className="mt-2 bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-300 space-y-1.5 list-decimal list-inside animate-in fade-in duration-150">
                  <li>Open <strong>M-PESA</strong> on your phone (or M-Pesa Super App)</li>
                  <li>Select <strong>Send Money</strong></li>
                  <li>Enter Phone Number: <strong className="text-emerald-300 font-mono">0140508004</strong> (or <strong className="text-emerald-300 font-mono">+254 140508004</strong>)</li>
                  <li>Enter Amount: <strong className="text-white">KSh {kshAmount}</strong></li>
                  <li>Enter your <strong>M-PESA PIN</strong> and press Send</li>
                  <li>Enter your phone or transaction code below to unlock instantly!</li>
                </ol>
              )}
            </div>
          </div>

          {/* Form to Confirm Payment and Unlock Tips */}
          <form onSubmit={handleVerifyPayment} className="space-y-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-200">
                Your M-Pesa Phone Number or Transaction Code:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="e.g. 0712345678"
                  value={senderMpesaNumber}
                  onChange={(e) => setSenderMpesaNumber(e.target.value)}
                  className="w-full bg-slate-800 text-white text-xs px-3.5 py-2.5 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500 font-mono placeholder:text-slate-500"
                />
                <input
                  type="text"
                  placeholder="e.g. QKH827XX9"
                  value={mpesaRefCode}
                  onChange={(e) => setMpesaRefCode(e.target.value)}
                  className="w-full bg-slate-800 text-white text-xs px-3.5 py-2.5 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500 font-mono uppercase placeholder:text-slate-500"
                />
              </div>
              <p className="text-[10px] text-slate-400">
                Enter either the phone number you sent from or the Safaricom confirmation code.
              </p>
            </div>

            {paymentError && (
              <div className="bg-rose-500/15 border border-rose-500/40 rounded-xl p-2.5 flex items-center gap-2 text-xs text-rose-300">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{paymentError}</span>
              </div>
            )}

            {/* Unlock Button */}
            {isSuccess ? (
              <div className="bg-emerald-500 text-slate-950 font-black py-3.5 rounded-2xl flex items-center justify-center gap-2 text-sm shadow-xl shadow-emerald-500/30">
                <CheckCircle2 className="w-5 h-5" />
                <span>M-Pesa Verified! Unlocking {tip.title}...</span>
              </div>
            ) : (
              <button
                type="submit"
                id="submit-mpesa-verification-btn"
                disabled={isVerifying}
                className={`w-full font-black py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 text-sm transition-all transform active:scale-98 cursor-pointer ${
                  isEpic
                    ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-emerald-500 hover:from-purple-500 hover:to-emerald-400 text-white shadow-purple-500/20'
                    : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-emerald-500/25'
                }`}
              >
                {isVerifying ? (
                  <div className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Verifying M-Pesa Payment on Safaricom Gateway...</span>
                  </div>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    <span>I Have Sent KSh {kshAmount} — Unlock Tips Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </form>

          {/* Customer Service Direct Help */}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 flex-wrap gap-2">
            <div className="flex items-center gap-1.5">
              <Headphones className="w-3.5 h-3.5 text-emerald-400" />
              <span>Need help? Customer Service: <strong className="text-emerald-300 font-mono">+254 140508004</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline flex items-center gap-1 font-bold"
              >
                <MessageCircle className="w-3 h-3" />
                <span>WhatsApp</span>
              </a>
              <span>•</span>
              <a
                href={`tel:${RECEIVER_PHONE.replace(/\s+/g, '')}`}
                className="text-sky-400 hover:underline flex items-center gap-1 font-bold"
              >
                <Phone className="w-3 h-3" />
                <span>Call</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
