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

// Tipos específicos para Supabase basados en el esquema de base de datos
export interface SupabaseCliente {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  tipo_poliza?: string;
  canal?: string;
  metadata?: any;
  created_at: string;
  updated_at: string;
}

export interface SupabaseAnalisis {
  id: number;
  cliente_id: number;
  analisis_completo: boolean;
  sentimiento_general?: string;
  resumen_analitico?: string;
  sentimientos_detallados?: any[];
  diagnostico?: {
    causasRaiz?: string[];
    sugerenciaDeAccion?: string;
  };
  created_at: string;
  updated_at: string;
}

export interface SupabaseEventoSLA {
  id: number;
  cliente_id: number;
  evento_id?: number;
  tipo_evento?: string;
  estatus_evento?: string;
  descripcion_evento?: string;
  fecha_inicio?: string;
  fecha_fin?: string;
  estado_sla?: string;
  accion_recomendada?: string;
  mensaje_escalamiento?: string;
  esta_cerrado: boolean;
  requiere_escalamiento: boolean;
  created_at: string;
  updated_at: string;
}

// Tipos para configuración del servicio de datos
export interface DataServiceConfig {
  useStaticData: boolean;
  enableSupabaseFallback: boolean;
}

// Tipos para estadísticas
export interface CaseStatistics {
  totalCases: number;
  casesByStatus: Record<CaseStatus, number>;
  casesBySentiment: Record<string, number>;
  casesByChannel: Record<Channel, number>;
  averageSurveyScore: number;
  highRiskCases: number;
  breachedSLACases: number;
}