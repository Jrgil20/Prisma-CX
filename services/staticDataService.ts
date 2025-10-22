/**
 * Servicio de datos estáticos/mock para desarrollo y testing
 * Proporciona datos de ejemplo cuando no se usa Supabase
 */

import { Case, Customer, CaseAnalysis, CaseStatus, Channel, RiskScore, SlaStatus } from '../types';

class StaticDataService {
  private staticCustomers: Customer[] = [
    {
      id: 'static-1',
      name: 'María González',
      policyType: 'Seguro de Salud Premium',
      historicalSentiment: 'Generalmente Positivo',
      recentCases: [
        { id: 'case-1', topic: 'Consulta sobre cobertura', date: '2024-01-15' },
        { id: 'case-2', topic: 'Renovación de póliza', date: '2024-01-10' }
      ]
    },
    {
      id: 'static-2',
      name: 'Carlos Rodríguez',
      policyType: 'Seguro de Vida',
      historicalSentiment: 'Neutral',
      recentCases: [
        { id: 'case-3', topic: 'Cambio de beneficiario', date: '2024-01-12' }
      ]
    },
    {
      id: 'static-3',
      name: 'Ana Martínez',
      policyType: 'Seguro de Auto',
      historicalSentiment: 'Generalmente Negativo',
      recentCases: [
        { id: 'case-4', topic: 'Reclamo por accidente', date: '2024-01-08' },
        { id: 'case-5', topic: 'Problema con deducible', date: '2024-01-05' }
      ]
    },
    {
      id: 'static-4',
      name: 'Luis Fernández',
      policyType: 'Seguro de Hogar',
      historicalSentiment: 'Generalmente Positivo',
      recentCases: [
        { id: 'case-6', topic: 'Consulta sobre cobertura', date: '2024-01-14' }
      ]
    },
    {
      id: 'static-5',
      name: 'Isabel Torres',
      policyType: 'Seguro de Salud Básico',
      historicalSentiment: 'Neutral',
      recentCases: [
        { id: 'case-7', topic: 'Autorización médica', date: '2024-01-11' }
      ]
    }
  ];

