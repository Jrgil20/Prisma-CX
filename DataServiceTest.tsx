/**
 * Componente de prueba para verificar el servicio híbrido
 * Muestra datos estáticos y permite probar la integración con Supabase
 */

import React, { useState, useEffect } from 'react';
import { dataService } from './services';
import { Case, Customer, CaseStatus, Channel } from './types';

const DataServiceTest: React.FC = () => {
  const [cases, setCases] = useState<Case[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [config, setConfig] = useState(dataService.getConfig());

  // Cargar datos al montar el componente
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('🔄 Cargando datos...');
      console.log('📊 Configuración actual:', config);
      
      // Cargar casos y clientes en paralelo
      const [casesData, customersData] = await Promise.all([
        dataService.getCases(),
        dataService.getCustomers()
      ]);
      
      setCases(casesData);
      setCustomers(customersData);
      
      console.log(`✅ Casos cargados: ${casesData.length}`);
      console.log(`✅ Clientes cargados: ${customersData.length}`);
      
      // Mostrar algunos casos en consola
      casesData.slice(0, 3).forEach(caso => {
        console.log(`📋 Caso ${caso.id}: ${caso.analysis.topic} (${caso.analysis.sentiment})`);
      });
      
    } catch (err) {
      console.error('❌ Error cargando datos:', err);
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  const toggleDataSource = () => {
    const newConfig = {
      useStaticData: !config.useStaticData,
      enableSupabaseFallback: true
    };
    
    dataService.updateConfig(newConfig);
    setConfig(newConfig);
    
    console.log('🔄 Configuración cambiada:', newConfig);
    loadData();
  };

  const testCreateCase = async () => {
    try {
      setLoading(true);
      
      const nuevoCaso = await dataService.createCase({
        customer: {
          id: 'test-cliente-' + Date.now(),
          name: 'Cliente de Prueba',
          policyType: 'Seguro de Prueba'
        },
        channel: Channel.Email,
        timestamp: new Date().toISOString(),
        originalFeedback: 'Este es un caso de prueba creado desde el componente.',
        analysis: {
          sentiment: 'Neutral',
          topic: 'Prueba de integración',
          rootCauses: ['Testing del sistema']
        },
        status: CaseStatus.Pending,
        customerIdentified: true,
        isCustomer: true,
        surveyScore: 3,
        riskScore: 'Bajo' as any
      });
      
      console.log('✅ Caso creado:', nuevoCaso);
      alert(`Caso creado exitosamente con ID: ${nuevoCaso.id}`);
      
      // Recargar datos para mostrar el nuevo caso
      loadData();
      
    } catch (err) {
      console.error('❌ Error creando caso:', err);
      alert('Error creando caso: ' + (err instanceof Error ? err.message : 'Error desconocido'));
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: CaseStatus) => {
    switch (status) {
      case CaseStatus.Verified: return 'text-green-600 bg-green-100';
      case CaseStatus.InProgress: return 'text-blue-600 bg-blue-100';
      case CaseStatus.Pending: return 'text-yellow-600 bg-yellow-100';
      case CaseStatus.Closed: return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'Positivo': return 'text-green-600 bg-green-100';
      case 'Negativo': return 'text-red-600 bg-red-100';
      case 'Neutral': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🧪 Prueba del Servicio Híbrido
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-900">📊 Estado Actual</h3>
              <p className="text-blue-700">
                Fuente: {config.useStaticData ? 'Datos Estáticos' : 'Supabase'}
              </p>
              <p className="text-blue-700">
                Fallback: {config.enableSupabaseFallback ? 'Activado' : 'Desactivado'}
              </p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-900">📈 Estadísticas</h3>
              <p className="text-green-700">Casos: {cases.length}</p>
              <p className="text-green-700">Clientes: {customers.length}</p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-900">⚙️ Acciones</h3>
              <div className="space-y-2">
                <button
                  onClick={toggleDataSource}
                  className="w-full bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                >
                  Cambiar Fuente
                </button>
                <button
                  onClick={testCreateCase}
                  className="w-full bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                >
                  Crear Caso
                </button>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <button
              onClick={loadData}
              disabled={loading}
              className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 disabled:opacity-50"
            >
              {loading ? '🔄 Cargando...' : '🔄 Recargar Datos'}
            </button>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <h3 className="text-red-800 font-semibold">❌ Error</h3>
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Cases List */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            📋 Casos ({cases.length})
          </h2>
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mx-auto"></div>
              <p className="mt-2 text-gray-600">Cargando casos...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {cases.map(caso => (
                <div key={caso.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-gray-900 truncate">
                      {caso.analysis.topic}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(caso.status)}`}>
                      {caso.status}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {caso.originalFeedback}
                  </p>
                  
                  <div className="flex justify-between items-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(caso.analysis.sentiment)}`}>
                      {caso.analysis.sentiment}
                    </span>
                    <span className="text-xs text-gray-500">
                      {caso.channel}
                    </span>
                  </div>
                  
                  <div className="mt-2 text-xs text-gray-500">
                    Cliente: {caso.customer.name}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Customers List */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            👥 Clientes ({customers.length})
          </h2>
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mx-auto"></div>
              <p className="mt-2 text-gray-600">Cargando clientes...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {customers.map(cliente => (
                <div key={cliente.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h3 className="font-medium text-gray-900 mb-2">
                    {cliente.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {cliente.policyType}
                  </p>
                  {cliente.historicalSentiment && (
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(cliente.historicalSentiment)}`}>
                      {cliente.historicalSentiment}
                    </span>
                  )}
                  {cliente.recentCases && (
                    <p className="text-xs text-gray-500 mt-2">
                      {cliente.recentCases.length} casos recientes
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Debug Info */}
        <div className="bg-gray-100 rounded-lg p-4 mt-6">
          <h3 className="font-semibold text-gray-900 mb-2">🐛 Información de Debug</h3>
          <div className="text-sm text-gray-700 space-y-1">
            <p>• Configuración: {JSON.stringify(config, null, 2)}</p>
            <p>• Variables de entorno:</p>
            <ul className="ml-4">
              <li>VITE_USE_STATIC_DATA: {import.meta.env.VITE_USE_STATIC_DATA}</li>
              <li>VITE_SUPABASE_URL: {import.meta.env.VITE_SUPABASE_URL ? '✅ Configurado' : '❌ No configurado'}</li>
              <li>VITE_SUPABASE_ANON_KEY: {import.meta.env.VITE_SUPABASE_ANON_KEY ? '✅ Configurado' : '❌ No configurado'}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataServiceTest;
