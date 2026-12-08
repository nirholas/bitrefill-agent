import { describe, expect, test } from 'bun:test'
import { existsSync, readdirSync, readFileSync } from 'fs'
import { join } from 'path'

const root = join(import.meta.dir, '..')
const srcDir = join(root, 'src')
const localesDir = join(root, 'locales')

const readJson = (path: string) => JSON.parse(readFileSync(path, 'utf8'))
const agentFiles = readdirSync(srcDir).filter((f) => f.endsWith('.json'))

describe('agent definitions in src/', () => {
  test('at least one agent is defined', () => {
    expect(agentFiles.length).toBeGreaterThan(0)
  })

  for (const file of agentFiles) {
    describe(file, () => {
      const agent = readJson(join(srcDir, file))

      test('identifier matches the file name', () => {
        expect(agent.identifier).toBe(file.replace(/\.json$/, ''))
      })

      test('has the metadata the manifest needs', () => {
        expect(typeof agent.meta.title).toBe('string')
        expect(agent.meta.title.length).toBeGreaterThan(0)
        expect(typeof agent.meta.description).toBe('string')
        expect(Array.isArray(agent.meta.tags)).toBe(true)
      })

      test('has a system role and opening message', () => {
        expect(agent.config.systemRole.length).toBeGreaterThan(0)
        expect(agent.config.openingMessage.length).toBeGreaterThan(0)
      })

      test('pluginCount matches the plugins array', () => {
        expect(agent.pluginCount).toBe(agent.plugins.length)
      })
    })
  }
})

describe('locale files in locales/', () => {
  const identifiers = agentFiles.map((f) => f.replace(/\.json$/, ''))
  const localeFiles = readdirSync(localesDir).filter((f) => f.endsWith('.json'))

  test('every locale file belongs to a defined agent', () => {
    for (const file of localeFiles) {
      const owner = identifiers.find((id) => file.startsWith(`${id}.`))
      expect(owner, `${file} has no matching agent in src/`).toBeDefined()
    }
  })

  for (const file of localeFiles) {
    test(`${file} translates title, description and system role`, () => {
      const locale = readJson(join(localesDir, file))
      expect(locale.meta.title.length).toBeGreaterThan(0)
      expect(locale.meta.description.length).toBeGreaterThan(0)
      expect(locale.config.systemRole.length).toBeGreaterThan(0)
    })
  }
})

describe('build script', () => {
  test('writes dist/agents.json listing every agent sorted by identifier', () => {
    const run = Bun.spawnSync(['bun', join(root, 'scripts', 'build.ts')], { cwd: root })
    expect(run.exitCode).toBe(0)
    const manifestPath = join(root, 'dist', 'agents.json')
    expect(existsSync(manifestPath)).toBe(true)
    const ids = readJson(manifestPath).agents.map((a: { identifier: string }) => a.identifier)
    expect(ids).toEqual(agentFiles.map((f) => f.replace(/\.json$/, '')).sort())
  })
})
