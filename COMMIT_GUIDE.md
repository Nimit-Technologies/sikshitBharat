# Commit guide

Every commit in this repo uses the same message format, [Conventional Commits](https://www.conventionalcommits.org/). One line tells anyone what a change does, and the history reads like a changelog. A git hook checks the format on every commit, so a message that breaks the rules is rejected before the commit is made.

## Quick rules

- Write the first line as `type(scope): subject`, e.g. `feat(donor): add registration form`.
- Use one of the [types](#type) below and, when one fits, a [scope](#scope) from the list.
- Subject: lowercase, imperative (**add**, not _added_), no full stop, 72 characters or fewer.
- One change per commit.
- Your PR title uses the same format: it becomes the commit message on `development`, and a required check blocks the merge until it does.

## One-time setup

```powershell
git config --global user.name "Your Name"
git config --global user.email "you@example.com"   # the email on your GitHub account
npm install                                        # at the repo root: turns on the git hooks
```

## The format

```text
<type>(<scope>): <subject>        ← required, one line

<body>                            ← optional: what changed and why

<footer>                          ← optional: Closes #12, BREAKING CHANGE: ...
```

A complete example:

```text
feat(donor): add donation history page

Shows each past donation with its amount, date and student.
Data comes from GET /api/donations/me.

Closes #14
```

### Type

| Type       | Use it for                                    | Example                                          |
| ---------- | --------------------------------------------- | ------------------------------------------------ |
| `feat`     | A new feature or a change users can see       | `feat(student): add document upload step`        |
| `fix`      | A bug fix                                     | `fix(payout): round amounts to paise`            |
| `refactor` | Restructuring code without changing behaviour | `refactor(server): move user lookup into auth`   |
| `perf`     | Making something faster or lighter            | `perf(client): lazy-load the admin pages`        |
| `style`    | Formatting only: spaces, quotes, semicolons   | `style: format client with prettier`             |
| `test`     | Adding or fixing tests                        | `test(donation): cover the failed payment case`  |
| `docs`     | Documentation only                            | `docs: add commit guide`                         |
| `build`    | Build setup: Vite, Docker, nginx, Compose     | `build(docker): add healthcheck to client image` |
| `ci`       | GitHub Actions workflows                      | `ci: cache npm in the docker job`                |
| `chore`    | Maintenance: dependencies, config, tooling    | `chore(deps): bump prisma to 7.11`               |
| `revert`   | Undoing an earlier commit                     | `revert: feat(donor): add donation history page` |

`style` means code formatting, not CSS. A UI or design change is a `feat` (something new) or a `fix` (something wrong).

### Scope

The scope names the part of the app you changed. It's optional, but use it whenever one area fits, and pick it from this list so everyone uses the same words:

| Scope                                                                         | Area                                                                                  |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `donor`, `student`, `donation`, `verification`, `payout`, `institute`, `auth` | A feature: its `client/src/features/<name>/` and `server/src/modules/<name>/` folders |
| `client`                                                                      | App-wide client code: routing, store, shared UI, styles                               |
| `server`                                                                      | App-wide server code: app setup, middleware, config                                   |
| `db`                                                                          | Prisma schema and migrations                                                          |
| `razorpay`, `setu`, `r2`, `resend`, `msg91`                                   | A third-party integration in `server/src/integrations/`                               |
| `deps`                                                                        | Dependency updates                                                                    |
| `docker`                                                                      | Dockerfiles, nginx, `docker-compose.yml`                                              |
| `release`                                                                     | A release PR from `development` into `production`                                     |

Leave the scope out when a change spans many areas: `docs: update setup steps`. Scopes use lowercase letters, digits and hyphens only. When you add a new feature, add its name to this list.

### Subject

- Use the imperative mood, as if giving an order: **add**, **fix**, **remove**. It should complete the sentence "If applied, this commit will ...".
- Start with a lowercase letter and don't end with a full stop.
- Aim for 72 characters or fewer. The hook rejects a subject over 100.
- Say what changed, so someone who reads only this line understands it.

| ✅ Good                                   | ❌ Bad                          | What's wrong                                |
| ----------------------------------------- | ------------------------------- | ------------------------------------------- |
| `feat(donor): add registration form`      | `added donor form`              | No type; past tense                         |
| `fix(auth): handle expired session token` | `fix: bug fix`                  | Says nothing about the change               |
| `refactor(server): split auth middleware` | `Refactor(Server): Split auth.` | Type and scope must be lowercase; full stop |
| `chore(deps): bump zod to 4.7`            | `feat: updates`                 | Wrong type; vague                           |
| `docs: add commit guide`                  | `docs:add commit guide`         | Needs a space after the colon               |

The hook checks the format only: `fix: bug fix` and `feat: updates` pass it. Reviewers should ask for a clearer message.

### Body and footer

- **Body:** add one when the subject alone doesn't explain the change. Describe _what_ changed and _why_; the diff already shows _how_. Leave a blank line after the subject and wrap lines at about 72 characters.
- **Footer:** after another blank line, one item per line:
  - `Closes #14` closes issue 14 when the change reaches `development`.
  - `BREAKING CHANGE: ...` marks a breaking change (see below).
  - `Co-authored-by: Name <email>` credits someone you worked with.

### Breaking changes

A change that breaks something others rely on (an API response, an env variable, the database) gets a `!` before the colon and a `BREAKING CHANGE:` footer that says what to do about it:

```text
feat(donation)!: return amounts in paise

BREAKING CHANGE: GET /api/donations now returns `amount` in paise
(an integer) instead of rupees. Divide by 100 to show rupees.
```

## What happens when you commit

Two git hooks run automatically:

1. **pre-commit** runs ESLint (with `--fix`) and Prettier on the files you staged, and adds their fixes to the commit. If ESLint finds an error it can't fix, the commit stops: fix the error, `git add` the file, and commit again.
2. **commit-msg** checks the first line of your message. If it doesn't match the format, nothing is committed and you see:

   ```text
   Commit message must follow Conventional Commits, e.g.:
     feat(donor): add registration form
     fix(payout): round amounts to paise
   Allowed types: feat fix chore docs style refactor perf test build ci revert
   ```

Messages that git writes itself, starting with `Merge ` or `Revert ` (from `git merge` or `git revert`), are always accepted.

Don't skip the hooks with `git commit --no-verify`. CI runs the same lint and format checks on every pull request, so the problem comes back there.

## What GitHub checks

The hooks run on your computer, so they can be skipped. These checks run on GitHub for every pull request and must pass before it can be merged:

| Check                                            | What it checks                                                                                                                                                                   |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **PR title check**                               | The PR title follows the [format](#the-format). It runs again whenever you edit the title. A PR title can't start with `Merge`; GitHub's own `Revert "..."` titles are accepted. |
| **Lint & format**                                | ESLint and Prettier across the repo                                                                                                                                              |
| **Client build**, **Server start check**         | The client still builds and the server still starts                                                                                                                              |
| **Source branch check** (into `production` only) | Only `development` or `hotfix/*` can be merged into `production`                                                                                                                 |

How pull requests are merged:

- **Into `development`: squash merge only.** GitHub blocks the other merge buttons. All the commits on your branch become one commit whose message is the PR title, with the PR number added, e.g. `feat(donor): add donation history page (#12)`.
- **Into `production`: "Create a merge commit".** Don't squash a release, or `production` and `development` drift apart and the next release conflicts. Title a release PR like `chore(release): release to production`.

## Good habits

- **One change per commit.** If the message needs "and" (`add form and fix header`), make two commits.
- **Commit small and often** on your branch, and leave the app working after each commit.
- **Never commit** `.env` files, keys, passwords or real user documents (Aadhaar, PAN, certificates). New variables go in `.env.example` with an empty value.
- **Keep related files together:** a dependency change includes its `package-lock.json`; a schema change includes its migration folder.

## From commit to pull request

```powershell
git checkout development
git pull
git checkout -b feature/donor-history        # branch names: see CONTRIBUTING.md
# ...make your changes...
git add client/src/features/donor
git commit -m "feat(donor): add donation history page"
git push -u origin feature/donor-history
```

Then open a pull request into `development` on GitHub and fill in the template.

### The PR title is the final commit message

PRs into `development` are **squash merged**: all the commits on your branch become **one** commit on `development`, and its message is the PR title. So:

- Give the PR a title in the same format: `feat(donor): add donation history page`. The **PR title check** fails until it does; fix it by editing the title.
- The commits on your branch can be small steps; the PR title describes the whole change.
- When you merge, don't change the title in the merge box. That edit isn't checked.

## Before you push

- [ ] `git diff --staged` shows only what you meant to change.
- [ ] No `.env` files, keys or real documents.
- [ ] `npm run lint` passes (from the repo root).
- [ ] The client builds (`npm --prefix client run build`) and the server starts (`npm --prefix server run dev`).
- [ ] Your branch has the latest `development`: `git pull origin development`.

## Fixing mistakes

| Situation                                         | What to do                                                                                                                                                                   |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The hook rejected your message                    | Nothing was committed. Commit again with a correct message.                                                                                                                  |
| The PR title check failed                         | Edit the title on the PR page (the **Edit** button next to it). The check runs again by itself.                                                                              |
| ESLint stopped the commit                         | Fix the error it printed, `git add` the file, and commit again.                                                                                                              |
| Wrong message on your last commit, not pushed yet | `git commit --amend -m "fix(donor): correct message"`                                                                                                                        |
| Forgot a file in your last commit, not pushed yet | `git add <file>`, then `git commit --amend --no-edit`                                                                                                                        |
| Already pushed to your feature branch             | Don't amend. Add a new commit; the squash merge folds them into one.                                                                                                         |
| Committed on `development` by mistake, not pushed | With no uncommitted changes: `git branch feature/<name>` (keeps your commits), then `git reset --hard origin/development`, then `git switch feature/<name>` to keep working. |

GitHub rejects direct pushes to `production` and `development` from everyone except admins, and blocks force-pushing or deleting them for everyone.
