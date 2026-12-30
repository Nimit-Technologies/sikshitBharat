#!/usr/bin/env node
// Task workflow helper: start a branch, keep it in sync, ship it as a PR, clean up after merge.
//
//   npm run task:start -- feature/donor-signup   new branch from the latest development (hotfix/* from production)
//   npm run task:sync                            merge the latest base branch into this branch
//   npm run task:ship -- "feat(donor): add signup form"   sync, check, push, open the PR
//   npm run task:finish                          after the PR is merged: back to base, pull, delete branch
//
// See CONTRIBUTING.md for the branch rules this follows.

import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'

const PROTECTED = ['development', 'production']
const BRANCH_RE = /^(feature|fix|hotfix)\/[a-z0-9][a-z0-9-]*$/
const TITLE_RE =
  /^(feat|fix|chore|docs|style|refactor|perf|test|build|ci|revert)(\([a-z0-9-]+\))?!?: .{1,100}$/

// ---------- helpers ----------

function run(cmd, args, { capture = false, allowFail = false, shell = false } = {}) {
  const res = spawnSync(cmd, args, {
    stdio: capture ? ['inherit', 'pipe', 'pipe'] : 'inherit',
    encoding: 'utf8',
    shell,
  })
  if (res.error) fail(`Could not run ${cmd}: ${res.error.message}`)
  if (res.status !== 0 && !allowFail) {
    if (capture && res.stderr) process.stderr.write(res.stderr)
    fail(`Command failed: ${cmd} ${args.join(' ')}`)
  }
  return { ok: res.status === 0, out: (res.stdout || '').trim() }
}

const git = (args, opts) => run('git', args, opts)
const gitOut = (args) => git(args, { capture: true }).out
// npm is a .cmd file on Windows, which Node only starts through a shell. Arguments are fixed strings.
const npm = (args) => run('npm', args, { shell: true })

function step(msg) {
  console.log(`\n\x1b[36m▶ ${msg}\x1b[0m`)
}

function fail(msg) {
  console.error(`\n\x1b[31m✖ ${msg}\x1b[0m`)
  process.exit(1)
}

function done(msg) {
  console.log(`\n\x1b[32m✔ ${msg}\x1b[0m`)
}

const currentBranch = () => gitOut(['rev-parse', '--abbrev-ref', 'HEAD'])
const baseFor = (branch) => (branch.startsWith('hotfix/') ? 'production' : 'development')

function requireCleanTree(action) {
  const status = gitOut(['status', '--porcelain'])
  if (status) {
    console.log(status)
    fail(
      `You have uncommitted changes. Commit or stash them before you ${action}.\n` +
        `  git add <files> && git commit -m "type(scope): message"\n` +
        `  or: git stash`,
    )
  }
}

function requireTaskBranch() {
  const branch = currentBranch()
  if (PROTECTED.includes(branch)) {
    fail(`You are on '${branch}'. Start a task branch first: npm run task:start -- feature/<name>`)
  }
  return branch
}

function syncWithBase(branch) {
  const base = baseFor(branch)
  step(`Fetching origin and merging origin/${base} into ${branch}`)
  git(['fetch', 'origin', '--prune'])
  const before = gitOut(['rev-parse', 'HEAD'])
  const merged = git(['merge', '--no-edit', `origin/${base}`], { allowFail: true })
  if (!merged.ok) {
    fail(
      `Merge conflicts with origin/${base}. To resolve them:\n` +
        `  1. Open the files listed above and fix the <<<<<<< ======= >>>>>>> sections\n` +
        `  2. git add <fixed files>\n` +
        `  3. git commit --no-edit\n` +
        `  4. Run the command again\n` +
        `  (To give up and go back: git merge --abort)`,
    )
  }
  if (existsSync('server/src/prisma/migrations')) {
    const migrations = gitOut(['diff', '--name-only', before, 'HEAD', '--', 'server/src/prisma/migrations'])
    if (migrations) {
      console.log(
        `\n\x1b[33m! New migrations came in from ${base}. Run: npm --prefix server run db:migrate\x1b[0m`,
      )
    }
  }
  for (const dir of ['', 'client/', 'server/']) {
    const changed = gitOut(['diff', '--name-only', before, 'HEAD', '--', `${dir}package-lock.json`])
    if (changed) {
      console.log(
        `\x1b[33m! ${dir || 'root '}package-lock.json changed. Run: npm ${dir ? `--prefix ${dir.slice(0, -1)} ` : ''}install\x1b[0m`,
      )
    }
  }
}

