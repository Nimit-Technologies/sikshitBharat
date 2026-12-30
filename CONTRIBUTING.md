# Contributing to Sikshit Bharat

## Project layout

```
client/   React + Vite frontend (JavaScript)
server/   Express + Prisma backend (JavaScript)
```

The repo root holds the shared tooling: ESLint, Prettier, Husky hooks and CI.

## First-time setup

Use Node 22 (see `.nvmrc`).

```powershell
npm install                      # root: lint, format and git hooks
npm --prefix client install
npm --prefix server install
```

Copy the env templates and fill them in with **test/sandbox** keys. Ask the lead for shared values; they are kept in the team password manager, never in chat.

```powershell
Copy-Item client/.env.example client/.env
Copy-Item server/.env.example server/.env
```

Each developer uses their **own local PostgreSQL database**. Then create the tables:

```powershell
npm --prefix server run db:migrate
```

Run both apps:

```powershell
npm --prefix server run dev
npm --prefix client run dev
```

## Branches

| Branch        | Purpose                                                                |
| ------------- | ---------------------------------------------------------------------- |
| `production`  | Live site. Only updated from `development` (or a `hotfix/*`).          |
| `development` | Integration / staging. All feature work merges here.                   |
| `feature/*`   | New work, branched from `development`. e.g. `feature/donor-signup`     |
| `fix/*`       | Bug fixes, branched from `development`.                                |
| `hotfix/*`    | Urgent production fixes, branched from `production`, merged into both. |

Nobody pushes directly to `production` or `development`; every change goes through a pull request.

### Branch roles

| Branch        | Who can merge                    | What can be merged in                   |
| ------------- | -------------------------------- | --------------------------------------- |
| `production`  | @its-pranjal only                | `development` or `hotfix/*` PRs         |
| `development` | Anyone with write access, via PR | Any `feature/*`, `fix/*`, `hotfix/*` PR |

GitHub enforces these rules with branch protection on both branches:

- **No direct pushes.** Every change goes through a pull request.
- **1 approval** is required. A new push to the PR clears earlier approvals.
- **CI must pass** (`PR title check`, `Lint & format`, `Client build`, `Server start check`), and the PR must be up to date with its target branch.
- **All review conversations** must be resolved before merging.
- **No force-pushes and no deleting** either branch.
- **`development` only:** squash merges only (linear history), so every commit on it is a checked PR title.
- **`production` only:** the `Source branch check` blocks PRs from any branch other than `development` or `hotfix/*`. Merge releases with a merge commit, not a squash. Only @its-pranjal merges into `production`; that's a team rule, because GitHub can't restrict who merges on a personal-account repository.

Repo admins can bypass these rules in an emergency. Don't, unless it truly is one.

## Daily workflow

```powershell
git checkout development
git pull
git checkout -b feature/donor-signup
# ...work, commit in small steps...
git pull origin development          # bring in the latest work before opening the PR
git push -u origin feature/donor-signup
```

Open a PR into `development` and fill in the template. Keep PRs small and focused (aim for a few hundred lines). PRs into `development` are **squash merged**, with the PR title as the commit message (see [COMMIT_GUIDE.md](COMMIT_GUIDE.md)).

## Commit messages

