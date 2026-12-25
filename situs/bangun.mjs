// Menulis semua halaman publik ke folder tujuan, dalam bahasa Indonesia dan Inggris (/en).
// Dipanggil oleh console/rakit.mjs.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import halaman from './halaman.mjs'
import { inggris, kurang, skripInggris } from './inggris.mjs'

const tulis = async (berkas, isi) => { await mkdir(dirname(berkas), { recursive: true }); await writeFile(berkas, isi) }

export async function bangun(tujuan) {
  let n = 0
  for (const [jalur, html] of halaman) {
    const url = jalur === '404.html' ? '/' : '/' + jalur.replace(/\/?index\.html$/, '')
    const isi = { id: url, en: url === '/' ? '/en' : '/en' + url }
    const pasang = (h, bhs) => h.replaceAll('{{url-id}}', isi.id).replaceAll('{{url-en}}', isi.en)
      .replaceAll(`class="lang__opt" href="${isi[bhs]}"`, `class="lang__opt is-active" aria-current="true" href="${isi[bhs]}"`)
    let id = pasang(html, 'id')
    // alamat /en/... yang tidak ada juga jatuh ke 404.html di akar
    if (jalur === '404.html') id = id.replace('<head>', "<head>\n  <script>if (/^\\/en(\\/|$)/.test(location.pathname)) location.replace('/en/404.html');</script>")
    await tulis(join(tujuan, jalur), id)
    await tulis(join(tujuan, 'en', jalur), pasang(inggris(jalur, html), 'en'))
    n += 2
  }
  for (const nama of ['main.js', 'halaman.js']) await tulis(join(tujuan, 'en', nama), skripInggris(await readFile(new URL(`../${nama}`, import.meta.url), 'utf8')))
  if (kurang.size) throw new Error(`Belum ada terjemahan Inggris (tambahkan di situs/en.json atau situs/en-skrip.txt):\n${[...kurang].map(([s, h]) => `  ${h}: ${s}`).join('\n')}`)
  return n
}
