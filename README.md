# Metadata Sanitizer

Scaffold for a metadata sanitizer application that demonstrates data flow between an Angular frontend, a NestJS backend, a Java Spring Boot backend, shared API contracts, and Docker Compose orchestration.

This project intentionally returns mock metadata only. Real metadata sanitization, file persistence, ExifTool, qpdf, mat2, ImageMagick, databases, queues, and authentication are not implemented yet.

## Folder Structure

```txt
apps/
  web/       Angular 21 UI
  api-nest/  NestJS 11 mock backend
  api-java/  Java 17 + Spring Boot 3.5 mock backend
packages/
  api-contract/  OpenAPI YAML shared by both backends
  shared-types/  TypeScript response types used by Angular
```

## Install

```bash
pnpm install
```

Java is managed separately from pnpm. Install Java 17 before running the Spring Boot app locally.

On macOS with Homebrew:

```bash
brew install openjdk@17
```

## Run Angular

```bash
pnpm dev:web
```

Open `http://localhost:4200`.

## Run NestJS

```bash
pnpm dev:nest
```

NestJS listens on `http://localhost:3000`.

## Run Java Spring Boot

```bash
pnpm dev:java
```

Spring Boot listens on `http://localhost:8080`. The Java app is not a pnpm workspace package because Gradle owns that build and dependency graph.

## Run Docker Compose

```bash
pnpm docker:up
```

Services:

- Angular UI: `http://localhost:4200`
- NestJS API: `http://localhost:3000`
- Java API: `http://localhost:8080`

Stop everything:

```bash
pnpm docker:down
```

## API Endpoints

Both backends expose the same contract:

- `GET /health`
- `POST /files/analyze`
- `POST /files/sanitize`

The upload endpoints accept multipart form data with a `file` field. Both return mock JSON so the frontend can prove the architecture and backend toggle before real sanitization logic exists.
