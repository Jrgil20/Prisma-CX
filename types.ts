import React from 'react';

export enum Screen {
  CommandCenter = 'CommandCenter',
  CaseHistory = 'CaseHistory',
  ExecutiveDashboard = 'ExecutiveDashboard',
}

export enum Channel {
  Email = 'Email',
  X = 'X',
  Instagram = 'Instagram',
  Threads = 'Threads',
  NpsSurvey = 'NPS Survey',
  TikTok = 'TikTok',
  Facebook = 'Facebook',
  AppStore = 'App Store',
}

export enum CaseStatus {
  Verified = 'Verificado',
  InProgress = 'En Progreso',
  Pending = 'Pendiente',
  Closed = 'Cerrado',
}

export enum RiskScore {
    Alto = 'Alto',
    Medio = 'Medio',
    Bajo = 'Bajo',
}

export enum SlaStatus {
    OnTime = 'A Tiempo',
    AtRisk = 'En Riesgo',
    Breached = 'Incumplido',
}

export interface RecentCaseSummary {
  id: string;
  topic: string;
  date: string;
}

export interface Customer {
  id: string;
  name: string;
  avatarUrl?: string;
  policyType?: string;
  complaintRecurrence?: string;
  historicalSentiment?: 'Generalmente Positivo' | 'Neutral' | 'Generalmente Negativo';
  recentCases?: RecentCaseSummary[];
}

export interface CaseAnalysis {
  sentiment: 'Positivo' | 'Negativo' | 'Neutral';
  topic: string;
  rootCauses: string[];
}

export interface CaseAction {
  type: string;
  agent: string;
  details: string;
  timestamp: string;
  tool?: string;
  ticketId?: string;
}

export interface CaseVerification {
  rating: number; // 1-5
  comment: string;
}

export interface ProactiveCommunication {
    timestamp: string;
    channel: string;
    content: string;
}

export interface MentionedEntity {
    name: string;
    type: 'clinic' | 'doctor';
}

export interface Case {
  id: string;
  customer: Customer;
  channel: Channel;
  timestamp: string;
  originalFeedback: string;
  analysis: CaseAnalysis;
  status: CaseStatus;
  resolutionTime?: string;
  action?: CaseAction;
  verification?: CaseVerification;
  learning?: string;
  slaStatus?: SlaStatus;
  proactiveCommunication?: ProactiveCommunication;
  // For command center specific cases
  customerIdentified?: boolean;
  isCustomer?: boolean;
  surveyScore?: number;
  riskScore?: RiskScore;
  entities?: MentionedEntity[];
}


export interface Notification {
  id: number;
  title: string;
  message: string;
  icon: React.ElementType;
  channel: Channel;
}