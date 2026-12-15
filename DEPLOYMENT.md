# Deploying with Docker

Both apps ship as Docker images:

| Image   | Built from                             | What it runs                                                   |
| ------- | -------------------------------------- | -------------------------------------------------------------- |
| client  | `client/Dockerfile`                    | nginx serving the Vite build (and proxying `/api` if asked to) |
| server  | `server/Dockerfile` (target `runtime`) | the Express API, on port 5000                                  |
| migrate | `server/Dockerfile` (target `migrate`) | one-off job: `prisma migrate deploy`, then exits               |

`docker-compose.yml` at the repo root runs the whole stack with a Postgres database.

## Run the full stack

1. Copy the env templates and fill them in:

   ```powershell
   Copy-Item .env.example .env
   Copy-Item server/.env.example server/.env
   ```

   - `.env` (repo root): the Postgres password, the public URL and port of the web app, and the `VITE_*` values baked into the client.
   - `server/.env`: API keys (Clerk, Razorpay, Setu, Resend, MSG91, R2). Compose sets `DATABASE_URL`, `PORT`, `NODE_ENV` and `CLIENT_URL` itself, so the values for those in this file are ignored.

2. Build and start:

   ```powershell
   docker compose up -d --build
   ```

   Startup order: `db` becomes healthy → `migrate` applies migrations and exits → `server` starts and passes its health check → `client` starts.

3. Open `http://localhost:8080` (or your `CLIENT_PORT`). The API is at `http://localhost:8080/api/health`.

Useful commands:

```powershell
docker compose ps                 # status and health of each service
docker compose logs -f server     # follow the API logs
docker compose logs migrate       # see which migrations ran
docker compose down               # stop (the database volume is kept)
```

`docker compose down -v` also **deletes the database volume**. Never run it on a server with real data.

## Things to know

- **Client env values are build-time.** Vite bakes `VITE_*` into the JavaScript bundle, so after changing `VITE_CLERK_PUBLISHABLE_KEY` or `VITE_API_URL`, rebuild the client: `docker compose up -d --build client`. Only put public values there; anyone can read them in the browser.
- **One URL for the browser (Compose only).** Compose sets `API_UPSTREAM=http://server:5000`, so nginx forwards `/api/*` (including webhooks) to the server and `VITE_API_URL` stays `/api`. Point Clerk and Razorpay webhooks at `https://<your-domain>/api/webhooks/...`.
- **Migrations run on every deploy.** The `migrate` service applies any new migrations before the server starts. If a migration fails, the server does not start; check `docker compose logs migrate`.
- **Only the client is exposed.** The database and API have no published ports; they're reachable only inside the compose network.
- **HTTPS** is not handled by these containers. Put a TLS-terminating proxy or load balancer in front of the client port (for example Caddy, Traefik, nginx, or your cloud provider's load balancer), and set `CLIENT_URL` to the `https://` address.
- **Backups:** the database lives in the `pgdata` volume. Back it up with `docker compose exec db pg_dump -U <user> <db> > backup.sql`.

## Deploying the client and server separately

This is the production setup: the API and the web app live on their own domains, for example `api.sikshitbharat.in` and `sikshitbharat.in`.

**Server** (any host that runs Docker or Node 22)

1. Build: `docker build --target runtime -t sikshit-server ./server` (or run `npm ci && npm start` in `server/`).
2. Set every variable from `server/.env.example`, with:
   - `DATABASE_URL` pointing at your Postgres.
   - `CLIENT_URL` set to the web app's origin. Comma-separate several, e.g. `https://sikshitbharat.in,https://www.sikshitbharat.in`. It controls CORS and which sites Clerk accepts tokens from.
3. Run migrations before each new version starts, as the host's release/pre-deploy command: `npm run db:deploy` in `server/`, or the migrate image: `docker build --target migrate -t sikshit-migrate ./server`, then `docker run --rm -e DATABASE_URL=... sikshit-migrate`.
4. Point the Clerk webhook (and Razorpay's, later) at `https://<api-domain>/api/webhooks/...`.
5. The health check is `GET /api/health`.

**Client**

`VITE_API_URL` must be the API's full URL, e.g. `https://api.sikshitbharat.in/api`. It's baked in at build time.

- **Static host** (Vercel, Netlify, Cloudflare Pages): root directory `client`, build command `npm run build`, output `dist`. Set the `VITE_*` variables in the host's build settings and add an SPA fallback that serves `index.html` for every path.
- **Docker:** `docker build -t sikshit-client --build-arg VITE_API_URL=https://<api-domain>/api --build-arg VITE_CLERK_PUBLISHABLE_KEY=... ./client`. Leave `API_UPSTREAM` unset: nginx then serves only the app, with no `/api` proxy.

## CI

The `Docker build` job in `.github/workflows/ci.yml` builds the client, server and migrate images on every PR, so a broken Dockerfile shows up before deploy. It doesn't push images anywhere yet. Add a push step to your registry (GHCR, Docker Hub, ECR, ...) when you choose a host.
