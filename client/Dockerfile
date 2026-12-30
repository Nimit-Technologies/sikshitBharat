# syntax=docker/dockerfile:1

# ---- build: compile the Vite app ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

# Vite bakes VITE_* values into the bundle at build time, so they are build args.
ARG VITE_API_URL=/api/v1
ARG VITE_CLERK_PUBLISHABLE_KEY
ARG VITE_RAZORPAY_KEY_ID
ENV VITE_API_URL=$VITE_API_URL \
    VITE_CLERK_PUBLISHABLE_KEY=$VITE_CLERK_PUBLISHABLE_KEY \
    VITE_RAZORPAY_KEY_ID=$VITE_RAZORPAY_KEY_ID
RUN npm run build

# ---- runtime: nginx serves the build (and optionally proxies /api) ----
FROM nginx:1.27-alpine AS runtime
# Set API_UPSTREAM (e.g. http://server:5000) to forward /api to the server, as
# docker-compose does. Leave it empty when the API is deployed on its own domain.
ENV API_UPSTREAM=
COPY nginx/templates /etc/nginx/templates
COPY --chmod=755 nginx/15-api-proxy.sh /docker-entrypoint.d/15-api-proxy.sh
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ > /dev/null || exit 1
