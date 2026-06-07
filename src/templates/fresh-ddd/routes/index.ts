import { PageProps } from "$fresh/server.ts";

export default function Home({ url }: PageProps) {
  return (
    <html lang="es">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{{PROJECT_NAME}} - Fresh + DDD</title>
      </head>
      <body>
        <div style="font-family: system-ui, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px;">
          <h1>Bienvenido a {{PROJECT_NAME}}</h1>
          <p>Este proyecto usa Fresh con arquitectura DDD.</p>
          <h2>Estructura DDD</h2>
          <ul>
            <li><strong>Domain:</strong> Entidades y reglas de negocio</li>
            <li><strong>Application:</strong> Casos de uso</li>
            <li><strong>Infrastructure:</strong> Repositorios y servicios externos</li>
            <li><strong>Presentation:</strong> Controladores y rutas</li>
          </ul>
          <p>
            <a href="/api/health">Health Check API</a>
          </p>
        </div>
      </body>
    </html>
  );
}
