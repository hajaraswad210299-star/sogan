// Merakit folder dist untuk Vercel: situs publik di akar, console di /admin.
import { cp, mkdir, readdir, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { bangun } from '../situs/bangun.mjs'

const akar = fileURLToPath(new URL('..', import.meta.url))
const dist = join(akar, 'dist')
const lewati = new Set(['console', 'situs', 'dist', 'node_modules', 'vercel.json'])

await rm(dist, { recursive: true, force: true })
await mkdir(dist)
for (const nama of await readdir(akar)) {
  if (nama.startsWith('.') || lewati.has(nama)) continue
  await cp(join(akar, nama), join(dist, nama), { recursive: true })
}
console.log(`${await bangun(dist)} halaman publik ditulis`)
