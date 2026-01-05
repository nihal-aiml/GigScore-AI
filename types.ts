export interface GigWorkerInput {
  platform: string;
  monthlyEarnings: number;
  earningsVolatility: string; // 'Low', 'Medium', 'High'
  onTimeCompletionRate: number; // Percentage 0-100
  averageRating: number; // 0-5
  jobsCompletedLast30Days: number;
  savingsRate: number; // Percentage of income saved
  lateNightWorkRatio: number; // Percentage of work done post 10 PM
}

export interface CreditScoreResult {
  score: number; // 0-100
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  maxLoanAmount: number;
  analysis: {
    title: string;
    description: string;
  }[];
  recommendations: string[];
  pros: string[];
  cons: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface MarketReport {
  summary: string;
  riskTrend: string;
  opportunity: string;
}

export enum UserRole {
  WORKER = 'WORKER',
  LENDER = 'LENDER'
}
