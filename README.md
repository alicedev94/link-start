# ⚡ link-start

> CLI para generar proyectos DDD + Fresh con Deno

[![Deno](https://img.shields.io/badge/Deno-2.x-blue?style=flat&logo=deno)](https://deno.land)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat&logo=typescript)](https://typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![GitHub](https://img.shields.io/badge/GitHub-alicedev94/link--start-blue?style=flat&logo=github)](https://github.com/alicedev94/link-start)

## 🚀 ¿Qué es link-start?

**link-start** es la CLI definitiva para desarrolladores que usan [Deno](https://deno.land). Genera proyectos con arquitectura **Domain-Driven Design (DDD)** y el framework **Fresh** automáticamente.

Olvídate de configurar proyectos desde cero. Escribe código, no configuraciones.

## ✨ Características

- 🏗️ **DDD Listo para Producir** - Entities, Value Objects, Aggregates, Use Cases, Repositories
- ⚡ **Fresh Framework** - Server-side rendering + Islands architecture
- 🐳 **Docker Integrado** - docker-compose.yml con PostgreSQL y Adminer
- 🗃️ **Migraciones & Seeds** - Sistema completo de base de datos
- 🎯 **Scaffolding Inteligente** - Genera código con un comando
- 🔄 **Modo Interactivo** - REPL tipo Claude Code

## 📦 Instalación

```bash
deno install -A -n link-start https://deno.land/x/link-start/main.ts
```

O usa directamente:

```bash
deno run -A https://deno.land/x/link-start/main.ts --help
```

## 💻 Uso

### Inicializar un proyecto

```bash
link-start init mi-proyecto
```

### Modo interactivo

```bash
link-start dev
```

### Generar código

```bash
# Generar entidad
link-start entity User

# Generar servicio
link-start service User

# Generar controlador
link-start controller User

# Generar migración
link-start migration create_users
```

### Base de datos

```bash
# Inicializar
link-start db:setup

# Ejecutar migraciones
link-start db:migrate

# Poblar datos
link-start db:seed
```

### Docker

```bash
# Generar docker-compose
link-start docker:create

# Iniciar contenedores
link-start docker:up

# Detener
link-start docker:down
```

## 🛠️ Comandos Disponibles

| Comando | Descripción |
|---------|-------------|
| `init <name>` | Crear nuevo proyecto |
| `dev` | Modo interactivo (REPL) |
| `entity <name>` | Generar entidad |
| `service <name>` | Generar servicio |
| `controller <name>` | Generar controlador |
| `migration <name>` | Generar migración |
| `db:setup` | Inicializar base de datos |
| `db:migrate` | Ejecutar migraciones |
| `db:seed` | Poblar datos |
| `docker:create` | Generar docker-compose.yml |
| `docker:up` | Iniciar contenedores |
| `docker:down` | Detener contenedores |

## 📁 Estructura Generada

```
mi-proyecto/
├── src/
│   ├── domain/           # Entities, Value Objects, Aggregates
│   ├── application/      # Use Cases, Services, DTOs
│   ├── infrastructure/   # Repositories, DB
│   └── presentation/     # Controllers, Routes, Middleware
├── database/
│   ├── migrations/
│   └── seeds/
├── routes/
├── deno.json
├── docker-compose.yml
└── README.md
```

## 🧱 Tech Stack

- **Deno 2.x** - Runtime de JavaScript/TypeScript
- **Fresh** - Framework web
- **TypeScript** - Lenguaje tipado
- **PostgreSQL** - Base de datos
- **Docker** - Contenedores

## 🤝 Contribuir

1. Fork el repositorio
2. Crea una rama (`git checkout -b feat/nueva-feature`)
3. Commit tus cambios (`git commit -am 'Añadir nueva feature'`)
4. Push a la rama (`git push origin feat/nueva-feature`)
5. Abre un Pull Request

## 📄 Licencia

MIT © [alicedev94](https://github.com/alicedev94)

---

<div align="center">

Hecho con ⚡ por [@alicedev94](https://github.com/alicedev94)

</div>