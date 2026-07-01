import { cpSync, existsSync } from 'node:fs'

if (!existsSync('Projects')) {
  console.warn('Projects folder not found; skipping copy.')
  process.exit(0)
}

cpSync('Projects', 'dist/Projects', { recursive: true })
console.log('Copied Projects/ into dist/Projects')
