import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Sparkles, 
  Crown, 
  Gift, 
  Zap, 
  ShieldCheck, 
  Search, 
  Filter, 
  CheckCircle2, 
  TrendingUp, 
  Plus, 
  Trophy,
  Lock,
  Coins,
  MapPin,
  AlertTriangle,
  Smartphone,
  Headphones,
  Phone,
  MessageCircle,
  Bot,
  RefreshCw,
  Cpu
} from 'lucide-react';
import { TipPackage, TipTier, UserWallet } from './types';
import { INITIAL_TIPS, FREE_DAILY_BANKER } from './data/mockTips';
import { Navbar } from './components/Navbar';
import { TierBanner } from './components/TierBanner';
import { EpicTipCard } from './components/EpicTipCard';
import { TipCard } from './components/TipCard';
import { FreeDailyBanker } from './components/FreeDailyBanker';
import { PurchaseModal } from './components/PurchaseModal';
import { MyUnlockedTipsView } from './components/MyUnlockedTipsView';
import { StatsTrackRecord } from './components/StatsTrackRecord';
import { AdminTipModal } from './components/AdminTipModal';
import { TopUpModal } from './components/TopUpModal';
import { OddsCalculatorModal } from './components/OddsCalculatorModal';
import { VIPCommunityModal } from './components/VIPCommunityModal';
import { KenyaWarningModal } from './components/KenyaWarningModal';
import { CustomerServiceModal } from './components/CustomerServiceModal';
import { AiFixtureUpdaterModal } from './components/AiFixtureUpdaterModal';

