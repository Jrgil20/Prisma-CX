/**
 * Servicio para operaciones específicas de Supabase
 * Maneja la comunicación directa con la base de datos
 */

import supabase from '../supabaseClient';
import { Case, Customer, CaseAnalysis, CaseStatus, Channel, RiskScore, SlaStatus } from '../types';

// Tipos específicos para Supabase basados en tu esquema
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

class SupabaseService {
  /**
   * Convierte un cliente de Supabase al formato de la aplicación
   */
  private mapSupabaseClienteToCustomer(cliente: SupabaseCliente): Customer {
    return {
      id: cliente.id.toString(),
      name: `${cliente.nombre} ${cliente.apellido}`,
      policyType: cliente.tipo_poliza,
      // Mapear otros campos según sea necesario
    };
  }

  /**
   * Convierte un análisis de Supabase al formato de la aplicación
   */
  private mapSupabaseAnalisisToCaseAnalysis(analisis: SupabaseAnalisis): CaseAnalysis {
    return {
      sentiment: this.mapSentimentToEnum(analisis.sentimiento_general),
      topic: analisis.resumen_analitico || 'Sin tema específico',
      rootCauses: analisis.diagnostico?.causasRaiz || [],
    };
  }

  /**
   * Mapea el sentimiento de string a enum
   */
  private mapSentimentToEnum(sentimiento?: string): 'Positivo' | 'Negativo' | 'Neutral' {
    if (!sentimiento) return 'Neutral';
    
    const lowerSentimiento = sentimiento.toLowerCase();
    if (lowerSentimiento.includes('positivo')) return 'Positivo';
    if (lowerSentimiento.includes('negativo')) return 'Negativo';
    return 'Neutral';
  }

  /**
   * Mapea el estado SLA de string a enum
   */
  private mapSlaStatusToEnum(estado?: string): SlaStatus {
    if (!estado) return SlaStatus.OnTime;
    
    const lowerEstado = estado.toLowerCase();
    if (lowerEstado.includes('riesgo')) return SlaStatus.AtRisk;
    if (lowerEstado.includes('incumplido')) return SlaStatus.Breached;
    return SlaStatus.OnTime;
  }

  /**
   * Obtiene todos los casos desde Supabase
   */
  async getCases(): Promise<Case[]> {
    try {
      // Obtener clientes con sus análisis y eventos SLA
      const { data: clientes, error: clientesError } = await supabase
        .from('clientes')
        .select(`
          *,
          analisis (*),
          eventos_sla (*)
        `);

      if (clientesError) {
        throw new Error(`Error obteniendo clientes: ${clientesError.message}`);
      }

      if (!clientes) return [];

      // Convertir a formato de la aplicación
      const cases: Case[] = [];

      for (const cliente of clientes) {
        // Crear un caso por cada análisis
        if (cliente.analisis && cliente.analisis.length > 0) {
          for (const analisis of cliente.analisis) {
            const customer = this.mapSupabaseClienteToCustomer(cliente);
            const analysis = this.mapSupabaseAnalisisToCaseAnalysis(analisis);

            // Buscar eventos SLA relacionados
            const eventosSLA = cliente.eventos_sla || [];
            const eventoPrincipal = eventosSLA.find(e => e.cliente_id === cliente.id);

            const caseData: Case = {
              id: `supabase-${analisis.id}`,
              customer,
              channel: this.mapCanalToChannel(cliente.canal),
              timestamp: analisis.created_at,
              originalFeedback: analisis.resumen_analitico || 'Sin feedback específico',
              analysis,
              status: this.mapEstatusToCaseStatus(eventoPrincipal?.estatus_evento),
              slaStatus: this.mapSlaStatusToEnum(eventoPrincipal?.estado_sla),
              // Agregar otros campos según sea necesario
            };

            cases.push(caseData);
          }
        } else {
          // Si no hay análisis, crear un caso básico
          const customer = this.mapSupabaseClienteToCustomer(cliente);
          const caseData: Case = {
            id: `supabase-cliente-${cliente.id}`,
            customer,
            channel: this.mapCanalToChannel(cliente.canal),
            timestamp: cliente.created_at,
            originalFeedback: 'Cliente sin análisis específico',
            analysis: {
              sentiment: 'Neutral',
              topic: 'Sin análisis',
              rootCauses: [],
            },
            status: CaseStatus.Pending,
          };

          cases.push(caseData);
        }
      }

      return cases;
    } catch (error) {
      console.error('Error en getCases:', error);
      throw error;
    }
  }

