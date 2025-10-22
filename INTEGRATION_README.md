# Integración Híbrida de Datos - Prisma CX

## Descripción

Esta integración permite combinar datos estáticos (mock) con datos reales de Supabase, proporcionando flexibilidad para desarrollo, testing y producción.

## Estructura del Proyecto

```
📁 services/
  ├── 📄 dataService.ts          # Servicio principal híbrido
  ├── 📄 supabaseService.ts      # Operaciones específicas de Supabase
  ├── 📄 staticDataService.ts    # Datos estáticos/mock
  └── 📄 index.ts               # Exportaciones centralizadas

📁 examples/
  └── 📄 dataServiceExample.ts   # Ejemplos de uso

📄 types.ts                     # Tipos TypeScript actualizados
📄 env.example                  # Variables de entorno de ejemplo
```

## Configuración

### 1. Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# Configuración de Supabase
VITE_SUPABASE_URL=tu_url_de_supabase_aqui
VITE_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase_aqui

# Configuración del servicio de datos
VITE_USE_STATIC_DATA=true  # true = datos estáticos, false = Supabase
```

### 2. Base de Datos Supabase

Ejecuta el script `bd.sql` en tu proyecto de Supabase para crear las tablas:

- `clientes` - Información de clientes
- `analisis` - Análisis de casos y sentimientos
- `eventos_sla` - Eventos y seguimiento de SLA

## Uso del Servicio Híbrido

### Importación Básica

```typescript
import { dataService } from './services';
```

### Obtener Todos los Casos

```typescript
const casos = await dataService.getCases();
console.log(`Se encontraron ${casos.length} casos`);
```

### Obtener un Caso Específico

```typescript
const caso = await dataService.getCaseById('static-case-1');
if (caso) {
  console.log(`Caso: ${caso.analysis.topic}`);
}
```

### Obtener Todos los Clientes

```typescript
const clientes = await dataService.getCustomers();
console.log(`Se encontraron ${clientes.length} clientes`);
```

### Crear un Nuevo Caso

```typescript
const nuevoCaso = await dataService.createCase({
  customer: {
    id: 'cliente-1',
    name: 'Juan Pérez',
    policyType: 'Seguro de Salud'
  },
  channel: Channel.Email,
  timestamp: new Date().toISOString(),
  originalFeedback: 'Consulta sobre cobertura',
  analysis: {
    sentiment: 'Neutral',
    topic: 'Consulta general',
    rootCauses: ['Falta de información']
  },
  status: CaseStatus.Pending
});
```

### Actualizar un Caso Existente

```typescript
const casoActualizado = await dataService.updateCase('caso-id', {
  status: CaseStatus.InProgress,
  analysis: {
    sentiment: 'Positivo',
    topic: 'Consulta resuelta',
    rootCauses: ['Información proporcionada']
  }
});
```

### Cambiar Configuración del Servicio

```typescript
// Cambiar a usar Supabase como fuente principal
dataService.updateConfig({
  useStaticData: false,
  enableSupabaseFallback: true
});

// Ver configuración actual
console.log(dataService.getConfig());
```

## Modos de Operación

### 1. Modo Datos Estáticos (Desarrollo)

```env
VITE_USE_STATIC_DATA=true
```

- Usa datos mock para desarrollo rápido
- No requiere conexión a Supabase
- Ideal para testing y prototipado

### 2. Modo Supabase (Producción)

```env
VITE_USE_STATIC_DATA=false
```

- Usa Supabase como fuente principal
- Datos reales y persistentes
- Ideal para producción

### 3. Modo Híbrido (Recomendado)

```env
VITE_USE_STATIC_DATA=true  # o false
```

Con `enableSupabaseFallback: true`:
- Combina ambas fuentes de datos
- Fallback automático en caso de error
- Máxima flexibilidad

## Servicios Específicos

### SupabaseService

Operaciones directas con Supabase:

```typescript
import { supabaseService } from './services';

// Obtener análisis específicos
const analisis = await supabaseService.getCaseAnalysis('cliente-id');
```

### StaticDataService

Datos estáticos para desarrollo:

```typescript
import { staticDataService } from './services';

// Obtener casos por estado
const casosPendientes = await staticDataService.getCasesByStatus(CaseStatus.Pending);

// Obtener estadísticas
const stats = await staticDataService.getStatistics();
```

## Tipos TypeScript

### Tipos Principales

```typescript
import { 
  Case, 
  Customer, 
  CaseAnalysis,
  CaseStatus,
  Channel,
  RiskScore,
  SlaStatus 
} from './types';
```

### Tipos de Supabase

```typescript
import { 
  SupabaseCliente,
  SupabaseAnalisis,
  SupabaseEventoSLA 
} from './types';
```

### Tipos de Configuración

```typescript
import { 
  DataServiceConfig,
  CaseStatistics 
} from './types';
```

## Manejo de Errores

El servicio incluye manejo robusto de errores:

```typescript
try {
  const casos = await dataService.getCases();
} catch (error) {
  console.error('Error obteniendo casos:', error);
  
  // El servicio automáticamente intentará fallback
  // si está configurado
}
```

## Ejemplos Completos

Ver `examples/dataServiceExample.ts` para ejemplos detallados de uso.

## Ventajas de esta Arquitectura

1. **Flexibilidad**: Cambia entre fuentes de datos sin modificar código
2. **Desarrollo Rápido**: Usa datos estáticos para desarrollo
3. **Fallback Automático**: Manejo robusto de errores
4. **Escalabilidad**: Fácil migración a producción
5. **Testing**: Datos controlados para pruebas
6. **Mantenibilidad**: Código limpio y bien estructurado

## Próximos Pasos

1. Configura las variables de entorno
2. Ejecuta el script SQL en Supabase
3. Prueba los ejemplos en `examples/dataServiceExample.ts`
4. Integra el servicio en tus componentes React
5. Personaliza los datos estáticos según tus necesidades

## Soporte

Para dudas o problemas:
1. Revisa los ejemplos en `examples/`
2. Verifica la configuración de variables de entorno
3. Consulta los logs de la consola para errores específicos
