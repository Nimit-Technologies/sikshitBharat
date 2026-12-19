# syntax=docker/dockerfile:1

# ---- base ----
FROM node:22-alpine AS base
WORKDIR /app

# ---- build: all deps + generated Prisma client ----
FROM base AS build
COPY package.json package-lock.json prisma.config.js ./
COPY src/prisma/schema.prisma src/prisma/schema.prisma
# postinstall runs `prisma generate`; prisma.config.js needs a DATABASE_URL to load,
# but generate never connects, so a placeholder is enough here.
RUN DATABASE_URL=postgresql://build:build@localhost:5432/build npm ci
COPY . .

# ---- migrate: one-off job that applies pending migrations ----
# Usage: docker run --rm -e DATABASE_URL=... <image built with --target migrate>
FROM build AS migrate
USER node
CMD ["npx", "prisma", "migrate", "deploy"]

# ---- runtime: production deps only ----
FROM base AS runtime
ENV NODE_ENV=production
COPY package.json package-lock.json ./
# The Prisma CLI is an optional peer of @prisma/client, so --omit=optional keeps it
# (and Prisma Studio) out of the runtime image. Migrations run from the migrate target.
RUN npm ci --omit=dev --omit=optional --ignore-scripts && npm cache clean --force
COPY src ./src
COPY --from=build /app/src/prisma/generated ./src/prisma/generated
USER node
EXPOSE 5000
HEALTHCHECK --interval=15s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT:-5000}/api/v1/health" > /dev/null || exit 1
CMD ["node", "src/server.js"]