Commits follow [Conventional Commits](https://www.conventionalcommits.org/): `type(scope): subject`, for example `feat(donor): add registration form`. A git hook rejects anything else on your machine, and the `PR title check` does the same for PR titles on GitHub, because a PR title becomes the squash-merge commit.

**Read [COMMIT_GUIDE.md](COMMIT_GUIDE.md)** for the types, scopes, good and bad examples, what the hooks check, and how to fix a mistake.

## Code style

ESLint and Prettier run automatically on staged files before each commit. You can also run them yourself from the repo root:

```powershell
npm run lint        # report problems
npm run lint:fix    # fix what can be fixed
npm run format      # format every file
npm test            # run inside client/ or server/
```

Install the ESLint and Prettier extensions in your editor and turn on format-on-save.

### Adding shadcn components

Use the wrapper script, not `npx shadcn add` directly (it fixes a broken import the CLI writes in JS projects):

```powershell
npm --prefix client run ui:add -- dialog
```

## Where code goes

```
client/src/
├── App.jsx              every route (paths only)
├── main.jsx             entry point and providers: router, Clerk, Redux
├── pages/               pages that belong to no single feature (Home)
├── features/<name>/     one folder per feature, created when you start it:
│   ├── api.js           RTK Query endpoints (api.injectEndpoints)
│   ├── slice.js         Redux state of its own, only if it needs any
│   ├── pages/           its routed pages
│   ├── components/
│   └── hooks/
├── store/
│   ├── index.js         configureStore: add feature slices here
│   └── api.js           the one RTK Query API (base URL + Clerk token)
└── shared/              used by many features
    ├── components/ui/   shadcn components (added with ui:add)
    ├── hooks/
    └── lib/

server/src/
├── server.js            starts the HTTP server
├── app.js               middleware + mounts each module's router
├── config/              env (validated with Zod) and constants
├── middleware/          auth (requireAuth, requireRole), validate, error
├── modules/<name>/
│   ├── <name>.routes.js
│   ├── <name>.controller.js   reads the request, sends the response
│   ├── <name>.service.js      business logic and Prisma calls (add when needed)
│   └── <name>.schema.js       Zod schemas for validate() (add when needed)
├── lib/                 helpers used by several modules (dates, phone, Zod field schemas)
├── integrations/        every third-party API call (Razorpay, Setu, R2, ...)
└── prisma/              schema, migrations, client
```

- One feature = `client/src/features/<name>/` + `server/src/modules/<name>/`. Try to own a feature end to end; it keeps people out of each other's files. `features/donor/api.js` is the example to copy.
- Data from the API goes through RTK Query (`api.js`); use a slice only for state the server doesn't own, such as a multi-step form.
- Server routes: `requireAuth` makes the signed-in user available as `res.locals.user`; add `requireRole('ADMIN')` (or another role) after it to limit a route.
- Don't create empty files or folders ahead of time; add them when the code needs them.
- Shared files (`client/src/App.jsx`, `client/src/main.jsx`, `client/src/store/`, `server/src/app.js`, `server/src/prisma/schema/`) need extra care in review.
- Third-party API calls live only in `server/src/integrations/`.

## Database changes (Prisma)

1. Edit the matching file in `server/src/prisma/schema/` (one `.prisma` file per domain; `schema.prisma` there holds the generator and datasource).
2. Run `npm --prefix server run db:migrate` and give the migration a clear name.
3. Commit the schema **and** the new migration folder in the same PR.
4. Never edit or delete a migration that is already on `development`.
5. If `development` gained a migration while your PR was open: pull `development`, delete **your** unmerged migration folder, and run `db:migrate` again so it is recreated on top.

## Environment variables and secrets

- Never commit `.env` files, keys, or real user documents (Aadhaar, PAN, certificates).
- When you add a variable, add it to the matching `.env.example` in the same PR, with an empty or dummy value.
- Use test modes everywhere in development: Razorpay test keys, Setu sandbox, Clerk development instance.

## Dependencies

- Always commit the updated `package-lock.json`.
- After pulling, run `npm install` in any folder whose `package-lock.json` changed.
- Discuss new dependencies in the PR description.

## Pull request checks

CI runs on every PR into `development` and `production`:

- PR title format (`PR title check`, see [COMMIT_GUIDE.md](COMMIT_GUIDE.md))
- Lint and format check
- Client production build
- Server boot check (`/api/v1/health`)
- Docker image builds (client, server, migrate)

All checks must pass and at least one reviewer must approve before merging. Reviewers are requested automatically from `.github/CODEOWNERS`.

## Deployment

The client and server deploy separately (Docker Compose runs them together locally). See [DEPLOYMENT.md](DEPLOYMENT.md). If you change a Dockerfile, `docker-compose.yml` or the nginx config, run `docker compose up -d --build` locally before opening the PR.