  /**
   * Obtiene un caso específico por ID
   */
  async getCaseById(id: string): Promise<Case | null> {
    try {
      // Si el ID contiene 'supabase-', extraer el ID del análisis
      if (id.startsWith('supabase-')) {
        const analisisId = parseInt(id.replace('supabase-', ''));
        
        const { data: analisis, error } = await supabase
          .from('analisis')
          .select(`
            *,
            clientes (*)
          `)
          .eq('id', analisisId)
          .single();

        if (error) {
          console.error('Error obteniendo análisis:', error);
          return null;
        }

        if (!analisis) return null;

        const customer = this.mapSupabaseClienteToCustomer(analisis.clientes);
        const analysis = this.mapSupabaseAnalisisToCaseAnalysis(analisis);

        return {
          id: `supabase-${analisis.id}`,
          customer,
          channel: this.mapCanalToChannel(analisis.clientes.canal),
          timestamp: analisis.created_at,
          originalFeedback: analisis.resumen_analitico || 'Sin feedback específico',
          analysis,
          status: CaseStatus.Pending, // Mapear según sea necesario
        };
      }

      return null;
    } catch (error) {
      console.error('Error en getCaseById:', error);
      throw error;
    }
  }

  /**
   * Obtiene todos los clientes desde Supabase
   */
  async getCustomers(): Promise<Customer[]> {
    try {
      const { data: clientes, error } = await supabase
        .from('clientes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw new Error(`Error obteniendo clientes: ${error.message}`);
      }

      if (!clientes) return [];

      return clientes.map(cliente => this.mapSupabaseClienteToCustomer(cliente));
    } catch (error) {
      console.error('Error en getCustomers:', error);
      throw error;
    }
  }

  /**
   * Crea un nuevo caso en Supabase
   */
  async createCase(caseData: Omit<Case, 'id'>): Promise<Case> {
    try {
      // Primero crear o encontrar el cliente
      const clienteId = await this.findOrCreateCliente(caseData.customer);

      // Crear el análisis
      const analisisData = {
        cliente_id: clienteId,
        analisis_completo: true,
        sentimiento_general: this.mapSentimentToString(caseData.analysis.sentiment),
        resumen_analitico: caseData.originalFeedback,
        sentimientos_detallados: [],
        diagnostico: {
          causasRaiz: caseData.analysis.rootCauses,
          sugerenciaDeAccion: 'Acción recomendada por el sistema',
        },
      };

      const { data: analisis, error: analisisError } = await supabase
        .from('analisis')
        .insert(analisisData)
        .select()
        .single();

      if (analisisError) {
        throw new Error(`Error creando análisis: ${analisisError.message}`);
      }

      // Crear evento SLA si es necesario
      if (caseData.slaStatus) {
        await this.createEventoSLA(clienteId, caseData);
      }

      // Retornar el caso creado
      return {
        ...caseData,
        id: `supabase-${analisis.id}`,
      };
    } catch (error) {
      console.error('Error en createCase:', error);
      throw error;
    }
  }

  /**
   * Actualiza un caso existente
   */
  async updateCase(id: string, updates: Partial<Case>): Promise<Case> {
    try {
      if (!id.startsWith('supabase-')) {
        throw new Error('Solo se pueden actualizar casos de Supabase');
      }

      const analisisId = parseInt(id.replace('supabase-', ''));
      
      // Actualizar análisis
      const analisisUpdates: any = {};
      if (updates.analysis) {
        analisisUpdates.sentimiento_general = this.mapSentimentToString(updates.analysis.sentiment);
        analisisUpdates.resumen_analitico = updates.originalFeedback;
        if (updates.analysis.rootCauses) {
          analisisUpdates.diagnostico = {
            causasRaiz: updates.analysis.rootCauses,
            sugerenciaDeAccion: 'Acción actualizada',
          };
        }
      }

      const { error: analisisError } = await supabase
        .from('analisis')
        .update(analisisUpdates)
        .eq('id', analisisId);

      if (analisisError) {
        throw new Error(`Error actualizando análisis: ${analisisError.message}`);
      }

      // Obtener el caso actualizado
      const updatedCase = await this.getCaseById(id);
      if (!updatedCase) {
        throw new Error('No se pudo obtener el caso actualizado');
      }

      return updatedCase;
    } catch (error) {
      console.error('Error en updateCase:', error);
      throw error;
    }
  }

