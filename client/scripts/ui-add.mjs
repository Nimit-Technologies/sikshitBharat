// Wrapper around `shadcn add`: the CLI currently writes `import { cn } from "cn"`
// in JS projects, so after adding we point that import at our utils file.
import { spawnSync } from 'node:child_process'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const args = process.argv.slice(2)
const res = spawnSync('npx', ['shadcn', 'add', ...args], { stdio: 'inherit', shell: true })
if (res.status !== 0) process.exit(res.status ?? 1)

const uiDir = join(import.meta.dirname, '../src/shared/components/ui')
for (const file of readdirSync(uiDir).filter((f) => f.endsWith('.jsx'))) {
  const path = join(uiDir, file)
  const src = readFileSync(path, 'utf8')
  const fixed = src.replace(/from ["']cn["']/g, 'from "@/shared/lib/utils"')
  if (fixed !== src) writeFileSync(path, fixed)
}

// The CLI also adds an unrelated npm package named `cn`; drop it if present.
const pkg = JSON.parse(readFileSync(join(import.meta.dirname, '../package.json'), 'utf8'))
if (pkg.dependencies?.cn) spawnSync('npm', ['uninstall', 'cn'], { stdio: 'inherit', shell: true })
