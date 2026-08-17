export interface User {
  _id: string;
  fullName: string;
  username: string;
  email: string;
  role: string;
  preferredLanguage: string;
  createdAt?: string;
  token?: string;
}

export interface ScanResult {
  target: string;
  type: 'URL' | 'IP' | 'MESSAGE' | 'UPI' | 'PASSWORD' | 'QR';
  riskScore: number;
  verdict: 'SAFE' | 'LOW_RISK' | 'SUSPICIOUS' | 'DANGEROUS' | 'CRITICAL';
  threatTypes: string[];
  details: Record<string, any>;
  recommendations: string[];
  scanTimestamp: string;
}

export interface ThreatStats {
  activeThreatLevel: string;
  scamsReported24h: number;
  totalBlockedMaliciousUrls: number;
  topScamVectors: Array<{ name: string; percentage: number; risk: string }>;
  stateWiseIncidents: Array<{ state: string; count: number }>;
}

export interface CommunityReport {
  id: string;
  scamType: string;
  sourceChannel: string;
  description: string;
  reportedTarget: string;
  state: string;
  lossAmount?: number;
  reportedAt: string;
  upvotes: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}

export interface ComplaintData {
  complaintText: string;
  applicableSections: string;
  evidenceChecklist: string[];
  portalUrl: string;
  helpline: string;
}