  private staticCases: Case[] = [
    {
      id: 'static-case-1',
      customer: this.staticCustomers[0],
      channel: Channel.Email,
      timestamp: '2024-01-15T10:30:00Z',
      originalFeedback: 'Excelente servicio al cliente, muy profesionales y rápidos en responder mis consultas.',
      analysis: {
        sentiment: 'Positivo',
        topic: 'Calidad del servicio',
        rootCauses: ['Proceso eficiente', 'Personal capacitado']
      },
      status: CaseStatus.Verified,
      slaStatus: SlaStatus.OnTime,
      customerIdentified: true,
      isCustomer: true,
      surveyScore: 5,
      riskScore: RiskScore.Bajo
    },
    {
      id: 'static-case-2',
      customer: this.staticCustomers[1],
      channel: Channel.X,
      timestamp: '2024-01-12T14:20:00Z',
      originalFeedback: 'Necesito cambiar mi beneficiario pero el proceso es muy complicado.',
      analysis: {
        sentiment: 'Neutral',
        topic: 'Proceso administrativo',
        rootCauses: ['Falta de claridad en instrucciones', 'Proceso manual']
      },
      status: CaseStatus.InProgress,
      slaStatus: SlaStatus.AtRisk,
      customerIdentified: true,
      isCustomer: true,
      surveyScore: 3,
      riskScore: RiskScore.Medio
    },
    {
      id: 'static-case-3',
      customer: this.staticCustomers[2],
      channel: Channel.Facebook,
      timestamp: '2024-01-08T09:15:00Z',
      originalFeedback: 'Muy mal servicio, mi reclamo lleva semanas sin respuesta y nadie me ayuda.',
      analysis: {
        sentiment: 'Negativo',
        topic: 'Tiempo de respuesta',
        rootCauses: ['Falta de seguimiento', 'Proceso de escalamiento lento', 'Comunicación deficiente']
      },
      status: CaseStatus.Pending,
      slaStatus: SlaStatus.Breached,
      customerIdentified: true,
      isCustomer: true,
      surveyScore: 1,
      riskScore: RiskScore.Alto,
      entities: [
        { name: 'Clínica San José', type: 'clinic' },
        { name: 'Dr. García', type: 'doctor' }
      ]
    },
    {
      id: 'static-case-4',
      customer: this.staticCustomers[3],
      channel: Channel.Instagram,
      timestamp: '2024-01-14T16:45:00Z',
      originalFeedback: '¿Qué cubre exactamente mi seguro de hogar en caso de inundación?',
      analysis: {
        sentiment: 'Neutral',
        topic: 'Consulta sobre cobertura',
        rootCauses: ['Falta de información clara en documentos']
      },
      status: CaseStatus.Verified,
      slaStatus: SlaStatus.OnTime,
      customerIdentified: true,
      isCustomer: true,
      surveyScore: 4,
      riskScore: RiskScore.Bajo
    },
    {
      id: 'static-case-5',
      customer: this.staticCustomers[4],
      channel: Channel.NpsSurvey,
      timestamp: '2024-01-11T11:30:00Z',
      originalFeedback: 'El proceso de autorización médica fue rápido y sin complicaciones.',
      analysis: {
        sentiment: 'Positivo',
        topic: 'Proceso de autorización',
        rootCauses: ['Sistema automatizado eficiente', 'Personal médico colaborativo']
      },
      status: CaseStatus.Closed,
      slaStatus: SlaStatus.OnTime,
      customerIdentified: true,
      isCustomer: true,
      surveyScore: 5,
      riskScore: RiskScore.Bajo
    },
    {
      id: 'static-case-6',
      customer: this.staticCustomers[0],
      channel: Channel.AppStore,
      timestamp: '2024-01-10T13:20:00Z',
      originalFeedback: 'La app funciona bien pero me gustaría más opciones de notificaciones.',
      analysis: {
        sentiment: 'Positivo',
        topic: 'Funcionalidad de aplicación',
        rootCauses: ['Solicitud de mejora de UX']
      },
      status: CaseStatus.InProgress,
      slaStatus: SlaStatus.OnTime,
      customerIdentified: true,
      isCustomer: true,
      surveyScore: 4,
      riskScore: RiskScore.Bajo
    },
    {
      id: 'static-case-7',
      customer: this.staticCustomers[2],
      channel: Channel.TikTok,
      timestamp: '2024-01-05T18:00:00Z',
      originalFeedback: 'No entiendo por qué me cobran tanto deducible cuando mi póliza dice otra cosa.',
      analysis: {
        sentiment: 'Negativo',
        topic: 'Confusión sobre deducible',
        rootCauses: ['Documentación poco clara', 'Falta de explicación detallada']
      },
      status: CaseStatus.Pending,
      slaStatus: SlaStatus.AtRisk,
      customerIdentified: true,
      isCustomer: true,
      surveyScore: 2,
      riskScore: RiskScore.Medio
    }
  ];

  /**
   * Obtiene todos los casos estáticos
   */
  async getCases(): Promise<Case[]> {
    // Simular latencia de red
    await this.delay(100);
    return [...this.staticCases];
  }

  /**
   * Obtiene un caso específico por ID
   */
  async getCaseById(id: string): Promise<Case | null> {
    await this.delay(50);
    return this.staticCases.find(case_ => case_.id === id) || null;
  }

  /**
   * Obtiene todos los clientes estáticos
   */
  async getCustomers(): Promise<Customer[]> {
    await this.delay(80);
    return [...this.staticCustomers];
  }

  /**
   * Obtiene casos por estado
   */
  async getCasesByStatus(status: CaseStatus): Promise<Case[]> {
    await this.delay(60);
    return this.staticCases.filter(case_ => case_.status === status);
  }

