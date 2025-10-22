 -- schema.sql
-- Esquema limpio para Supabase (PostgreSQL) pensado para uso desde un front-end.
-- No incluye columnas "raw" problemáticas ni columnas GENERATED que impidan insertar valores.
-- Pega este archivo en el editor SQL de Supabase y ejecútalo para crear las tablas.

-- 1) Función para mantener updated_at
CREATE OR REPLACE FUNCTION trigger_set_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 2) Tabla clientes
-- id es provisto por tu sistema externo (sin DEFAULT). Si prefieres que la BD lo genere, dímelo.
CREATE TABLE clientes (
  id BIGINT PRIMARY KEY,
  nombre TEXT NOT NULL,
  apellido TEXT NOT NULL,
  correo TEXT UNIQUE NOT NULL,
  tipo_poliza TEXT,
  canal TEXT,
  metadata JSONB,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER set_timestamp_on_clientes
BEFORE UPDATE ON clientes
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();

-- 3) Tabla analisis
-- id autogenerado por la BD. Guardamos campos desglosados para facilitar consultas desde el front.
CREATE TABLE analisis (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  cliente_id BIGINT NOT NULL REFERENCES clientes(id) ON DELETE CASCADE,
  analisis_completo BOOLEAN DEFAULT false,
  sentimiento_general TEXT,
  resumen_analitico TEXT,
  sentimientos_detallados JSONB DEFAULT '[]'::jsonb, -- array/objeto con detalles
  diagnostico JSONB DEFAULT '{}'::jsonb,             -- { "causasRaiz": [...], "sugerenciaDeAccion": "..." }
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_analisis_cliente ON analisis(cliente_id);
CREATE INDEX idx_analisis_sentimiento ON analisis(sentimiento_general);

CREATE TRIGGER set_timestamp_on_analisis
BEFORE UPDATE ON analisis
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();

-- 4) Tabla eventos_sla
-- id autogenerado por la BD. Sin columna raw.
CREATE TABLE eventos_sla (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  cliente_id BIGINT NOT NULL REFERENCES clientes(id) ON DELETE CASCADE,
  evento_id INTEGER,            -- id dentro del payload/servicio (si aplica)
  tipo_evento TEXT,
  estatus_evento TEXT,
  descripcion_evento TEXT,
  fecha_inicio DATE,
  fecha_fin DATE,
  estado_sla TEXT,
  accion_recomendada TEXT,
  mensaje_escalamiento TEXT,
  esta_cerrado BOOLEAN DEFAULT false,
  requiere_escalamiento BOOLEAN DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_eventos_cliente ON eventos_sla(cliente_id);
CREATE INDEX idx_eventos_evento_id ON eventos_sla(evento_id);
CREATE INDEX idx_eventos_estado_sla ON eventos_sla(estado_sla);

CREATE TRIGGER set_timestamp_on_eventos
BEFORE UPDATE ON eventos_sla
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();