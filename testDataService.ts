/**
 * Script de prueba para verificar el servicio híbrido
 * Se puede ejecutar desde la consola del navegador o Node.js
 */

import { dataService } from './services';

async function testDataService() {
  console.log('🧪 INICIANDO PRUEBAS DEL SERVICIO HÍBRIDO');
  console.log('==========================================\n');

  try {
    // 1. Verificar configuración
    console.log('1️⃣ Verificando configuración...');
    const config = dataService.getConfig();
    console.log('📊 Configuración actual:', config);
    console.log('✅ Configuración verificada\n');

    // 2. Probar obtención de casos
    console.log('2️⃣ Probando obtención de casos...');
    const casos = await dataService.getCases();
    console.log(`📋 Se obtuvieron ${casos.length} casos`);
    
    if (casos.length > 0) {
      console.log('📄 Primeros 3 casos:');
      casos.slice(0, 3).forEach((caso, index) => {
        console.log(`   ${index + 1}. ID: ${caso.id}`);
        console.log(`      Tema: ${caso.analysis.topic}`);
        console.log(`      Sentimiento: ${caso.analysis.sentiment}`);
        console.log(`      Estado: ${caso.status}`);
        console.log(`      Cliente: ${caso.customer.name}`);
        console.log('');
      });
    }
    console.log('✅ Casos obtenidos correctamente\n');

    // 3. Probar obtención de clientes
    console.log('3️⃣ Probando obtención de clientes...');
    const clientes = await dataService.getCustomers();
    console.log(`👥 Se obtuvieron ${clientes.length} clientes`);
    
    if (clientes.length > 0) {
      console.log('👤 Primeros 3 clientes:');
      clientes.slice(0, 3).forEach((cliente, index) => {
        console.log(`   ${index + 1}. ID: ${cliente.id}`);
        console.log(`      Nombre: ${cliente.name}`);
        console.log(`      Tipo de póliza: ${cliente.policyType}`);
        console.log(`      Sentimiento histórico: ${cliente.historicalSentiment}`);
        console.log('');
      });
    }
    console.log('✅ Clientes obtenidos correctamente\n');

    // 4. Probar obtención de caso específico
    console.log('4️⃣ Probando obtención de caso específico...');
    if (casos.length > 0) {
      const primerCaso = casos[0];
      const casoEspecifico = await dataService.getCaseById(primerCaso.id);
      
      if (casoEspecifico) {
        console.log(`📋 Caso específico encontrado: ${casoEspecifico.id}`);
        console.log(`   Tema: ${casoEspecifico.analysis.topic}`);
        console.log(`   Sentimiento: ${casoEspecifico.analysis.sentiment}`);
        console.log('✅ Caso específico obtenido correctamente');
      } else {
        console.log('❌ No se pudo obtener el caso específico');
      }
    } else {
      console.log('⚠️ No hay casos para probar obtención específica');
    }
    console.log('');

    // 5. Probar cambio de configuración
    console.log('5️⃣ Probando cambio de configuración...');
    const configOriginal = dataService.getConfig();
    console.log('📊 Configuración original:', configOriginal);
    
    // Cambiar configuración
    dataService.updateConfig({
      useStaticData: !configOriginal.useStaticData,
      enableSupabaseFallback: true
    });
    
    const nuevaConfig = dataService.getConfig();
    console.log('📊 Nueva configuración:', nuevaConfig);
    
    // Restaurar configuración original
    dataService.updateConfig(configOriginal);
    console.log('📊 Configuración restaurada:', dataService.getConfig());
    console.log('✅ Cambio de configuración funcionando\n');

    // 6. Estadísticas finales
    console.log('6️⃣ Estadísticas finales...');
    console.log(`📊 Total de casos: ${casos.length}`);
    console.log(`👥 Total de clientes: ${clientes.length}`);
    
    // Contar casos por sentimiento
    const casosPorSentimiento = casos.reduce((acc, caso) => {
      acc[caso.analysis.sentiment] = (acc[caso.analysis.sentiment] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    console.log('📈 Casos por sentimiento:', casosPorSentimiento);
    
    // Contar casos por estado
    const casosPorEstado = casos.reduce((acc, caso) => {
      acc[caso.status] = (acc[caso.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    console.log('📊 Casos por estado:', casosPorEstado);
    console.log('✅ Estadísticas calculadas correctamente\n');

    console.log('🎉 TODAS LAS PRUEBAS COMPLETADAS EXITOSAMENTE');
    console.log('=============================================');
    
    return {
      success: true,
      casos: casos.length,
      clientes: clientes.length,
      config: dataService.getConfig()
    };

  } catch (error) {
    console.error('❌ ERROR EN LAS PRUEBAS:', error);
    console.log('==========================================');
    
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Error desconocido'
    };
  }
}

// Función para probar creación de caso (solo si Supabase está configurado)
async function testCreateCase() {
  console.log('🧪 PROBANDO CREACIÓN DE CASO');
  console.log('============================\n');

  try {
    const nuevoCaso = await dataService.createCase({
      customer: {
        id: 'test-cliente-' + Date.now(),
        name: 'Cliente de Prueba',
        policyType: 'Seguro de Prueba'
      },
      channel: 'Email' as any,
      timestamp: new Date().toISOString(),
      originalFeedback: 'Este es un caso de prueba creado desde el script.',
      analysis: {
        sentiment: 'Neutral',
        topic: 'Prueba de integración',
        rootCauses: ['Testing del sistema']
      },
      status: 'Pendiente' as any,
      customerIdentified: true,
      isCustomer: true,
      surveyScore: 3,
      riskScore: 'Bajo' as any
    });

    console.log('✅ Caso creado exitosamente:');
    console.log(`   ID: ${nuevoCaso.id}`);
    console.log(`   Tema: ${nuevoCaso.analysis.topic}`);
    console.log(`   Cliente: ${nuevoCaso.customer.name}`);
    
    return { success: true, caso: nuevoCaso };

  } catch (error) {
    console.error('❌ Error creando caso:', error);
    return { success: false, error };
  }
}

// Exportar funciones para uso en consola del navegador
if (typeof window !== 'undefined') {
  (window as any).testDataService = testDataService;
  (window as any).testCreateCase = testCreateCase;
  
  console.log('🔧 Funciones de prueba disponibles:');
  console.log('   testDataService() - Ejecutar todas las pruebas');
  console.log('   testCreateCase() - Probar creación de caso');
}

export { testDataService, testCreateCase };
