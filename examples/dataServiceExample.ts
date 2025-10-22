/**
 * Ejemplo de uso del servicio híbrido de datos
 * Muestra cómo usar el servicio en diferentes escenarios
 */

import { dataService } from './services';
import { CaseStatus, Channel } from './types';

// Ejemplo 1: Uso básico - obtener todos los casos
export async function ejemploObtenerCasos() {
  try {
    console.log('Obteniendo todos los casos...');
    const casos = await dataService.getCases();
    console.log(`Se encontraron ${casos.length} casos`);
    
    // Mostrar algunos casos
    casos.slice(0, 3).forEach(caso => {
      console.log(`- Caso ${caso.id}: ${caso.analysis.topic} (${caso.analysis.sentiment})`);
    });
    
    return casos;
  } catch (error) {
    console.error('Error obteniendo casos:', error);
    throw error;
  }
}

// Ejemplo 2: Obtener un caso específico
export async function ejemploObtenerCasoEspecifico(id: string) {
  try {
    console.log(`Obteniendo caso ${id}...`);
    const caso = await dataService.getCaseById(id);
    
    if (caso) {
      console.log(`Caso encontrado: ${caso.analysis.topic}`);
      console.log(`Cliente: ${caso.customer.name}`);
      console.log(`Estado: ${caso.status}`);
      console.log(`SLA: ${caso.slaStatus}`);
    } else {
      console.log('Caso no encontrado');
    }
    
    return caso;
  } catch (error) {
    console.error('Error obteniendo caso específico:', error);
    throw error;
  }
}

// Ejemplo 3: Obtener todos los clientes
export async function ejemploObtenerClientes() {
  try {
    console.log('Obteniendo todos los clientes...');
    const clientes = await dataService.getCustomers();
    console.log(`Se encontraron ${clientes.length} clientes`);
    
    // Mostrar algunos clientes
    clientes.slice(0, 3).forEach(cliente => {
      console.log(`- Cliente ${cliente.id}: ${cliente.name} (${cliente.policyType})`);
    });
    
    return clientes;
  } catch (error) {
    console.error('Error obteniendo clientes:', error);
    throw error;
  }
}

// Ejemplo 4: Crear un nuevo caso
export async function ejemploCrearCaso() {
  try {
    console.log('Creando nuevo caso...');
    
    const nuevoCaso = {
      customer: {
        id: 'nuevo-cliente-1',
        name: 'Juan Pérez',
        policyType: 'Seguro de Salud'
      },
      channel: Channel.Email,
      timestamp: new Date().toISOString(),
      originalFeedback: 'Necesito información sobre mi cobertura dental.',
      analysis: {
        sentiment: 'Neutral' as const,
        topic: 'Consulta sobre cobertura',
        rootCauses: ['Falta de información clara']
      },
      status: CaseStatus.Pending,
      slaStatus: 'A Tiempo' as any,
      customerIdentified: true,
      isCustomer: true,
      surveyScore: 3,
      riskScore: 'Bajo' as any
    };
    
    const casoCreado = await dataService.createCase(nuevoCaso);
    console.log(`Caso creado con ID: ${casoCreado.id}`);
    
    return casoCreado;
  } catch (error) {
    console.error('Error creando caso:', error);
    throw error;
  }
}

// Ejemplo 5: Actualizar un caso existente
export async function ejemploActualizarCaso(id: string) {
  try {
    console.log(`Actualizando caso ${id}...`);
    
    const actualizaciones = {
      status: CaseStatus.InProgress,
      analysis: {
        sentiment: 'Positivo' as const,
        topic: 'Consulta resuelta',
        rootCauses: ['Información proporcionada correctamente']
      }
    };
    
    const casoActualizado = await dataService.updateCase(id, actualizaciones);
    console.log(`Caso actualizado: ${casoActualizado.analysis.topic}`);
    
    return casoActualizado;
  } catch (error) {
    console.error('Error actualizando caso:', error);
    throw error;
  }
}

// Ejemplo 6: Cambiar configuración del servicio
export function ejemploCambiarConfiguracion() {
  console.log('Configuración actual:', dataService.getConfig());
  
  // Cambiar a usar Supabase como fuente principal
  dataService.updateConfig({
    useStaticData: false,
    enableSupabaseFallback: true
  });
  
  console.log('Nueva configuración:', dataService.getConfig());
}

// Ejemplo 7: Manejo de errores y fallbacks
export async function ejemploManejoErrores() {
  try {
    // Intentar obtener casos con configuración que puede fallar
    const casos = await dataService.getCases();
    console.log(`Se obtuvieron ${casos.length} casos (con fallback activado)`);
    
    return casos;
  } catch (error) {
    console.error('Error crítico:', error);
    
    // En caso de error crítico, cambiar a solo datos estáticos
    dataService.updateConfig({
      useStaticData: true,
      enableSupabaseFallback: false
    });
    
    console.log('Cambiado a modo solo datos estáticos');
    
    // Intentar nuevamente
    try {
      const casosFallback = await dataService.getCases();
      console.log(`Fallback exitoso: ${casosFallback.length} casos estáticos`);
      return casosFallback;
    } catch (fallbackError) {
      console.error('Error en fallback:', fallbackError);
      throw fallbackError;
    }
  }
}

// Ejemplo 8: Uso en un componente React (simulado)
export function ejemploUsoEnComponente() {
  return {
    // Hook simulado para obtener casos
    useCases: async () => {
      try {
        const casos = await dataService.getCases();
        return { casos, loading: false, error: null };
      } catch (error) {
        return { casos: [], loading: false, error };
      }
    },
    
    // Hook simulado para obtener un caso específico
    useCase: async (id: string) => {
      try {
        const caso = await dataService.getCaseById(id);
        return { caso, loading: false, error: null };
      } catch (error) {
        return { caso: null, loading: false, error };
      }
    },
    
    // Hook simulado para crear un caso
    useCreateCase: async (caseData: any) => {
      try {
        const nuevoCaso = await dataService.createCase(caseData);
        return { caso: nuevoCaso, loading: false, error: null };
      } catch (error) {
        return { caso: null, loading: false, error };
      }
    }
  };
}

// Función principal para ejecutar todos los ejemplos
export async function ejecutarTodosLosEjemplos() {
  console.log('=== INICIANDO EJEMPLOS DEL SERVICIO HÍBRIDO ===\n');
  
  try {
    // Ejemplo 1: Obtener casos
    await ejemploObtenerCasos();
    console.log('\n---\n');
    
    // Ejemplo 2: Obtener caso específico
    await ejemploObtenerCasoEspecifico('static-case-1');
    console.log('\n---\n');
    
    // Ejemplo 3: Obtener clientes
    await ejemploObtenerClientes();
    console.log('\n---\n');
    
    // Ejemplo 4: Crear caso (solo si Supabase está configurado)
    // await ejemploCrearCaso();
    // console.log('\n---\n');
    
    // Ejemplo 5: Cambiar configuración
    ejemploCambiarConfiguracion();
    console.log('\n---\n');
    
    // Ejemplo 6: Manejo de errores
    await ejemploManejoErrores();
    
    console.log('\n=== EJEMPLOS COMPLETADOS ===');
  } catch (error) {
    console.error('Error ejecutando ejemplos:', error);
  }
}

// Exportar función para uso directo
export default ejecutarTodosLosEjemplos;
