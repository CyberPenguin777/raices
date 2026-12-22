# Métricas de Raíces

Este panel muestra la actividad del sitio de turismo comunitario en una página independiente. El equipo puede compartir los indicadores de visitas sin dar acceso a la administración de Raíces.

## Consulta local

[Inicia Raíces](../README.md) y comprueba la respuesta de [la API](http://localhost:3000/api/metricas). En otra terminal, desde esta carpeta, ejecuta `python3 -m http.server 8000 --bind 127.0.0.1` y abre [el panel](http://127.0.0.1:8000).

Para consultar otra instancia, configura la URL pública de su ruta `/api/metricas`. Si el navegador bloquea la consulta entre dominios, revisa los permisos de origen del servidor.

## Publicación estática

El script [build.js](build.js) prepara la página con datos de la API. En un sitio estático comprueba la fecha de actualización antes de interpretar los totales.
