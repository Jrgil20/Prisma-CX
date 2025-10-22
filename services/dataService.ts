/**
 * Servicio híbrido de datos que combina datos estáticos con Supabase
 * Permite alternar entre fuentes de datos según configuración
 */

import { Case, Customer, CaseAnalysis } from '../types';

// Configuración para determinar qué fuente de datos usar
const USE_STATIC_DATA = import.meta.env.VITE_USE_STATIC_DATA === 'true';

export interface DataServiceConfig {
  useStaticData: boolean;
  enableSupabaseFallback: boolean;
}

class DataService {
  private config: DataServiceConfig;

  constructor(config: DataServiceConfig = { 
    useStaticData: USE_STATIC_DATA, 
    enableSupabaseFallback: true 
  }) {
    this.config = config;
  }

  /**
   * Obtiene todos los casos, combinando datos estáticos y de Supabase
   */
  async getCases(): Promise<Case[]> {
    try {
      // Importación dinámica para evitar problemas de dependencias circulares
      const { staticDataService } = await import('./staticDataService');
      const { supabaseService } = await import('./supabaseService');
      
      if (this.config.useStaticData) {
        // Usar datos estáticos como fuente principal
        const staticCases = await staticDataService.getCases();
        
        if (this.config.enableSupabaseFallback) {
          // Intentar obtener casos adicionales de Supabase
          try {
            const supabaseCases = await supabaseService.getCases();
            return [...staticCases, ...supabaseCases];
          } catch (error) {
            console.warn('Error obteniendo casos de Supabase, usando solo datos estáticos:', error);
            return staticCases;
          }
        }
        
        return staticCases;
      } else {
        // Usar Supabase como fuente principal
        const supabaseCases = await supabaseService.getCases();
        
        if (this.config.enableSupabaseFallback) {
          // Agregar algunos casos estáticos como fallback
          try {
            const staticCases = await staticDataService.getCases();
            return [...supabaseCases, ...staticCases.slice(0, 5)]; // Solo primeros 5 como fallback
          } catch (error) {
            console.warn('Error obteniendo casos estáticos, usando solo Supabase:', error);
            return supabaseCases;
          }
        }
        
        return supabaseCases;
      }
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
      const { staticDataService } = await import('./staticDataService');
      const { supabaseService } = await import('./supabaseService');
      
      // Buscar primero en la fuente principal
      if (this.config.useStaticData) {
        const staticCase = await staticDataService.getCaseById(id);
        if (staticCase) return staticCase;
        
        if (this.config.enableSupabaseFallback) {
          return await supabaseService.getCaseById(id);
        }
      } else {
        const supabaseCase = await supabaseService.getCaseById(id);
        if (supabaseCase) return supabaseCase;
        
        if (this.config.enableSupabaseFallback) {
          return await staticDataService.getCaseById(id);
        }
      }
      
      return null;
    } catch (error) {
      console.error('Error en getCaseById:', error);
      throw error;
    }
  }

  /**
   * Obtiene todos los clientes
   */
  async getCustomers(): Promise<Customer[]> {
    try {
      const { staticDataService } = await import('./staticDataService');
      const { supabaseService } = await import('./supabaseService');
      
      if (this.config.useStaticData) {
        const staticCustomers = await staticDataService.getCustomers();
        
        if (this.config.enableSupabaseFallback) {
          try {
            const supabaseCustomers = await supabaseService.getCustomers();
            return [...staticCustomers, ...supabaseCustomers];
          } catch (error) {
            console.warn('Error obteniendo clientes de Supabase:', error);
            return staticCustomers;
          }
        }
        
        return staticCustomers;
      } else {
        const supabaseCustomers = await supabaseService.getCustomers();
        
        if (this.config.enableSupabaseFallback) {
          try {
            const staticCustomers = await staticDataService.getCustomers();
            return [...supabaseCustomers, ...staticCustomers.slice(0, 3)];
          } catch (error) {
            console.warn('Error obteniendo clientes estáticos:', error);
            return supabaseCustomers;
          }
        }
        
        return supabaseCustomers;
      }
    } catch (error) {
      console.error('Error en getCustomers:', error);
      throw error;
    }
  }

  /**
   * Crea un nuevo caso (solo en Supabase)
   */
  async createCase(caseData: Omit<Case, 'id'>): Promise<Case> {
    try {
      const { supabaseService } = await import('./supabaseService');
      return await supabaseService.createCase(caseData);
    } catch (error) {
      console.error('Error creando caso:', error);
      throw error;
    }
  }

  /**
   * Actualiza un caso existente (solo en Supabase)
   */
  async updateCase(id: string, updates: Partial<Case>): Promise<Case> {
    try {
      const { supabaseService } = await import('./supabaseService');
      return await supabaseService.updateCase(id, updates);
    } catch (error) {
      console.error('Error actualizando caso:', error);
      throw error;
    }
  }

  /**
   * Obtiene análisis de casos desde Supabase
   */
  async getCaseAnalysis(customerId: string): Promise<CaseAnalysis[]> {
    try {
      const { supabaseService } = await import('./supabaseService');
      return await supabaseService.getCaseAnalysis(customerId);
    } catch (error) {
      console.error('Error obteniendo análisis:', error);
      throw error;
    }
  }

  /**
   * Cambia la configuración del servicio
   */
  updateConfig(newConfig: Partial<DataServiceConfig>): void {
    this.config = { ...this.config, ...newConfig };
  }

  /**
   * Obtiene la configuración actual
   */
  getConfig(): DataServiceConfig {
    return { ...this.config };
  }
}

// Instancia singleton del servicio
export const dataService = new DataService();

// Exportar también la clase para casos especiales
export { DataService };
