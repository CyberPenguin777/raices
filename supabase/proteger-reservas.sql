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

-- El panel cuenta eventos por tipo. Los metadatos pueden contener datos de contacto.
REVOKE SELECT ON public.metricas_mvp FROM PUBLIC, anon, authenticated;
GRANT SELECT (tipo) ON public.metricas_mvp TO anon, authenticated;

COMMIT;
