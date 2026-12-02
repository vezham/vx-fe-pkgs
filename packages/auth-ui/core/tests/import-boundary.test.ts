import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const forbiddenImports = [
  'react',
  'solid-js',
  '@tanstack/react-query',
  '@tanstack/solid-query'
]

const sourceFiles = (dir: string): string[] => {
  return readdirSync(dir).flatMap(entry => {
    const path = join(dir, entry)
    const stat = statSync(path)

    if (stat.isDirectory()) return sourceFiles(path)
    if (/\.(ts|tsx)$/.test(path)) return [path]
    return []
  })
}

describe('core query boundary', () => {
  it.each(['.', '../react', '../../core/react'])(
    'keeps typecheck artifacts outside published output for %s',
    packageDir => {
      const root = resolve(packageDir)
      const config = JSON.parse(
        readFileSync(join(root, 'tsconfig.lib.json'), 'utf8')
      ) as {
        compilerOptions: { outDir: string; tsBuildInfoFile: string }
      }
      const manifest = JSON.parse(
        readFileSync(join(root, 'package.json'), 'utf8')
      ) as {
        files: string[]
      }
      const dist = join(root, 'dist')
      for (const artifact of [
        config.compilerOptions.outDir,
        config.compilerOptions.tsBuildInfoFile
      ]) {
        const relativeToDist = relative(dist, resolve(root, artifact))
        expect(relativeToDist.startsWith('..')).toBe(true)
      }
      expect(manifest.files).toContain('dist')
      expect(manifest.files).not.toContain('out-tsc')
    }
  )

  it('does not expose the aggregate plugins subpath', () => {
    const packageJson = JSON.parse(readFileSync('package.json', 'utf8')) as {
      exports: Record<string, unknown>
    }
    const viteConfig = readFileSync('vite.config.ts', 'utf8')

    expect(packageJson.exports['./plugins']).toBeUndefined()
    expect(viteConfig).not.toContain('plugins: "src/plugins.ts"')
  })

  it('does not import framework runtimes', () => {
    const files = sourceFiles('src')
    const offenders = files.flatMap(file => {
      const text = readFileSync(file, 'utf8')
      return forbiddenImports
        .filter(specifier =>
          new RegExp(`\\bfrom\\s+(['"])${specifier}(?:/[^'"]*)?\\1`).test(text)
        )
        .map(specifier => `${file}: ${specifier}`)
    })

    expect(offenders).toEqual([])
  })
})
