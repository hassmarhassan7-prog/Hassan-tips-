export type TipTier = 'standard' | 'vip' | 'epic';

export type TipStatus = 'upcoming' | 'live' | 'won' | 'lost' | 'pending';

export type MatchResult = 'W' | 'D' | 'L';

export interface SingleTipMatch {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo?: string;
  awayLogo?: string;
  homeForm?: MatchResult[] | string[];
  awayForm?: MatchResult[] | string[];
  league: string;
  leagueFlag: string;
  kickoffTime: string; // ISO or human readable
  odds: number;
  market: string; // e.g. "Over 2.5 Goals", "Home Win & BTTS", "Asian Handicap -1.5"
  prediction: string; // e.g. "Arsenal to Win & Over 2.5"
  confidencePercent: number; // e.g. 92%
  winProbability?: number; // AI-generated likelihood score e.g. 92
  analysis: string; // Tactical reasoning by Hassan
  keyStats?: string[];
  status: TipStatus;
  score?: string; // e.g. "2 - 1"
}

export interface TipPackage {
  id: string;
  title: string;
  tier: TipTier;
  price: number; // in USD
  originalPrice?: number;
  totalOdds: number;
  publishedAt: string;
  status: TipStatus;
  categoryBadge: string; // e.g. "Banker of the Day", "High Odds Acca", "Epic 2-in-1 Combo"
  description: string;
  guaranteeNote?: string; // e.g. "100% replacement if lost"
  // For standard & VIP, matches array usually has 1 match; for Epic, it has 2 distinct tips bundled
  matches: SingleTipMatch[];
  bookingCodes?: {
    bet365?: string;
    sportybet?: string;
    oneXBet?: string;
    betway?: string;
  };
  purchasedCount: number;
  rating: number;
  featured?: boolean;
}

export interface UserWallet {
  balance: number;
  currency: string;
  tierStatus: 'Free' | 'VIP Member' | 'Epic Passholder';
  unlockedTipIds: string[];
}

export interface TrackRecordItem {
  id: string;
  date: string;
  tier: TipTier;
  matchesSummary: string;
  odds: number;
  result: 'won' | 'lost';
  pnlUnits: number;
  profitAmount: number;
  stake: number;
}