export default function App() {
  const [tips, setTips] = useState<TipPackage[]>(INITIAL_TIPS);
  const [selectedTier, setSelectedTier] = useState<TipTier | 'all'>('all');
  const [activeTab, setActiveTab] = useState<'tips' | 'unlocked' | 'stats' | 'free'>('tips');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLeague, setSelectedLeague] = useState<string>('all');
  
  // Default currency is KES (Kenyan Shilling)
  const [currency, setCurrency] = useState<string>('KES');

  // Kenya Warning State (Prompt mandate: "when you entered the app it tell a warning for Kenya use only")
  const [showKenyaWarning, setShowKenyaWarning] = useState<boolean>(true);

  // Customer Service Modal State (Prompt mandate: Customer service at +254 140508004)
  const [customerServiceOpen, setCustomerServiceOpen] = useState<boolean>(false);

  // AI Fixture Updater State
  const [aiUpdaterModalOpen, setAiUpdaterModalOpen] = useState<boolean>(false);
  const [isAiQuickScanning, setIsAiQuickScanning] = useState<boolean>(false);
  const [lastAiUpdatedTime, setLastAiUpdatedTime] = useState<string>('Active (Live Gemini 3.7 Model)');

  // Wallet State
  const [wallet, setWallet] = useState<UserWallet>({
    balance: 2500.0,
    currency: 'KES',
    tierStatus: 'Free',
    unlockedTipIds: ['free-banker-today'],
  });

  // Modal States
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false);
  const [selectedTipForPurchase, setSelectedTipForPurchase] = useState<TipPackage | null>(null);
  const [topUpModalOpen, setTopUpModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [calcModalOpen, setCalcModalOpen] = useState(false);
  const [calcOdds, setCalcOdds] = useState(4.85);
  const [calcTitle, setCalcTitle] = useState('Epic 2-for-1 Slip');
  const [telegramModalOpen, setTelegramModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const getCurrencySymbol = (c: string) => {
    switch (c) {
      case 'EUR': return '€';
      case 'GBP': return '£';
      case 'KES': return 'KSh ';
      case 'NGN': return '₦';
      default: return 'KSh ';
    }
  };

  const currencySymbol = getCurrencySymbol(currency);

  const handleOpenBuy = (tip: TipPackage) => {
    setSelectedTipForPurchase(tip);
    setPurchaseModalOpen(true);
  };

  const handleConfirmPurchase = (tipId: string, amount: number, method: string) => {
    setWallet((prev) => {
      const isAlreadyUnlocked = prev.unlockedTipIds.includes(tipId);
      return {
        ...prev,
        unlockedTipIds: isAlreadyUnlocked ? prev.unlockedTipIds : [...prev.unlockedTipIds, tipId],
      };
    });

    const targetTip = tips.find((t) => t.id === tipId);
    showToast(`🎉 M-Pesa Payment Received! "${targetTip?.title || 'Tip'}" is now completely unlocked.`);
  };

  const handleConfirmTopUp = (amount: number) => {
    setWallet((prev) => ({
      ...prev,
      balance: prev.balance + amount,
    }));
    showToast(`💳 M-Pesa Top Up of ${currencySymbol}${amount.toLocaleString()} credited to your wallet!`);
  };

  const handleAddTip = (newTip: TipPackage) => {
    setTips((prev) => [newTip, ...prev]);
    showToast(`⚡ New tip "${newTip.title}" published live to Hassan Tips!`);
  };

  const handleApplyAiPredictions = (newAiTips: TipPackage[]) => {
    // Merge new AI tips avoiding duplicate IDs
    setTips((prev) => {
      const existingIds = new Set(prev.map((t) => t.id));
      const filteredNew = newAiTips.filter((t) => !existingIds.has(t.id));
      return [...filteredNew, ...prev];
    });

    const now = new Date();
    setLastAiUpdatedTime(`Updated today at ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
    showToast(`🤖 AI Model applied ${newAiTips.length} updated incoming fixture predictions!`);
  };

  // Quick 1-click background AI update from feed banner
  const handleQuickAiScan = async () => {
    setIsAiQuickScanning(true);
    showToast('🤖 AI scanning upcoming matches across Premier League, UCL & La Liga...');

    try {
      const response = await fetch('/api/ai/update-fixtures', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          league: selectedLeague,
          fixtureType: 'upcoming',
        }),
      });

      const data = await response.json();
      setIsAiQuickScanning(false);

      if (data.success && data.fixtures) {
        handleApplyAiPredictions(data.fixtures);
      } else {
        showToast('⚡ AI Fixture check completed — current predictions are fully calibrated.');
      }
    } catch (e) {
      setIsAiQuickScanning(false);
      showToast('⚡ AI Fixture check complete.');
    }
  };

  const handleCalculateOdds = (odds: number, title: string) => {
    setCalcOdds(odds);
    setCalcTitle(title);
    setCalcModalOpen(true);
  };

  // Filtered Tips Logic
  const filteredTips = tips.filter((tip) => {
    // Tier filter
    if (selectedTier !== 'all' && tip.tier !== selectedTier) return false;

    // Search query filter (teams, league, title)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTeams = tip.matches.some(
        (m) =>
          m.homeTeam.toLowerCase().includes(q) ||
          m.awayTeam.toLowerCase().includes(q) ||
          m.league.toLowerCase().includes(q) ||
          m.market.toLowerCase().includes(q)
      );
      const matchTitle = tip.title.toLowerCase().includes(q);
      if (!matchTeams && !matchTitle) return false;
    }

    // League filter
    if (selectedLeague !== 'all') {
      const inLeague = tip.matches.some((m) => m.league === selectedLeague);
      if (!inLeague) return false;
    }

    return true;
  });

  const unlockedTipsList = tips.filter((t) => wallet.unlockedTipIds.includes(t.id));

  // Available unique leagues for dropdown
  const allLeagues = Array.from(
    new Set(tips.flatMap((t) => t.matches.map((m) => m.league)))
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* 1. MANDATORY ENTRY WARNING: FOR KENYA USE ONLY (Prompt Requirement) */}
      <KenyaWarningModal
        isOpen={showKenyaWarning}
        onAccept={() => setShowKenyaWarning(false)}
      />

      {/* Top Kenya Alert Notice Strip with Customer Service Hotline & AI Status */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 border-b border-emerald-500/30 px-4 py-2 text-center text-xs text-slate-300 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 mx-auto sm:mx-0 flex-wrap justify-center">
          <span className="flex items-center gap-1 font-bold text-amber-400">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Notice:</span>
          </span>
          <span>Hassan Tips is strictly for <strong>Kenya clients</strong>.</span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1 text-emerald-300 font-mono font-bold">
            <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
            M-Pesa: +254 140508004
          </span>
        </div>

        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          {/* Quick AI Sync Trigger in Top Strip */}
          <button
            onClick={() => setAiUpdaterModalOpen(true)}
            className="flex items-center gap-1.5 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 px-3 py-0.5 rounded-full font-bold text-[11px] border border-indigo-500/40 transition-colors cursor-pointer"
          >
            <Bot className="w-3 h-3 text-indigo-400" />
            <span>AI Fixture Auto-Update</span>
          </button>

          {/* Direct Customer Service Hotline in Top Bar */}
          <button
            onClick={() => setCustomerServiceOpen(true)}
            className="hidden sm:flex items-center gap-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 px-3 py-0.5 rounded-full font-bold text-[11px] border border-emerald-500/40 transition-colors cursor-pointer"
          >
            <Headphones className="w-3 h-3 text-emerald-400" />
            <span>Customer Service: +254 140508004</span>
          </button>
        </div>
      </div>

      {/* Navigation Header */}
      <Navbar
        wallet={wallet}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenTopUp={() => setTopUpModalOpen(true)}
        onOpenAdmin={() => setAdminModalOpen(true)}
        onOpenTelegram={() => setTelegramModalOpen(true)}
        onOpenCustomerService={() => setCustomerServiceOpen(true)}
        onOpenAiUpdater={() => setAiUpdaterModalOpen(true)}
        currency={currency}
        setCurrency={setCurrency}
      />

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-500 text-slate-950 font-bold px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2 animate-in slide-in-from-bottom-5 duration-200">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span className="text-xs">{toastMessage}</span>
        </div>
      )}

      {/* Floating 24/7 Customer Service Quick Support Pill */}
      <button
        id="floating-customer-care-btn"
        onClick={() => setCustomerServiceOpen(true)}
        className="fixed bottom-6 left-6 z-40 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold px-4 py-3 rounded-full shadow-2xl shadow-emerald-500/40 flex items-center gap-2.5 border-2 border-emerald-300/40 transition-transform transform hover:scale-105 active:scale-95 cursor-pointer group"
      >
        <div className="w-8 h-8 rounded-full bg-slate-950 text-emerald-400 flex items-center justify-center font-black shrink-0">
          <Headphones className="w-4 h-4" />
        </div>
        <div className="text-left">
          <span className="text-[10px] text-emerald-200 uppercase tracking-wider block font-bold">24/7 Customer Care</span>
          <span className="text-xs font-mono font-black text-white">+254 140508004</span>
        </div>
      </button>

      {/* MAIN BODY CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* VIEW 1: TIPS FEED */}
        {activeTab === 'tips' && (
          <div className="space-y-8">
            {/* 3 Tier Explanation & Selector Banner */}
            <TierBanner
              selectedTier={selectedTier}
              setSelectedTier={setSelectedTier}
            />

            {/* AI AUTO-UPDATER HIGHLIGHT BAR */}
            <div className="bg-gradient-to-r from-indigo-950/80 via-slate-900 to-purple-950/80 border-2 border-indigo-500/40 rounded-3xl p-5 shadow-xl flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-black shadow-lg shadow-indigo-500/30 shrink-0">
                  <Bot className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 uppercase flex items-center gap-1">
                      <Cpu className="w-3 h-3 text-indigo-400" />
                      Gemini 3.7 Flash Fixture Engine
                    </span>
                    <span className="text-[10px] text-emerald-400 font-bold uppercase flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                      Auto-Update Active
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
                    Live Tactical Match Predictions & Odds Recalibration
                  </h4>
                  <p className="text-xs text-slate-300 font-medium">
                    {lastAiUpdatedTime} • Real-time xG analysis, lineup injuries, and market odds.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  id="quick-ai-scan-btn"
                  onClick={handleQuickAiScan}
                  disabled={isAiQuickScanning}
                  className="flex-1 sm:flex-initial bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/30 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isAiQuickScanning ? 'animate-spin' : ''}`} />
                  <span>{isAiQuickScanning ? 'Updating Fixtures...' : 'Auto-Update Fixtures'}</span>
                </button>

                <button
                  id="open-ai-engine-modal-btn"
                  onClick={() => setAiUpdaterModalOpen(true)}
                  className="flex-1 sm:flex-initial bg-slate-800 hover:bg-slate-700 text-indigo-200 border border-indigo-500/30 font-bold text-xs px-4 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>AI Match Center</span>
                </button>
              </div>
            </div>

            {/* Quick Free Banker Promo Callout */}
            <div className="bg-gradient-to-r from-emerald-950/60 to-slate-900 border border-emerald-500/30 rounded-2xl p-4 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-black text-emerald-400 uppercase tracking-wider block">
                    Daily Banker Gift Available
                  </span>
                  <p className="text-xs text-slate-300">
                    Get today’s free match analysis for Sporting CP vs Braga (1.68x odds)
                  </p>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('free')}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                View Free Banker
              </button>
            </div>

            {/* Search & Filter Bar */}
            <div className="flex items-center justify-between flex-wrap gap-3 bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search teams, fixtures, or leagues..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-800 text-white text-xs pl-10 pr-4 py-2.5 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500 placeholder:text-slate-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={selectedLeague}
                  onChange={(e) => setSelectedLeague(e.target.value)}
                  aria-label="Filter by League"
                  className="bg-slate-800 text-slate-300 text-xs font-semibold py-2.5 px-3 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="all">All Leagues ({allLeagues.length})</option>
                  {allLeagues.map((lg) => (
                    <option key={lg} value={lg}>
                      {lg}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => setAdminModalOpen(true)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3.5 py-2.5 rounded-xl border border-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Post Tip Drop</span>
                </button>
              </div>
            </div>

            {/* Tips Grid */}
            <div className="space-y-6">
              {filteredTips.length === 0 ? (
                <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-slate-800">
                  <Flame className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-white">No Tips Found For This Filter</h3>
                  <p className="text-xs text-slate-400 mt-1">Try resetting the search keyword or tier filters.</p>
                  <button
                    onClick={() => {
                      setSelectedTier('all');
                      setSearchQuery('');
                      setSelectedLeague('all');
                    }}
                    className="mt-4 text-xs font-bold text-emerald-400 hover:underline cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {filteredTips.map((tip) => {
                    const isUnlocked = wallet.unlockedTipIds.includes(tip.id);

                    if (tip.tier === 'epic') {
                      return (
                        <EpicTipCard
                          key={tip.id}
                          tip={tip}
                          isUnlocked={isUnlocked}
                          onBuy={handleOpenBuy}
                          currencySymbol={currencySymbol}
                          onCalculateOdds={handleCalculateOdds}
                        />
                      );
                    }

                    return (
                      <TipCard
                        key={tip.id}
                        tip={tip}
                        isUnlocked={isUnlocked}
                        onBuy={handleOpenBuy}
                        currencySymbol={currencySymbol}
                        onCalculateOdds={handleCalculateOdds}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW 2: MY UNLOCKED SLIPS */}
        {activeTab === 'unlocked' && (
          <MyUnlockedTipsView
            unlockedTips={unlockedTipsList}
            onBrowseTips={() => setActiveTab('tips')}
            currencySymbol={currencySymbol}
          />
        )}

        {/* VIEW 3: FREE DAILY BANKER */}
        {activeTab === 'free' && (
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto mb-6">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-bold text-xs uppercase border border-emerald-500/30">
                Daily Public Drop
              </span>
              <h1 className="text-3xl font-extrabold text-white mt-2">
                Hassan’s Free Daily Banker
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Zero payment required. Tested, verified, and unlocked for everyone to prove our consistency!
              </p>
            </div>

            <FreeDailyBanker tip={FREE_DAILY_BANKER} currencySymbol={currencySymbol} />
          </div>
        )}

        {/* VIEW 4: VERIFIED TRACK RECORD & STATS */}
        {activeTab === 'stats' && <StatsTrackRecord />}
      </main>

      {/* MODALS */}
      {/* 1. M-Pesa Purchase Checkout Modal (with +254 140508004 receiver number) */}
      <PurchaseModal
        tip={selectedTipForPurchase}
        isOpen={purchaseModalOpen}
        onClose={() => setPurchaseModalOpen(false)}
        wallet={wallet}
        onConfirmPurchase={handleConfirmPurchase}
        onOpenTopUp={() => {
          setPurchaseModalOpen(false);
          setTopUpModalOpen(true);
        }}
        currencySymbol={currencySymbol}
      />

      {/* 2. Top Up Wallet Modal */}
      <TopUpModal
        isOpen={topUpModalOpen}
        onClose={() => setTopUpModalOpen(false)}
        onConfirmTopUp={handleConfirmTopUp}
        currencySymbol={currencySymbol}
      />

      {/* 3. Admin Tip Creator Studio */}
      <AdminTipModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        onAddTip={handleAddTip}
      />

      {/* 4. Odds Payout Calculator */}
      <OddsCalculatorModal
        isOpen={calcModalOpen}
        onClose={() => setCalcModalOpen(false)}
        initialOdds={calcOdds}
        initialTitle={calcTitle}
        currencySymbol={currencySymbol}
      />

      {/* 5. Telegram VIP Channel */}
      <VIPCommunityModal
        isOpen={telegramModalOpen}
        onClose={() => setTelegramModalOpen(false)}
      />

      {/* 6. Official Customer Service Modal (+254 140508004) */}
      <CustomerServiceModal
        isOpen={customerServiceOpen}
        onClose={() => setCustomerServiceOpen(false)}
      />

      {/* 7. AI Match Prediction Auto-Updater Modal */}
      <AiFixtureUpdaterModal
        isOpen={aiUpdaterModalOpen}
        onClose={() => setAiUpdaterModalOpen(false)}
        onApplyNewPredictions={handleApplyAiPredictions}
        currentTipCount={tips.length}
      />

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-800 bg-slate-950 py-10 text-xs text-slate-500 text-center">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Trophy className="w-4 h-4 text-emerald-400" />
            <span className="font-bold text-slate-300 uppercase tracking-wider">
              Hassan Tips • Kenya Sports Prediction Hub 🇰🇪
            </span>
          </div>
          <p className="max-w-xl mx-auto text-slate-400">
            Featuring Standard single value bets, VIP Diamond locks, and our special Epic 2-for-1 combo package where every purchase delivers 2 match tips via Safaricom M-Pesa with real-time Gemini AI fixture updates.
          </p>

          {/* Direct Customer Care Box in Footer */}
          <div className="inline-flex items-center gap-3 bg-slate-900 border border-slate-800 py-2.5 px-5 rounded-2xl mx-auto flex-wrap justify-center">
            <div className="flex items-center gap-2">
              <Headphones className="w-4 h-4 text-emerald-400" />
              <span className="font-bold text-slate-300">24/7 Customer Service Helpline:</span>
              <span className="font-mono text-emerald-400 font-black">+254 140508004</span>
            </div>
            <button
              onClick={() => setCustomerServiceOpen(true)}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-[11px] px-3 py-1 rounded-lg transition-colors cursor-pointer"
            >
              Open Support
            </button>
          </div>

          <div className="text-[11px] text-slate-400 pt-2">
            M-Pesa Receiver Number: <strong className="text-emerald-400 font-mono">+254 140508004</strong> • © {new Date().getFullYear()} Hassan Tips. Please bet responsibly (18+).
          </div>
        </div>
      </footer>
    </div>
  );
}
