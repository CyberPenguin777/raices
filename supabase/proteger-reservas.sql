-- Aplicar después de desplegar la ruta que inserta sin leer la fila.
BEGIN;

ALTER TABLE public.reservaciones ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura de reservaciones" ON public.reservaciones;
REVOKE SELECT ON public.reservaciones FROM PUBLIC, anon, authenticated;
GRANT INSERT ON public.reservaciones TO anon, authenticated;

-- La consulta por código solo revela el estado de la reserva.
CREATE OR REPLACE FUNCTION public.estado_reserva(codigo text)
RETURNS TABLE (code varchar, status text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT r.code, r.status
  FROM public.reservaciones AS r
  WHERE r.code = upper(trim(codigo)) AND r.code LIKE 'CT-%';
$$;
REVOKE ALL ON FUNCTION public.estado_reserva(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.estado_reserva(text) TO anon, authenticated;

-- En instalaciones anteriores, crear la tabla con sus políticas de acceso.
DO $migracion$
BEGIN
  IF to_regclass('public.metricas_mvp') IS NULL THEN
    CREATE TABLE IF NOT EXISTS public.metricas_mvp (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
      tipo TEXT NOT NULL, -- 'visita' | 'intencion_compra'
      metadata JSONB
    );

    CREATE INDEX IF NOT EXISTS idx_metricas_tipo ON public.metricas_mvp (tipo);
    CREATE INDEX IF NOT EXISTS idx_metricas_created_at ON public.metricas_mvp (created_at DESC);

    ALTER TABLE public.metricas_mvp ENABLE ROW LEVEL SECURITY;

    -- Permitir a los visitantes (anon) registrar eventos de métricas
    CREATE POLICY "Permitir inserción pública en metricas_mvp"
      ON public.metricas_mvp
      FOR INSERT
      TO anon, authenticated
      WITH CHECK (true);

    -- El panel solo necesita el tipo de evento para los conteos.
    CREATE POLICY "Permitir lectura de metricas_mvp"
      ON public.metricas_mvp
      FOR SELECT
      TO anon, authenticated
      USING (true);
    GRANT INSERT ON public.metricas_mvp TO anon, authenticated;
  END IF;
END;
$migracion$;

-- El panel cuenta eventos por tipo. Los metadatos pueden contener datos de contacto.
REVOKE SELECT ON public.metricas_mvp FROM PUBLIC, anon, authenticated;
GRANT SELECT (tipo) ON public.metricas_mvp TO anon, authenticated;

COMMIT;