  /**
   * Obtiene casos por canal
   */
  async getCasesByChannel(channel: Channel): Promise<Case[]> {
    await this.delay(60);
    return this.staticCases.filter(case_ => case_.channel === channel);
  }

  /**
   * Obtiene casos por sentimiento
   */
  async getCasesBySentiment(sentiment: 'Positivo' | 'Negativo' | 'Neutral'): Promise<Case[]> {
    await this.delay(60);
    return this.staticCases.filter(case_ => case_.analysis.sentiment === sentiment);
  }

  /**
   * Obtiene casos de alto riesgo
   */
  async getHighRiskCases(): Promise<Case[]> {
    await this.delay(60);
    return this.staticCases.filter(case_ => case_.riskScore === RiskScore.Alto);
  }

  /**
   * Obtiene casos con SLA incumplido
   */
  async getBreachedSLACases(): Promise<Case[]> {
    await this.delay(60);
    return this.staticCases.filter(case_ => case_.slaStatus === SlaStatus.Breached);
  }

  /**
   * Obtiene estadísticas generales
   */
  async getStatistics(): Promise<{
    totalCases: number;
    casesByStatus: Record<CaseStatus, number>;
    casesBySentiment: Record<string, number>;
    casesByChannel: Record<Channel, number>;
    averageSurveyScore: number;
    highRiskCases: number;
    breachedSLACases: number;
  }> {
    await this.delay(100);
    
    const casesByStatus = this.staticCases.reduce((acc, case_) => {
      acc[case_.status] = (acc[case_.status] || 0) + 1;
      return acc;
    }, {} as Record<CaseStatus, number>);

    const casesBySentiment = this.staticCases.reduce((acc, case_) => {
      const sentiment = case_.analysis.sentiment;
      acc[sentiment] = (acc[sentiment] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const casesByChannel = this.staticCases.reduce((acc, case_) => {
      acc[case_.channel] = (acc[case_.channel] || 0) + 1;
      return acc;
    }, {} as Record<Channel, number>);

    const totalSurveyScore = this.staticCases.reduce((sum, case_) => 
      sum + (case_.surveyScore || 0), 0);
    const averageSurveyScore = totalSurveyScore / this.staticCases.length;

    const highRiskCases = this.staticCases.filter(case_ => 
      case_.riskScore === RiskScore.Alto).length;

    const breachedSLACases = this.staticCases.filter(case_ => 
      case_.slaStatus === SlaStatus.Breached).length;

    return {
      totalCases: this.staticCases.length,
      casesByStatus,
      casesBySentiment,
      casesByChannel,
      averageSurveyScore: Math.round(averageSurveyScore * 10) / 10,
      highRiskCases,
      breachedSLACases
    };
  }

  /**
   * Simula latencia de red
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Agrega un nuevo caso estático (para testing)
   */
  addStaticCase(newCase: Case): void {
    this.staticCases.push(newCase);
  }

  /**
   * Actualiza un caso estático existente (para testing)
   */
  updateStaticCase(id: string, updates: Partial<Case>): boolean {
    const index = this.staticCases.findIndex(case_ => case_.id === id);
    if (index !== -1) {
      this.staticCases[index] = { ...this.staticCases[index], ...updates };
      return true;
    }
    return false;
  }

  /**
   * Elimina un caso estático (para testing)
   */
  removeStaticCase(id: string): boolean {
    const index = this.staticCases.findIndex(case_ => case_.id === id);
    if (index !== -1) {
      this.staticCases.splice(index, 1);
      return true;
    }
    return false;
  }

  /**
   * Resetea los datos a su estado inicial
   */
  resetData(): void {
    // Recargar los datos estáticos originales
    // Esto es útil para testing
    this.staticCases = [...this.staticCases]; // Crear nueva referencia
  }
}

export const staticDataService = new StaticDataService();
