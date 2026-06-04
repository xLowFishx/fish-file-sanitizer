# Development image for the NestJS backend.
# It installs workspace dependencies from the repo root so Docker mirrors local pnpm behavior.
FROM node:24-alpine

WORKDIR /workspace

RUN corepack enable

COPY package.json pnpm-workspace.yaml ./
COPY apps/api-nest/package.json apps/api-nest/package.json

RUN pnpm install --filter api-nest --frozen-lockfile=false

COPY apps/api-nest apps/api-nest

EXPOSE 3000

CMD ["pnpm", "--filter", "api-nest", "start:dev"]
