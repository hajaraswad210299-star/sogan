// Menulis semua halaman publik ke folder tujuan. Dipanggil oleh console/rakit.mjs.
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import halaman from './halaman.mjs'

export async function bangun(tujuan) {
  for (const [jalur, html] of halaman) {
    const berkas = join(tujuan, jalur)
    await mkdir(dirname(berkas), { recursive: true })
    await writeFile(berkas, html)
  }
  return halaman.length
}
