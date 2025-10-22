/**
 * Archivo índice para exportar todos los servicios de datos
 * Facilita las importaciones en otros componentes
 */

// Servicio principal híbrido
export { dataService, DataService } from './dataService';

// Servicios específicos
export { supabaseService } from './supabaseService';
export { staticDataService } from './staticDataService';

// Re-exportar tipos relacionados
export type { 
  DataServiceConfig, 
  CaseStatistics,
  SupabaseCliente,
  SupabaseAnalisis,
  SupabaseEventoSLA
} from '../types';
