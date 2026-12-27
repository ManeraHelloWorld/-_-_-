import { spawn } from 'node:child_process'
import { preview } from 'vite'

const folder = process.argv.includes('--original') ? 'backend' : 'showcase'
const api = spawn(process.execPath, ['../backend/index.js'], { cwd: folder, stdio: ['ignore', 'ignore', 'inherit'] })
process.on('exit', () => api.kill())
api.on('exit', code => process.exit(code ?? 0))

const site = await preview({ preview: { host: '0.0.0.0', port: 3000, strictPort: true } })
site.printUrls()
