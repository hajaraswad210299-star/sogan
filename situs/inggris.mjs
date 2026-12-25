// Membuat versi Inggris dari halaman Indonesia yang sudah jadi.
// Semua terjemahan ada di en.json; rakitan gagal kalau ada teks yang belum diterjemahkan.
import { readFileSync } from 'node:fs'
import { NOMOR_WA } from './data.mjs'

const K = JSON.parse(readFileSync(new URL('./en.json', import.meta.url), 'utf8'))
const rapi = (s) => s.replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
const WAKTU = { Senin: 'Monday', Selasa: 'Tuesday', Rabu: 'Wednesday', Kamis: 'Thursday', Jumat: 'Friday', Sabtu: 'Saturday', Minggu: 'Sunday', Sen: 'Mon', Sel: 'Tue', Rab: 'Wed', Kam: 'Thu', Jum: 'Fri', Sab: 'Sat', Min: 'Sun', Jan: 'Jan', Feb: 'Feb', Mar: 'Mar', Apr: 'Apr', Mei: 'May', Jun: 'Jun', Jul: 'Jul', Agu: 'Aug', Sep: 'Sep', Okt: 'Oct', Nov: 'Nov', Des: 'Dec', Desember: 'December' }
const SATUAN = { orang: 'person', peserta: 'person', kamar: 'room', malam: 'night', porsi: 'portion', gelas: 'glass', botol: 'bottle', pincuk: 'leaf bowl', jam: 'hour', '½ hari': 'half day', set: 'set', paket: 'box' }
const banyak = (n) => (n === '1' ? 'person' : 'people')

// Bentuk yang berulang: harga, tanggal, kapasitas, nomor foto, judul halaman, pesan WhatsApp.
const ATURAN = [
  [/^(\d+[–-])?(\d+) orang$/, (_, a, b) => `${a || ''}${b} ${a ? 'people' : banyak(b)}`],
  [/^Maks\. (\d+) orang$/, (_, n) => `Up to ${n} people`],
  [/^(\d+) kamar$/, (_, n) => `${n} room${n === '1' ? '' : 's'}`],
  [/^Foto (\d+) dari (\d+)$/, (_, a, b) => `Photo ${a} of ${b}`],
  [/^(\d+) \/ (\d+) foto$/, (_, a, b) => `${a} / ${b} photos`],
  [/^(Termasuk dalam )?(Paket|PAKET) ([A-H])$/, (_, t, p, h) => (t ? 'Included in ' : '') + (p === 'PAKET' ? 'PACKAGE ' : 'Package ') + h],
  [/^Rp ([\d.]+) (\d+) buah$/, (_, h, n) => `Rp ${h} for ${n} pieces`],
  [/^Rp ([\d.]+)( \/ | per )([^/]+)$/, (_, h, s, u, t) => `Rp ${h}${s}${SATUAN[u] || t(u)}`],
  [/^(?:(Sen|Sel|Rab|Kam|Jum|Sab|Min), )?(\d+(?:–\d+)?) (Jan|Feb|Mar|Apr|Mei|Jun|Jul|Agu|Sep|Okt|Nov|Des)( \d{4})?$/, (_, h, d, b, y) => `${h ? WAKTU[h] + ', ' : ''}${d} ${WAKTU[b]}${y || ''}`],
  [/^Rp [\d.]+$/, (s) => s],
  [/^\/ (\S+|½ hari)$/, (_, u, t) => `/ ${SATUAN[u] || t(u)}`],
  [/^(\d+) menit$/, (_, n) => `${n} minutes`],
  [/^Halo Pokdarwis Sogan, saya mau pesan (.+?)(?: dari (.+?))? \((Rp [^)]+)\)\. • Tanggal & jam: • Jumlah:$/, (_, x, d, h, t) => `Hello Pokdarwis Sogan, I’d like to order ${dua(x, t)} (${t(h)}). • Date & time: • Quantity:`],
  [/^Halo Pokdarwis Sogan, saya mau pesan (.+?) dari (.+?) \((Rp [^)]+)\)\. • Jumlah: • Ambil di desa \/ kirim ke:$/, (_, x, d, h, t) => `Hello Pokdarwis Sogan, I’d like to order ${dua(x, t)} from ${d} (${h}). • Quantity: • Pick up in the village / send to:`],
  [/^Halo Pokdarwis Sogan, saya mau (daftar|tanya soal) (.+?) \((.+?), ([\d.–]+)\)\. • Nama: • Jumlah orang:$/, (_, a, x, w, j, t) => `Hello Pokdarwis Sogan, ${a === 'daftar' ? 'I’d like to sign up for' : 'I have a question about'} ${dua(x, t)} (${t(w)}, ${j}). • Name: • Number of people:`],
  [/^(.+) — (Desa Wisata Sogan|Homestay Desa Sogan|Kuliner Desa Sogan|Produk Desa Sogan|Agenda Desa Sogan|Kabar Desa Sogan)$/, (_, x, e, t) => `${t(x)} — ${{ 'Desa Wisata Sogan': 'Desa Wisata Sogan', 'Homestay Desa Sogan': 'Homestay in Desa Sogan', 'Kuliner Desa Sogan': 'Food in Desa Sogan', 'Produk Desa Sogan': 'Made in Desa Sogan', 'Agenda Desa Sogan': 'Events in Desa Sogan', 'Kabar Desa Sogan': 'Desa Sogan News' }[e]}`],
]
// pengelola membaca pesannya, jadi nama aslinya ikut ditulis
function dua(x, t) { const y = t(x); return y === x ? y : `${y} (${x})` }

