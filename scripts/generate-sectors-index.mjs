import { writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath, pathToFileURL } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { SECTORS } = await import(pathToFileURL(join(root, 'src/data/sectors.js')).href)

const payload = { generatedAt: new Date().toISOString(), sectors: SECTORS }
writeFileSync(join(root, 'public/sectors-index.json'), JSON.stringify(payload), 'utf8')
console.log(`sectors-index.json: ${SECTORS.length} sectors`)