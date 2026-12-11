import { readFileSync } from 'node:fs'

const configPath = process.argv[2]
if (!configPath) {
  console.error('Usage: node scripts/verify-dsh-config.mjs <dump-config.yml>')
  process.exit(1)
}

const config = readFileSync(configPath, 'utf8')
const section = config.split('# == dsh-plugin-decision-architect')[1]
const normalizedSection = section?.replace(/\s+/g, ' ')
const checks = [
  [Boolean(section), 'plugin section is present'],
  [section?.includes('id: decision-architect-skills'), 'skill provider id is registered'],
  [section?.includes("name: '@deepseek-ai/dsh-skill-filesystem'"), 'filesystem skill provider is used'],
  [section?.includes('providerName: decision-architect'), 'provider name is isolated'],
  [section?.includes('includeDefaultRoots: false'), 'default roots are not duplicated'],
  [section?.includes('customSkillDirs:'), 'custom skill directory is configured'],
  [normalizedSection?.includes("new URL('skills/', baseUrl)"), 'skill directory follows the installed package'],
]

const failed = checks.filter(([passed]) => !passed)
for (const [passed, message] of checks) {
  console.log(`${passed ? 'PASS' : 'FAIL'} ${message}`)
}
if (failed.length > 0) process.exit(1)
console.log('DSH installation smoke test passed.')
