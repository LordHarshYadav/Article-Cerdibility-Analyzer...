export type CredibilityVerdict = 'Credible' | 'Suspicious' | 'Likely False' | 'Satire / Parody' | 'Opinion / Biased';

export type ClaimVerdict = 'Verified' | 'Disputed' | 'Unverified' | 'Misleading';

export interface ClaimItem {
  claim: string;
  verdict: ClaimVerdict;
  explanation: string;
  factCheckSource?: string;
}

export interface BiasAnalysis {
  politicalLeaning: 'Far Left' | 'Left-Leaning' | 'Center / Neutral' | 'Right-Leaning' | 'Far Right' | 'Non-Political';
  emotionalTone: string; // e.g., "Alarmist", "Objective", "Outrage-inducing", "Enthusiastic"
  loadedLanguageScore: number; // 0-100
  sensationalismScore: number; // 0-100
  clickbaitHeadlineScore: number; // 0-100
  redFlags: string[];
  positiveIndicators: string[];
}

export interface SourceCredibility {
  estimatedDomainReputation: 'High' | 'Moderate' | 'Low' | 'Unknown / Unverified';
  authorProfileAnalysis: string;
  historicalAccuracyScore: number; // 0-100
  peerReviewOrEditorialStandards: string;
}

export interface SearchSource {
  title: string;
  uri: string;
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  title: string;
  sourceUrl?: string;
  originalText: string;
  credibilityScore: number; // 0-100
  verdict: CredibilityVerdict;
  executiveSummary: string;
  claims: ClaimItem[];
  bias: BiasAnalysis;
  sourceCredibility: SourceCredibility;
  searchSources: SearchSource[];
  suggestedAction: string;
}

export interface SampleArticle {
  id: string;
  title: string;
  category: 'Verified News' | 'Fake News / Hoax' | 'Satire / Parody' | 'Biased Opinion';
  source: string;
  date: string;
  summary: string;
  text: string;
}
