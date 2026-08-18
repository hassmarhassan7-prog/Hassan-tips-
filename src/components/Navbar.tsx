import React from 'react';
import { 
  ShieldCheck, 
  Flame, 
  Trophy, 
  Lock, 
  PlusCircle, 
  Sparkles, 
  Send, 
  Coins, 
  Headphones, 
  Phone,
  Bot,
  Zap
} from 'lucide-react';
import { UserWallet } from '../types';

interface NavbarProps {
  wallet: UserWallet;
  activeTab: 'tips' | 'unlocked' | 'stats' | 'free';
  setActiveTab: (tab: 'tips' | 'unlocked' | 'stats' | 'free') => void;
  onOpenTopUp: () => void;
  onOpenAdmin: () => void;
  onOpenTelegram: () => void;
  onOpenCustomerService: () => void;
  onOpenAiUpdater: () => void;
  currency: string;
  setCurrency: (c: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  wallet,
  activeTab,
  setActiveTab,
  onOpenTopUp,
  onOpenAdmin,
  onOpenTelegram,
  onOpenCustomerService,
  onOpenAiUpdater,
  currency,
  setCurrency,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-xl">
      {/* Top Banner Notice with Customer Service Hotline */}
      <div className="bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500 text-slate-950 font-semibold text-xs py-1.5 px-4 text-center tracking-wide flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>⚡ EPIC SPECIAL: Buy 1 Epic Package & Get 2 High-Value Tips In One Single Purchase!</span>
          <span className="hidden md:inline font-bold px-1.5 py-0.5 bg-slate-950 text-amber-400 rounded text-[10px] uppercase">
            Limited Time 50% Off
          </span>
        </div>

        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          {/* Quick AI Trigger in Top Strip */}
          <button
            onClick={onOpenAiUpdater}
            className="flex items-center gap-1 bg-indigo-950 text-indigo-300 hover:text-indigo-100 px-2.5 py-0.5 rounded-full text-[10px] font-black border border-indigo-400/40 transition-colors cursor-pointer"
          >
            <Bot className="w-3 h-3 text-indigo-400 animate-pulse" />
            <span>AI Fixture Auto-Update</span>
          </button>

          {/* Quick Customer Care Trigger */}
          <button
            onClick={onOpenCustomerService}
            className="hidden sm:flex items-center gap-1.5 bg-slate-950/90 hover:bg-slate-950 text-emerald-300 hover:text-emerald-200 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold transition-all border border-emerald-400/40 cursor-pointer"
          >
            <Headphones className="w-3 h-3 text-emerald-400" />
            <span>Support: +254 140508004</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand & Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('tips')}>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-900/40 border border-emerald-400/30">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-white uppercase">
                  Hassan<span className="text-emerald-400">Tips</span>
                </span>
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <ShieldCheck className="w-3 h-3" /> 86.4% Win Rate
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">
                Verified Football Prediction Marketplace
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60">
            <button
              id="nav-tips-btn"
              onClick={() => setActiveTab('tips')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'tips'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              All Tips
            </button>

            <button
              id="nav-unlocked-btn"
              onClick={() => setActiveTab('unlocked')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'unlocked'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              My Unlocked Slips
              {wallet.unlockedTipIds.length > 0 && (
                <span className="ml-1 px-1.5 py-0.2 bg-slate-900 text-emerald-400 rounded-full text-[10px] font-extrabold">
                  {wallet.unlockedTipIds.length}
                </span>
              )}
            </button>

            <button
              id="nav-free-btn"
              onClick={() => setActiveTab('free')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'free'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Free Daily Banker
            </button>

            <button
              id="nav-stats-btn"
              onClick={() => setActiveTab('stats')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'stats'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Record
            </button>
          </nav>

          {/* Right Action Items */}
          <div className="flex items-center gap-2">
            {/* AI Auto-Updater Button */}
            <button
              id="ai-updater-nav-btn"
              onClick={onOpenAiUpdater}
              className="flex items-center gap-1.5 bg-gradient-to-r from-indigo-600/30 to-purple-600/30 hover:from-indigo-600/40 hover:to-purple-600/40 text-indigo-300 border border-indigo-500/40 text-xs font-extrabold px-3 py-2 rounded-xl transition-all shadow-md shadow-indigo-500/10 cursor-pointer group"
              title="Auto-Update Incoming Match Predictions with Gemini AI"
            >
              <Bot className="w-3.5 h-3.5 text-indigo-400 group-hover:rotate-12 transition-transform" />
              <span className="hidden sm:inline">AI Fixture Update</span>
              <span className="sm:hidden font-mono text-[11px]">AI</span>
            </button>

            {/* Customer Care Button */}
            <button
              id="customer-care-nav-btn"
              onClick={onOpenCustomerService}
              className="hidden lg:flex items-center gap-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 text-xs font-bold px-3 py-2 rounded-xl transition-all shadow-sm cursor-pointer"
              title="24/7 Customer Service: +254 140508004"
            >
              <Headphones className="w-3.5 h-3.5 text-emerald-400" />
              <span>Support</span>
            </button>

            {/* Currency Selector */}
            <select
              id="currency-selector"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              aria-label="Select Currency"
              className="bg-slate-800 text-slate-300 text-xs font-bold py-1.5 px-2 rounded-lg border border-slate-700 focus:outline-none focus:border-emerald-500 cursor-pointer hidden sm:block"
            >
              <option value="KES">KES (KSh)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="NGN">NGN (₦)</option>
            </select>

            {/* User Wallet Balance */}
            <div className="flex items-center bg-slate-800/90 border border-slate-700/80 rounded-xl p-1.5 pl-3 gap-2">
              <div className="flex items-center gap-1.5 text-xs">
                <Coins className="w-4 h-4 text-amber-400" />
                <span className="font-bold text-slate-200">
                  {currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'GBP' ? '£' : currency === 'KES' ? 'KSh ' : '₦ '}
                  {wallet.balance.toFixed(2)}
                </span>
              </div>
              <button
                id="top-up-wallet-btn"
                onClick={onOpenTopUp}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-extrabold px-2 py-1 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                title="Top up wallet balance"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Top Up</span>
              </button>
            </div>

            {/* VIP Telegram Link */}
            <button
              id="telegram-vip-btn"
              onClick={onOpenTelegram}
              className="hidden xl:flex items-center gap-1.5 bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold px-3 py-2 rounded-xl transition-all shadow-md shadow-sky-500/20 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Telegram</span>
            </button>

            {/* Studio / Admin Mode */}
            <button
              id="hassan-studio-btn"
              onClick={onOpenAdmin}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white p-2 rounded-xl border border-slate-700 transition-colors text-xs font-semibold flex items-center gap-1 cursor-pointer"
              title="Hassan Creator Studio: Post & Manage Tips"
            >
              <span className="hidden sm:inline text-slate-400 font-mono text-[11px]">+ Post</span>
              <span className="sm:hidden text-[11px]">Studio</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-slate-800 text-xs font-bold">
          <button
            onClick={() => setActiveTab('tips')}
            className={`flex items-center gap-1 py-1 px-2.5 rounded-lg ${
              activeTab === 'tips' ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-400'
            }`}
          >
            <Flame className="w-3.5 h-3.5" /> Tips
          </button>
          <button
            onClick={() => setActiveTab('unlocked')}
            className={`flex items-center gap-1 py-1 px-2.5 rounded-lg ${
              activeTab === 'unlocked' ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-400'
            }`}
          >
            <Lock className="w-3.5 h-3.5" /> My Slips ({wallet.unlockedTipIds.length})
          </button>
          <button
            onClick={onOpenAiUpdater}
            className="flex items-center gap-1 py-1 px-2.5 rounded-lg text-indigo-300 bg-indigo-500/15"
          >
            <Bot className="w-3.5 h-3.5" /> AI Scan
          </button>
          <button
            onClick={onOpenCustomerService}
            className="flex items-center gap-1 py-1 px-2.5 rounded-lg text-emerald-400 bg-emerald-500/10"
          >
            <Headphones className="w-3.5 h-3.5" /> Support
          </button>
        </div>
      </div>
    </header>
  );
};