// ---------- commands ----------

function start(name) {
  if (!name) fail('Give the branch name: npm run task:start -- feature/donor-signup')
  if (!BRANCH_RE.test(name)) {
    fail(
      `Branch name '${name}' doesn't follow the convention.\n` +
        `  Use feature/<name>, fix/<name> or hotfix/<name>, lowercase with dashes, e.g. feature/donor-signup`,
    )
  }
  if (git(['rev-parse', '--verify', '--quiet', name], { capture: true, allowFail: true }).ok) {
    fail(`Branch '${name}' already exists. Switch to it with: git switch ${name}`)
  }
  requireCleanTree('start a new task')

  const base = baseFor(name)
  step(`Updating ${base}`)
  git(['switch', base])
  git(['pull', '--ff-only', 'origin', base])

  step(`Creating ${name} from ${base}`)
  git(['switch', '-c', name])
  done(`Ready. Work on ${name}, commit as you go, then run: npm run task:ship -- "type(scope): message"`)
}

function sync() {
  const branch = requireTaskBranch()
  requireCleanTree('sync')
  syncWithBase(branch)
  done(`${branch} is up to date with origin/${baseFor(branch)}`)
}

function ship(title) {
  const branch = requireTaskBranch()
  const base = baseFor(branch)

  const existing = run('gh', ['pr', 'view', branch, '--json', 'url,state', '-q', '.state + " " + .url'], {
    capture: true,
    allowFail: true,
  })
  const hasOpenPr = existing.ok && existing.out.startsWith('OPEN')

  if (!hasOpenPr) {
    if (!title) fail('Give the PR title: npm run task:ship -- "feat(donor): add signup form"')
    if (!TITLE_RE.test(title)) {
      fail(
        `PR title '${title}' doesn't follow Conventional Commits.\n` +
          `  Format: type(scope): message   e.g. feat(donor): add signup form\n` +
          `  Types: feat fix chore docs style refactor perf test build ci revert`,
      )
    }
  }

  requireCleanTree('ship')
  if (!gitOut(['log', `origin/${base}..HEAD`, '--oneline'])) {
    git(['fetch', 'origin', base])
    if (!gitOut(['log', `origin/${base}..HEAD`, '--oneline'])) {
      fail(`${branch} has no commits that aren't already on ${base}. Nothing to ship.`)
    }
  }

  syncWithBase(branch)

  // The pre-push hook runs `npm run check` too; running it here gives a clear message before pushing.
  step('Running lint, format check and client build')
  npm(['run', 'check'])

  step(`Pushing ${branch}`)
  git(['push', '-u', 'origin', branch])

  if (hasOpenPr) {
    done(`Pushed. The PR is updated: ${existing.out.split(' ')[1]}`)
    return
  }

  step(`Opening a PR into ${base}`)
  const args = ['pr', 'create', '--base', base, '--head', branch, '--title', title]
  if (existsSync('.github/pull_request_template.md')) {
    args.push('--body-file', '.github/pull_request_template.md')
  } else {
    args.push('--body', '')
  }
  run('gh', args)
  done('PR opened. Fill in the description on GitHub, then wait for CI and a review.')
}

function finish() {
  const branch = requireTaskBranch()
  const base = baseFor(branch)
  requireCleanTree('finish')

  const pr = run('gh', ['pr', 'view', branch, '--json', 'state', '-q', '.state'], {
    capture: true,
    allowFail: true,
  })
  const state = pr.ok ? pr.out : 'NONE'
  if (state !== 'MERGED') {
    fail(
      `The PR for ${branch} is ${state === 'NONE' ? 'not found' : state.toLowerCase()}, not merged.\n` +
        `  Only finish after it is merged. To delete the branch anyway: git switch ${base} && git branch -D ${branch}`,
    )
  }

  step(`Switching to ${base} and pulling`)
  git(['switch', base])
  git(['pull', '--ff-only', 'origin', base])

  // Squash merges leave the branch's own commits unmerged in git's eyes, so -D is needed.
  step(`Deleting ${branch}`)
  git(['branch', '-D', branch])
  git(['fetch', 'origin', '--prune'])
  done(`Done. ${base} is up to date. Start the next task with: npm run task:start -- feature/<name>`)
}

// ---------- entry ----------

const [command, ...rest] = process.argv.slice(2)
const commands = { start, sync, ship, finish }

if (!commands[command]) {
  console.log('Usage: node scripts/git-task.mjs <start|sync|ship|finish> [arg]')
  process.exit(1)
}
commands[command](rest.join(' ').trim())