  /**
   * Obtiene análisis de casos para un cliente específico
   */
  async getCaseAnalysis(customerId: string): Promise<CaseAnalysis[]> {
    try {
      const { data: analisis, error } = await supabase
        .from('analisis')
        .select('*')
        .eq('cliente_id', parseInt(customerId))
        .order('created_at', { ascending: false });

      if (error) {
        throw new Error(`Error obteniendo análisis: ${error.message}`);
      }

      if (!analisis) return [];

      return analisis.map(a => this.mapSupabaseAnalisisToCaseAnalysis(a));
    } catch (error) {
      console.error('Error en getCaseAnalysis:', error);
      throw error;
    }
  }

  // Métodos auxiliares privados
  private async findOrCreateCliente(customer: Customer): Promise<number> {
    // Buscar cliente existente por email
    const email = customer.name.split(' ')[0] + '@ejemplo.com'; // Simplificado
    
    const { data: existingCliente } = await supabase
      .from('clientes')
      .select('id')
      .eq('correo', email)
      .single();

    if (existingCliente) {
      return existingCliente.id;
    }

    // Crear nuevo cliente
    const [nombre, apellido] = customer.name.split(' ');
    const clienteData = {
      nombre: nombre || 'Cliente',
      apellido: apellido || 'Sin Apellido',
      correo: email,
      tipo_poliza: customer.policyType,
      canal: 'Web', // Valor por defecto
    };

    const { data: newCliente, error } = await supabase
      .from('clientes')
      .insert(clienteData)
      .select()
      .single();

    if (error) {
      throw new Error(`Error creando cliente: ${error.message}`);
    }

    return newCliente.id;
  }

  private async createEventoSLA(clienteId: number, caseData: Case): Promise<void> {
    const eventoSlaData = {
      cliente_id: clienteId,
      tipo_evento: 'Análisis de Caso',
      estatus_evento: this.mapCaseStatusToString(caseData.status),
      descripcion_evento: caseData.originalFeedback,
      estado_sla: this.mapSlaStatusToString(caseData.slaStatus),
      esta_cerrado: caseData.status === CaseStatus.Closed,
      requiere_escalamiento: caseData.slaStatus === SlaStatus.Breached,
    };

    const { error } = await supabase
      .from('eventos_sla')
      .insert(eventoSlaData);

    if (error) {
      console.warn('Error creando evento SLA:', error);
    }
  }

  private mapCanalToChannel(canal?: string): Channel {
    if (!canal) return Channel.Email;
    
    const lowerCanal = canal.toLowerCase();
    if (lowerCanal.includes('email')) return Channel.Email;
    if (lowerCanal.includes('x') || lowerCanal.includes('twitter')) return Channel.X;
    if (lowerCanal.includes('instagram')) return Channel.Instagram;
    if (lowerCanal.includes('facebook')) return Channel.Facebook;
    if (lowerCanal.includes('tiktok')) return Channel.TikTok;
    if (lowerCanal.includes('threads')) return Channel.Threads;
    if (lowerCanal.includes('nps')) return Channel.NpsSurvey;
    if (lowerCanal.includes('app')) return Channel.AppStore;
    
    return Channel.Email;
  }

  private mapEstatusToCaseStatus(estatus?: string): CaseStatus {
    if (!estatus) return CaseStatus.Pending;
    
    const lowerEstatus = estatus.toLowerCase();
    if (lowerEstatus.includes('verificado')) return CaseStatus.Verified;
    if (lowerEstatus.includes('progreso')) return CaseStatus.InProgress;
    if (lowerEstatus.includes('cerrado')) return CaseStatus.Closed;
    return CaseStatus.Pending;
  }

  private mapSentimentToString(sentiment: 'Positivo' | 'Negativo' | 'Neutral'): string {
    return sentiment;
  }

  private mapSlaStatusToString(slaStatus?: SlaStatus): string {
    if (!slaStatus) return 'A Tiempo';
    
    switch (slaStatus) {
      case SlaStatus.OnTime: return 'A Tiempo';
      case SlaStatus.AtRisk: return 'En Riesgo';
      case SlaStatus.Breached: return 'Incumplido';
      default: return 'A Tiempo';
    }
  }

  private mapCaseStatusToString(status: CaseStatus): string {
    switch (status) {
      case CaseStatus.Verified: return 'Verificado';
      case CaseStatus.InProgress: return 'En Progreso';
      case CaseStatus.Pending: return 'Pendiente';
      case CaseStatus.Closed: return 'Cerrado';
      default: return 'Pendiente';
    }
  }
}

export const supabaseService = new SupabaseService();
