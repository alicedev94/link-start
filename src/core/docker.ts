import { Command } from "@cliffy/command";

const DOCKER_COMPOSE_TEMPLATE = `version: '3.9'

services:
  app:
    build: .
    ports:
      - "8000:8000"
    volumes:
      - ./database:/app/database
      - ./src:/app/src
      - ./routes:/app/routes
    environment:
      - DATABASE_URL=postgres://user:password@db:5432/app
      - NODE_ENV=development
      - PORT=8000
    depends_on:
      db:
        condition: service_healthy
    command: deno task start

  db:
    image: postgres:15-alpine
    ports:
      - "5432:5432"
    environment:
      POSTGRES_DB: app
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U user -d app"]
      interval: 10s
      timeout: 5s
      retries: 5

  adminer:
    image: adminer
    ports:
      - "8080:8080"
    depends_on:
      - db

volumes:
  postgres_data:
`;

export class DockerManager {
  private projectDir: string;

  constructor(projectDir: string = Deno.cwd()) {
    this.projectDir = projectDir;
  }

  async generateDockerCompose(): Promise<void> {
    const encoder = new TextEncoder();
    const path = `${this.projectDir}/docker-compose.yml`;
    await Deno.writeFile(path, encoder.encode(DOCKER_COMPOSE_TEMPLATE));
    console.log("✓ Created docker-compose.yml");
  }

  async up(): Promise<void> {
    const proc = Deno.run({
      cmd: ["docker-compose", "up", "-d"],
      cwd: this.projectDir,
      stdout: "piped",
      stderr: "piped",
    });
    const status = await proc.status();
    proc.close();
    
    if (status.success) {
      console.log("✓ Docker containers started");
    } else {
      console.error("✗ Failed to start containers");
    }
  }

  async down(): Promise<void> {
    const proc = Deno.run({
      cmd: ["docker-compose", "down"],
      cwd: this.projectDir,
      stdout: "piped",
      stderr: "piped",
    });
    const status = await proc.status();
    proc.close();
    
    if (status.success) {
      console.log("✓ Docker containers stopped");
    } else {
      console.error("✗ Failed to stop containers");
    }
  }

  async build(): Promise<void> {
    const proc = Deno.run({
      cmd: ["docker-compose", "build"],
      cwd: this.projectDir,
      stdout: "piped",
      stderr: "piped",
    });
    const status = await proc.status();
    proc.close();
    
    if (status.success) {
      console.log("✓ Docker image built");
    } else {
      console.error("✗ Failed to build image");
    }
  }

  async logs(): Promise<void> {
    const proc = Deno.run({
      cmd: ["docker-compose", "logs", "-f"],
      cwd: this.projectDir,
      stdout: "inherit",
      stderr: "inherit",
    });
    await proc.status();
    proc.close();
  }
}

export const dockerCommand = new Command()
  .name("docker")
  .description("Gestionar contenedores Docker")
  .example("link-start docker up", "Iniciar contenedores")
  .example("link-start docker down", "Detener contenedores")
  .example("link-start docker build", "Construir imagen")
  .example("link-start docker logs", "Ver logs");

dockerCommand
  .command("up", "Iniciar contenedores")
  .action(async () => {
    const manager = new DockerManager();
    await manager.up();
  });

dockerCommand
  .command("down", "Detener contenedores")
  .action(async () => {
    const manager = new DockerManager();
    await manager.down();
  });

dockerCommand
  .command("build", "Construir imagen Docker")
  .action(async () => {
    const manager = new DockerManager();
    await manager.build();
  });

dockerCommand
  .command("logs", "Ver logs de contenedores")
  .action(async () => {
    const manager = new DockerManager();
    await manager.logs();
  });

dockerCommand
  .command("init", "Generar docker-compose.yml")
  .description("Generar archivo docker-compose.yml")
  .action(async () => {
    const manager = new DockerManager();
    await manager.generateDockerCompose();
  });