export const kurang = new Map()
const penerjemah = (hal) => {
  const khusus = K.halaman[hal] || {}
  const cari = (s) => {
    if (!/[A-Za-z]/.test(s)) return s
    if (khusus[s] !== undefined) return khusus[s]
    if (K.teks[s] !== undefined) return K.teks[s]
    if (WAKTU[s]) return WAKTU[s]
    const wajib = (x) => { const y = cari(x); if (y === null) throw 0; return y }
    for (const [pola, jadi] of ATURAN) { const m = s.match(pola); if (m) try { return jadi(...m.slice(0, pola.exec(s).length), wajib) } catch (e) { if (e !== 0) throw e } }
    if (s.includes(' · ')) { const b = s.split(' · ').map(cari); if (b.every((x) => x !== null)) return b.join(' · ') }
    return null
  }
  const t = (asli) => {
    const s = rapi(asli)
    const y = cari(s)
    if (y === null) { if (!kurang.has(s)) kurang.set(s, hal); return s }
    return y
  }
  return t
}

const ATRIBUT = /(\s(?:alt|aria-label|placeholder|title|content|data-caption|data-ph|data-cursor|data-segera|data-awal|data-hitung)=")([^"]*)(")/g
const TAK_TERJEMAH = /^(\/|https?:|#|width=|noindex)/
const esc = (s) => s.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
// tautan dalam situs pindah ke /en; aset, skrip, dan /admin tetap
export const keEn = (u) => (/^\/(?!assets\/|admin|en(\/|$)|[\w-]+\.\w+$)/.test(u) ? (u === '/' ? '/en' : u.replace(/^\/(?=[#?])/, '/en').replace(/^\/(?!en([#?]|$))/, '/en/')) : u)
const KUNCI_JSON = new Set(['label', 'biaya', 'tempat', 'judul', 'sub', 'nama', 'item', 'satuan', 'kembali', 'title', 'desc', 'for', 'price', 'panitia', 'musimTeks', 'sesi', 'jam'])

export const inggris = (jalur, html) => {
  const hal = jalur.replace(/\/?index\.html$/, '').replace(/\.html$/, '')
  const t = penerjemah(hal)
  const json = (v, k = '') => {
    if (Array.isArray(v)) return k === 'link' ? [t(v[0]), keEn(v[1])] : v.map((x) => json(x, k))
    if (v && typeof v === 'object') { const o = Object.fromEntries(Object.entries(v).map(([a, b]) => [a, json(b, a)])); if (typeof v.nama === 'string' && o.nama !== v.nama) o.asli = v.nama; return o }
    if (typeof v !== 'string') return v
    if (k === 'href') return keEn(v)
    return KUNCI_JSON.has(k) ? (k === 'label' && K.json[v]) || t(v) : v
  }
  const tag = (s) => {
    let h = s.replace(ATRIBUT, (m, a, v, z) => (!/[A-Za-z]/.test(v) || TAK_TERJEMAH.test(v) || /name="(viewport|robots|theme-color)"|property="og:image"/.test(s) ? m : a + esc(t(v)) + z))
    const w = h.match(/data-wa="([^"]*)"/)
    if (w) { const x = t(w[1]).replace(/ (?=• )/g, '\n'); h = h.replace(w[0], () => `data-wa="${esc(x)}"`).replace(/href="https:\/\/wa\.me\/[^"]*"/, () => `href="https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(x)}"`) }
    if (!/\slang="/.test(h) || /^<html/.test(h)) h = h.replace(/(\shref=")([^"]*)"/, (_, a, u) => `${a}${keEn(u)}"`)
    return h
  }
  // urutan: skrip JSON, skrip/gaya lain dibiarkan, tag, lalu teks di antaranya
  return html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>)/g).map((b, i) => {
    if (i % 2) {
      const j = b.match(/^(<script type="application\/json"[^>]*>)([\s\S]*)(<\/script>)$/)
      if (j) return j[1] + JSON.stringify(json(JSON.parse(j[2]))).replace(/</g, '\\u003c') + j[3]
      if (/^<script[^>]*src="\/(main|halaman)\.js"/.test(b)) return b.replace('src="/', 'src="/en/')
      return /^<(script|style|!)/.test(b) ? b : tag(b)
    }
    if (!/[A-Za-z]/.test(b)) return b.replace(/^(\s*\d),(\d\s*)$/, '$1.$2') // 4,8 → 4.8
    const [, a, isi, z] = b.match(/^(\s*)([\s\S]*?)(\s*)$/)
    return a + t(isi).replace(/&(?!\w+;)/g, '&amp;') + z
  }).join('').replace('<html lang="id"', '<html lang="en"')
}

// Teks di dalam main.js dan halaman.js: potongan "asli ⇒ Inggris" di en-skrip.txt, diganti saat dirakit.
const POTONGAN = readFileSync(new URL('./en-skrip.txt', import.meta.url), 'utf8').split(/\r?\n/).filter((b) => b.includes(' ⇒ ')).map((b) => b.split(' ⇒ '))
const terpakai = new Set()
let berkas = 0
export const skripInggris = (js) => {
  let h = js
  for (const [a, b] of POTONGAN) if (h.includes(a)) { h = h.split(a).join(b); terpakai.add(a) }
  if (++berkas === 2) POTONGAN.forEach(([a]) => { if (!terpakai.has(a)) kurang.set(a, 'en-skrip.txt, potongan ini tidak ada lagi di skrip') })
  return h.replace(/href="(\/(?!assets\/)[^"]*)"/g, (_, u) => `href="${u.startsWith('/en') ? u : '/en' + (u === '/' ? '' : u)}"`)
}
