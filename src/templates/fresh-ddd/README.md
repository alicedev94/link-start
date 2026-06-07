# {{PROJECT_NAME}}

Proyecto generado con [link-start](https://deno.land/x/link-start) - Fresh + DDD

## Estructura DDD

```
src/
├── domain/           # Entidades, value objects, eventos
│   ├── entities/
│   ├── valueObjects/
│   └── aggregates/
├── application/      # Casos de uso, servicios
│   ├── useCases/
│   ├── services/
│   └── dto/
├── infrastructure/  # Repositorios, servicios externos
│   ├── repositories/
│   └── db/
└── presentation/     # Controladores, rutas, middleware
    ├── controllers/
    ├── routes/
    └── middleware/
```

## Requisitos

- [Deno](https://deno.land/) 2.x+
- [Docker](https://www.docker.com/) (opcional)

## Comandos

```bash
# Iniciar en desarrollo
deno task start

# Verificar tipos
deno check main.ts

# Linter
deno lint

# Formatear
deno fmt

# Ejecutar tests
deno test --allow-all

# Build de producción
deno compile --allow-all -o {{PROJECT_NAME}} main.ts
```

## Base de Datos

```bash
# Inicializar base de datos
deno run -A --unstable-kv main.ts db:setup

# Ejecutar migraciones
deno run -A --unstable-kv main.ts db:migrate

# Poblar datos de prueba
deno run -A --unstable-kv main.ts db:seed
```

## Docker

```bash
# Generar docker-compose.yml
deno run -A main.ts docker:create

# Iniciar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down
```

## API

Una vez iniciado, la API estará disponible en `http://localhost:8000`

### Endpoints

- `GET /api/health` - Health check
- `GET /api/{resource}` - Listar recursos
- `GET /api/{resource}/:id` - Obtener recurso
- `POST /api/{resource}` - Crear recurso
- `PUT /api/{resource}/:id` - Actualizar recurso
- `DELETE /api/{resource}/:id` - Eliminar recurso

## Ambiente

Copia `.env.example` a `.env` y configura las variables:

```bash
cp .env.example .env
```

## Licencia

MIT
