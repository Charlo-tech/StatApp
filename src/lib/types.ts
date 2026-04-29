export type FounderUpdateInput = {
  companyName: string;
  month: string;
  mrr: number;
  keyWins: string;
  challenges: string;
  investorAsk: string;
  tone: "formal" | "casual" | "concise";
  previousUpdate?: string;
};

export type InvestorUpdate = {
  id: string;
  createdAt: string;
  userId?: string;
  companyName: string;
  month: string;
  mrr?: number;
  keyWins?: string;
  challenges?: string;
  investorAsk?: string;
  tone: FounderUpdateInput["tone"];
  content: string;
};

export type StartupAssessmentInput = {
  startupName: string;
  sector: string;
  stage: string;
  summary: string;
  tractionNotes: string;
};

export type StartupAssessment = {
  id: string;
  createdAt: string;
  userId?: string;
  startupName: string;
  score: number;
  verdict: "High Potential" | "Watchlist" | "Needs Work";
  rationale: string;
  topSignals: string[];
  risks: string[];
};

export type WorkflowSnapshot = {
  id: string;
  userId: string;
  createdAt: string;
  fromMonth: string | null;
  toMonth: string | null;
  totalReports: number;
  avgMrr: number;
  mrrTrendPercent: number;
  avgNarrativeScore: number;
  avgFundabilityScore: number;
  topRisks: string[];
  recommendations: string[];
  summary: string;
  shareToken: string;
};
