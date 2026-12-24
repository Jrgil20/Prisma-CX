# Prisma CX — Integración Híbrida de Datos & Workflows n8n

**Prisma CX** es una plataforma orientada a transformar el feedback de clientes en acciones proactivas mediante análisis de sentimiento, seguimiento de **SLAs** y automatización de alertas.

> Fork de [`GdCastellano/Prisma-CX`](https://github.com/GdCastellano/Prisma-CX) enfocado en la capa de integración de datos híbrida (**datos estáticos + Supabase**), el esquema SQL relacional y los flujos de automatización en **n8n** para análisis de SLA y encuestas de satisfacción.

## Arquitectura de este fork

```mermaid
flowchart LR
    FB["Canales de Feedback"] --> N8N1["n8n: CX flow Hackaton (35 nodos)"]
    FB --> N8N2["n8n: analisis (14 nodos)"]
    N8N1 --> DB[("Supabase / PostgreSQL\nclientes · analisis · eventos_sla")]
    N8N2 --> DB
    DB --> SVC["services/dataService.ts\n(Capa híbrida)"]
    MOCK["services/staticDataService.ts\n(Datos mock)"] --> SVC
    SVC --> UI["DataServiceTest.tsx / Frontend React"]
```

## Aportes principales en este fork

- **Capa de datos híbrida (`services/`):**
  - [`services/dataService.ts`](services/dataService.ts): fachada unificada con cambio por variable de entorno (`VITE_USE_STATIC_DATA`) entre modo estático/mock y Supabase real.
  - [`services/supabaseService.ts`](services/supabaseService.ts) y [`supabaseClient.ts`](supabaseClient.ts): consultas y mapeo contra Supabase.
  - [`services/staticDataService.ts`](services/staticDataService.ts): conjunto de datos estáticos para pruebas locales sin backend.
- **Esquema relacional ([`bd.sql`](bd.sql)):**
  - Define las tablas `clientes`, `analisis` y `eventos_sla` para registrar casos, análisis de sentimiento/tópicos e incumplimientos de SLA.
- **Workflows de automatización ([`n8n/`](n8n/)):**
  - [`n8n/CX flow Hackaton.json`](n8n/CX%20flow%20Hackaton.json) (35 nodos): flujo principal de procesamiento de feedback, alertas por correo ante incumplimientos de SLA y encuestas de satisfacción.
  - [`n8n/analisis.json`](n8n/analisis.json) (14 nodos): flujo de análisis y persistencia de resultados en Supabase.
- **Pruebas y ejemplos de integración:**
  - [`DataServiceTest.tsx`](DataServiceTest.tsx), [`testDataService.ts`](testDataService.ts), [`examples/dataServiceExample.ts`](examples/dataServiceExample.ts) y la guía detallada en [`INTEGRATION_README.md`](INTEGRATION_README.md).

## Configuración rápida

1. **Instalar dependencias:**
   ```bash
   npm install
   ```
2. **Configurar variables de entorno** a partir de [`env.example`](env.example):
   ```bash
   cp env.example .env
   ```
   Variables principales:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_USE_STATIC_DATA` (`true` para usar datos estáticos; `false` para conectar con Supabase)
3. **Crear tablas en Supabase:** ejecuta [`bd.sql`](bd.sql) en el editor SQL de tu proyecto Supabase.
4. **Importar flujos en n8n:** importa los archivos JSON dentro de [`n8n/`](n8n/) y configura tus credenciales de Supabase y correo/IA en los nodos correspondientes.

> **Nota de estado del frontend:** En el repositorio upstream base (`GdCastellano/Prisma-CX`) las carpetas `components/` y `screens/` referenciadas desde [`App.tsx`](App.tsx) no fueron publicadas; este fork contiene completa y autocontenida la capa `services/`, `bd.sql`, los workflows `n8n/` y el componente [`DataServiceTest.tsx`](DataServiceTest.tsx). Para detalles de uso de la API híbrida, consulta [`INTEGRATION_README.md`](INTEGRATION_README.md).
