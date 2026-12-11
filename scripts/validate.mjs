import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
let checkCount = 0

function check(condition, message) {
  checkCount += 1
  if (!condition) errors.push(message)
}

function read(relativePath) {
  return readFileSync(resolve(root, relativePath), 'utf8')
}

const requiredFiles = [
  'LICENSE',
  'README.md',
  'CONTRIBUTING.md',
  'SECURITY.md',
  'CHANGELOG.md',
  'docs/methodology.md',
  'cordis.patch.yml',
  'commands/decide.md',
  'skills/decision-architect/SKILL.md',
  '.claude-plugin/plugin.json',
  '.github/workflows/validate.yml',
  '.github/ISSUE_TEMPLATE/bug_report.yml',
  '.github/ISSUE_TEMPLATE/feature_request.yml',
  '.github/ISSUE_TEMPLATE/config.yml',
  '.github/pull_request_template.md',
  'scripts/verify-dsh-config.mjs',
]
for (const file of requiredFiles) {
  check(existsSync(resolve(root, file)), `Missing required file: ${file}`)
}

const pkg = JSON.parse(read('package.json'))
const manifest = JSON.parse(read('.claude-plugin/plugin.json'))
check(pkg.name === 'dsh-plugin-decision-architect', 'Unexpected package name')
check(pkg.license === 'MIT', 'package.json must declare MIT license')
check(pkg.scripts?.test === 'node scripts/validate.mjs', 'npm test must run repository validation')
check(pkg.repository?.url === 'git+https://github.com/g-wellsa/dsh-plugin-decision-architect.git', 'Repository URL is incorrect')
check(pkg.dsh?.bundle?.patch === './cordis.patch.yml', 'DSH bundle patch is incorrect')
check(manifest.name === 'decision-architect', 'Claude plugin name must be decision-architect')
check(manifest.license === 'MIT', 'Claude plugin manifest must declare MIT license')
check(manifest.version === pkg.version, 'Package and Claude plugin versions must match')
check(manifest.description?.includes('止损'), 'Claude plugin description must explain stop-loss output')
check(read('LICENSE').includes('Permission is hereby granted'), 'MIT license text is incomplete')
check(read('CHANGELOG.md').includes(`[${pkg.version}]`), 'Current version is missing from CHANGELOG.md')

for (const directory of pkg.files ?? []) {
  check(existsSync(resolve(root, directory)), `Published path does not exist: ${directory}`)
}

const skill = read('skills/decision-architect/SKILL.md')
check(/^---\n[\s\S]*?name: decision-architect\n[\s\S]*?description: >\n[\s\S]*?\n---/.test(skill), 'Skill frontmatter must include name and description')
const command = read('commands/decide.md')
check(command.includes('$ARGUMENTS'), 'Decision command must forward user arguments')
check(command.includes('decision-architect'), 'Decision command must load the expected skill')

const patch = read('cordis.patch.yml')
check(patch.includes('id: decision-architect-skills'), 'DSH provider id is missing')
check(patch.includes("name: '@deepseek-ai/dsh-skill-filesystem'"), 'DSH filesystem provider is missing')
check(patch.includes('providerName: decision-architect'), 'DSH provider name is missing')
check(patch.includes('includeDefaultRoots: false'), 'DSH provider must not duplicate default roots')
check(patch.includes("new URL('skills/', baseUrl)"), 'DSH skill path must follow the installed package')

const markdownFiles = [
  'README.md',
  'CONTRIBUTING.md',
  'SECURITY.md',
  'CHANGELOG.md',
  '.github/pull_request_template.md',
  'docs/architecture-and-uml.md',
  'docs/launch-plan.md',
  'docs/methodology.md',
  'skills/decision-architect/references/01_primitives_guardrails.md',
  'skills/decision-architect/references/02_integration_modes.md',
  'skills/decision-architect/references/03_five_lenses_classics.md',
  'skills/decision-architect/references/04_scene_examples.md',
]
for (const file of markdownFiles) {
  const content = read(file)
  for (const match of content.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const rawTarget = match[1].trim().replace(/^<|>$/g, '')
    const target = rawTarget.split(/\s+/)[0]
    if (!target || target.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(target)) continue
    const pathOnly = target.split('#')[0]
    let decodedPath
    try {
      decodedPath = decodeURIComponent(pathOnly)
    } catch {
      errors.push(`Invalid URL encoding in ${file}: ${target}`)
      continue
    }
    check(existsSync(resolve(root, dirname(file), decodedPath)), `Broken local link in ${file}: ${target}`)
  }
}

const excludedDirectories = new Set(['.git', '.dsh-test', '.kimi-install', 'node_modules', 'NVIDIA Corporation'])
const binaryExtensions = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.zip', '.tgz'])
const secretPatterns = [
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /\b(?:ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|sk-[A-Za-z0-9]{30,})\b/,
]
let scannedFiles = 0
function scan(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!excludedDirectories.has(entry.name)) scan(resolve(directory, entry.name))
      continue
    }
    if (binaryExtensions.has(extname(entry.name).toLowerCase())) continue
    const filePath = resolve(directory, entry.name)
    const content = readFileSync(filePath, 'utf8')
    scannedFiles += 1
    for (const pattern of secretPatterns) {
      check(!pattern.test(content), `Potential credential in ${filePath.slice(root.length + 1)}`)
    }
  }
}
scan(root)

if (errors.length > 0) {
  for (const error of errors) console.error(`FAIL ${error}`)
  console.error(`\n${errors.length} of ${checkCount} checks failed.`)
  process.exit(1)
}
console.log(`Validated ${checkCount} checks across ${scannedFiles} text files.`)
console.log('Repository metadata, local links, skill configuration, and credential scan passed.')
