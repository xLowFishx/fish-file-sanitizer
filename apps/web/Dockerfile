# Development image for the Angular app.
# It installs workspace dependencies from the repo root so local shared packages resolve exactly like pnpm install.
FROM node:24-alpine

WORKDIR /workspace

RUN corepack enable

COPY package.json pnpm-workspace.yaml ./
COPY apps/web/package.json apps/web/package.json
COPY packages/shared-types/package.json packages/shared-types/package.json

RUN pnpm install --filter web --filter @metadata-sanitizer/shared-types --frozen-lockfile=false

COPY apps/web apps/web
COPY packages/shared-types packages/shared-types

EXPOSE 4200

CMD ["pnpm", "--filter", "web", "start", "--host", "0.0.0.0"]
