import type { Context } from '@deepseek-ai/cordis'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

export const name = 'decision-architect'

export interface Config {
  enableStrictRedTeam?: boolean
}

export function apply(ctx: Context, config: Config = { enableStrictRedTeam: true }) {
  const __dirname = dirname(fileURLToPath(import.meta.url))
  const skillRoot = resolve(__dirname, '../skills')

  ctx.on('ready', () => {
    const logger = ctx.logger?.('decision-architect')
    logger?.info(`Loaded Decision Architect skill root: ${skillRoot} (strictRedTeam=${config.enableStrictRedTeam})`)
  })
}
