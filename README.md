# Raíces

Raíces ayuda a planear un viaje por las comunidades de Yucatán. El visitante puede explorar experiencias locales y organizar su itinerario en «Mi viaje». Los paquetes ofrecen una alternativa para quienes prefieren partir de una ruta definida.

[Explorar Raíces](https://viva-raices.vercel.app)

| Fechas del viaje | Paquetes turísticos |
| :---: | :---: |
| [![Fechas del viaje](docs/capturas/explorar.png)](https://viva-raices.vercel.app/explorar) | [![Paquetes turísticos](docs/capturas/paquetes.png)](https://viva-raices.vercel.app/paquetes) |

Viva Raíces se presentó en **Techstars Startup Weekend Yucatán**. Su antecedente fue [ComuniTour](https://github.com/CyberPenguin777/comunitour), un prototipo de turismo comunitario presentado en el Ideatón regional como parte de la preparación para el evento.

## Ejecución local

Instala Node.js y pnpm. Usa `.env.local.example` como referencia para configurar `.env.local` con tus propios valores. Asigna la URL del proyecto a `SUPABASE_URL` y la clave publicable a `SUPABASE_PUBLISHABLE_KEY`. Configura ambas variables en el servidor antes de desplegar. No uses la clave de servicio ni publiques el archivo local.

El catálogo funciona sin conexión a Supabase. Las reservas y la lista de espera requieren acceso a la base de datos. Para enviar correos de confirmación, configura `RESEND_API_KEY` y `EMAIL_FROM`.

```bash
pnpm install
pnpm dev
```

Abre [el catálogo](http://localhost:3000/explorar) y selecciona una experiencia. En [Mi viaje](http://localhost:3000/mi-viaje) puedes revisar tu selección antes de iniciar una reserva.

## Privacidad de las reservas

En una base nueva, ejecuta [el esquema](supabase/schema.sql). Si ya tienes las tablas, despliega primero la nueva ruta de reservas y ejecuta [la migración](supabase/proteger-reservas.sql) en el editor SQL del proyecto. La migración crea la tabla de métricas si falta.

La consulta por código devuelve únicamente el estado y el código de la reserva. El panel cuenta los eventos sin consultar datos de contacto.

## Métricas de uso

La ruta `/api/metricas` proporciona los datos del [panel externo](sitio-metricas-externo/).
