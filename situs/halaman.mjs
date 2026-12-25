// Isi tiap halaman publik. Setiap entri: [berkas keluaran, html].
import { readFileSync } from 'node:fs'
import { KEGIATAN, PAKET, KULINER, HOMESTAY, PRODUK, UMKM, AGENDA, KABAR, GALERI, PRIVASI, SYARAT, FAS_KEGIATAN, rp } from './data.mjs'
import { esc, ik, foto, json, wa, panah, rencana, ajakan, halaman, hero, chips, catatan, label, strip, kartuKegiatan, kartuKuliner, kartuProduk, kartuRumah, kartuKabar, kartuPaket, badge, baris, aman, bayar, langkah, fasilitas, tautanKartu, detail, panel, barBawah } from './bagian.mjs'

const cari = (daftar, kunci, bidang = 'slug') => daftar.find((x) => x[bidang] === kunci)
const jarak = '<div class="jarak" aria-hidden="true"></div>'
const tombolHijau = (t, attr) => `<button type="button" class="btn-hijau" ${attr}>${t} ${ik('panah')}</button>`
const tautHijau = (t, attr) => `<a class="btn-hijau" ${attr}>${t} ${ik('panah')}</a>`
const fotoJson = (daftar, ket) => json('foto', daftar.map((f, i) => ({ foto: f, judul: ket, sub: `Foto ${i + 1} dari ${daftar.length}` })))
const gelar = (p) => `${p.judul[0]} ${p.judul[1]}`.trim()
const hasil = []
const tulis = (jalur, opsi) => hasil.push([jalur, halaman(opsi)])

/* ================= Beranda ================= */
const baca = (n) => readFileSync(new URL(n, import.meta.url), 'utf8')
const PAKET_HOME = PAKET.map((p) => ({ k: p.k.toUpperCase(), title: p.nama, desc: p.singkat, for: p.cocokSingkat, price: `${rp(p.harga)} / ${p.satuan || 'orang'}`, photo: `/assets/foto/${p.foto}-k.webp`, bg: `/assets/foto/${p.hero}.webp`, href: `/wisata/${p.slug}` }))
tulis('index.html', {
  judul: 'Sogan — Desa Wisata', desc: 'Membajak sawah, dolanan, rasa dapur desa, dan tradisi yang masih dijaga warga Sogan, Kulon Progo.', aktif: 'beranda', beranda: true,
  isi: baca('beranda.html').replace('{{paket}}', json('paket-home', PAKET_HOME)).replace('{{ajakan}}', ajakan)
    .replace('{{pk-kartu}}', PAKET.map((p) => `
          <a class="pk-kartu" href="/wisata/${p.slug}"><span class="pk-kartu__foto">${foto(p.foto)}</span><span class="pk-kartu__isi">${badge()}<strong class="h-28">${p.nama}</strong><span class="small muted">${p.singkat}</span><span class="pk-kartu__kaki"><span><span class="small muted">Cocok untuk</span><b>${p.cocokSingkat}</b></span><span class="pk-kartu__harga">${rp(p.harga)}<small class="small muted">per ${p.satuan || 'orang'}</small></span></span></span></a>`).join('')),
})

/* ================= Embung ================= */
const CARA = [['Bersantai & nongkrong', 'Ngobrol di gazebo sampai senja.', 'gazebo'], ['Olahraga ringan', 'Jogging pagi dan bersepeda santai.', 'jogging'], ['Kumpul & rapat', 'Ruang terbuka untuk keluarga dan komunitas.', 'kebun'], ['Memancing', 'Area mancing mulai 10.00, Rp 15.000 per jam.', 'mancing']]
const HARI = [['06.00', 'Kabut di atas air', 'Air masih tenang, kabut belum naik.', 'jogging'], ['10.00', 'Area mancing dibuka', 'Sewa lapak Rp 15.000 per jam.', 'mancing'], ['15.30', 'Senja di gazebo', 'Ngopi sambil menunggu matahari turun.', 'gazebo'], ['18.00', 'Embung tutup', 'Pulang lewat jalur sawah sebelum gelap.', 'embung']]
tulis('embung/index.html', {
  judul: 'Embung Sogan — Desa Wisata Sogan', desc: 'Ruang santai warga di tepi air. Buka setiap hari 06.00–18.00, tiket Rp 5.000, 10 menit dari Bandara YIA.', aktif: 'embung', og: 'embung', kelas: 'hal-embung',
  isi: `${hero({ foto: 'embung', atas: 'Embung Sogan', judul: ['Pelan-pelan,', 'di tepi air.'], fakta: 'Buka setiap hari 06.00–18.00 · Tiket Rp 5.000' })}
    <section class="e-tentang"><p class="caps muted">01 — Tentang embung</p><p class="h-56 e-tentang__t" data-terang>Embung ini dirawat warga sebagai ruang bersama, tempat orang datang tanpa rencana — lalu pulang lebih tenang, membawa cerita dari tepi air.</p></section>
    <section class="angka">
      <article class="angka__k" data-rise><div class="angka__foto">${['gazebo', 'jogging', 'kebun', 'mancing', 'angkringan', 'embung', 'gogoh', 'outbound'].map((f) => foto(f, { sizes: '60px' })).join('')}</div><div><p class="small muted">Kegiatan di tepi air</p><p class="serif-72">4</p></div></article>
      <article class="angka__k angka__k--hijau" data-rise><p class="small">Tiket masuk</p><span class="angka__tiket">${ik('tiket')}</span><div><p class="serif-72">Rp <span data-countup="5000">5.000</span></p><p class="small">per orang, bayar di pintu masuk</p></div></article>
      <article class="angka__k" data-rise><p class="body muted">Dari Bandara YIA, cukup sekali jalan.</p><div class="angka__jarak">${foto('jogging', { sizes: '80px' })}<div><p class="serif-72" data-countup="10">10</p><p class="small muted">menit dari YIA · 6,3 km</p></div></div></article>
      <article class="angka__k angka__k--foto" data-rise>${foto('gazebo')}<p class="small">Buka setiap hari</p><div><p class="serif-72">06.00</p><p class="small">sampai 18.00</p></div></article>
    </section>
    <section class="cara"><div class="cara__panel" data-cara>
      <div class="kepala2"><div><p class="caps muted">02 — Kegiatan</p><h2 class="h-56" data-split>Empat Cara<br /><em class="green">Menikmati Embung.</em></h2></div><p class="body muted"><span class="hanya-besar">Arahkan kursor ke kegiatan untuk melihat suasananya.</span><span class="hanya-kecil">Ketuk kegiatan untuk melihat suasananya.</span></p></div>
      <div class="cara__daftar">${CARA.map(([a, b, f], i) => `<div class="cara__item${i === 1 ? ' is-active' : ''}" data-cara-item data-foto="/assets/foto/${f}-k.webp"><button type="button" class="cara__baris" aria-expanded="${i === 1}"><span class="mono cara__no">0${i + 1}</span><span class="cara__nama">${a}</span><span class="body muted cara__ket">${b}</span>${ik('panah')}</button><div class="cara__buka"><div>${foto(f, { alt: a })}<p class="body muted">${b}</p></div></div></div>`).join('')}</div>
      <div class="cara__foto" data-cara-foto aria-hidden="true"><img src="/assets/foto/jogging-k.webp" alt="" class="is-on" /></div>
    </div></section>
    <section class="lomba"><div class="lomba__panel" data-tumbuh>
      <div class="lomba__bg" aria-hidden="true">${foto('mancing', { sizes: '100vw', attr: 'data-parallax-img' })}</div>
      <div class="lomba__atas"><span class="caps">03 — Agenda rutin</span><span class="body">Terbuka untuk umum dan pemancing lokal.</span><span class="label-strong">Setiap Minggu</span></div>
      <div class="lomba__bawah"><div><h2 class="h-88" data-split>Lomba Pancing<br /><em>Mingguan.</em></h2><p class="lomba__pil"><span class="glass">Minggu · 06.30–10.00</span><span class="glass">Rp 25.000 / peserta</span><span class="glass">Tepi embung</span></p></div>
        <div class="lomba__info"><p><span>Berikutnya</span><b data-minggu>setiap Minggu</b></p><p><span>Daftar</span><b>Maks. Sabtu 17.00</b></p><a class="btn-terang" ${wa('Halo Pokdarwis Sogan, saya mau daftar Lomba Pancing Mingguan.')} data-wa-minggu>Daftar lewat WhatsApp ${ik('panah')}</a></div></div>
    </div></section>
    <section class="sehari"><div class="kepala2"><div><p class="caps muted">04 — Satu hari di embung</p><h2 class="h-56" data-split>Dari Kabut Pagi<br /><em class="green">Sampai Senja.</em></h2></div><p class="body muted">Buka setiap hari, 06.00–18.00. Datang jam berapa pun, selalu ada yang bisa dinikmati.</p></div>
      <div class="busur" data-busur><svg class="busur__garis" viewBox="0 0 1280 200" fill="none" aria-hidden="true"><mask id="buka"><path data-busur-tutup d="M40 190C340-35 940-35 1240 190" stroke="#fff" stroke-width="6" pathLength="1"/></mask><path d="M40 190C340-35 940-35 1240 190" stroke="#c8a24b" stroke-width="1.5" stroke-dasharray="4 8" stroke-linecap="round" mask="url(#buka)"/></svg>
        ${HARI.map(([j, a, b, f], i) => `<article class="busur__k busur__k--${i + 1}" data-jam="${j}"><i class="busur__titik"></i>${foto(f, { alt: a })}<p class="serif-72">${j}</p><div><p class="h-22">${a}</p><p class="small">${b}</p></div></article>`).join('')}</div></section>
    ${ajakan}`,
})

/* ================= Wisata ================= */
const saklar = (aktif) => `<section class="saklar">${[['paket', '/wisata', 'Paket', 'Sudah disusun warga, tinggal datang.', 8], ['kegiatan', '/wisata/kegiatan', 'Kegiatan satuan', 'Pilih sendiri, bisa digabung.', 12]].map(([k, h, a, b, n]) => `<a href="${h}" class="saklar__k${aktif === k ? ' is-active' : ''}"${aktif === k ? ' aria-current="page"' : ''}><span><strong class="h-28">${a}</strong><span class="small">${b}</span></span><span class="serif-40">${n}</span></a>`).join('')}</section>`
const heroWisata = hero({ foto: 'panen', atas: 'Wisata', judul: ['Ikut Langsung,', 'Bukan Cuma Melihat.'], fakta: '8 paket · 12 kegiatan' })
tulis('wisata/index.html', {
  judul: 'Paket Wisata — Desa Wisata Sogan', desc: 'Delapan paket yang disusun warga Sogan untuk sekolah, keluarga, rombongan, dan komunitas. Mulai Rp 65.000 per orang.', aktif: 'wisata', og: 'panen',
  isi: `${heroWisata}${saklar('paket')}
    <div data-saring data-parameter="untuk" data-jenis="paket" data-awal="Harga sudah termasuk pemandu dan alat">
      <section class="saring saring--rapat"><div class="saring__kiri"><span class="small muted">Cocok untuk</span>${chips('Cocok untuk', [['semua', 'Semua'], ['sekolah', 'Sekolah'], ['keluarga', 'Keluarga'], ['rombongan', 'Rombongan'], ['komunitas', 'Komunitas']], 'semua')}<button type="button" class="chip chip--orang" data-orang hidden></button></div>${catatan('Harga sudah termasuk pemandu dan alat')}</section>
      <section class="isi"><div class="grid3" data-isi>${PAKET.filter((p) => !p.embung).map(kartuPaket).join('')}
        <article class="susun" data-kartu data-tetap><p class="caps">RENCANA SENDIRI</p><h3 class="h-44">Susun harimu <em>sendiri.</em></h3><p class="body">Pilih dari Kegiatan satuan dan Kuliner, kabari tanggal dan jumlah orang. Pengelola menyusunkan untukmu.</p>${panah('Susun rencanamu', { attr: 'href="/#rencana" data-to-planner' })}</article></div>
        <div data-kelompok><div class="kelompok">${label('Paket di tepi embung')}</div><div class="grid3">${PAKET.filter((p) => p.embung).map(kartuPaket).join('')}</div></div>
        <div class="kosong" data-kosong hidden><img src="/assets/ilustrasi-kosong.svg" width="320" height="224" alt="" /><h3 class="h-36">Belum ada paket yang pas</h3><p class="body muted">Paket komunitas paling besar untuk 150 orang (Paket G). Coba bagi jadi dua rombongan, atau minta kami siapkan paket khusus.</p><div class="kosong__aksi">${tautHijau('Tanya paket khusus', wa('Halo Pokdarwis Sogan, saya mau tanya paket khusus untuk rombongan besar.'))}<button type="button" class="btn-garis" data-hapus-orang>Hapus filter jumlah orang</button></div></div>
      </section></div>
    ${strip('Lebih dari 40 orang? Ambil Paket G, atau kami siapkan jadwal khusus untuk rombonganmu.', 'Hubungi pengelola', 'href="/hubungi"')}${jarak}${ajakan}`,
})
tulis('wisata/kegiatan/index.html', {
  judul: 'Kegiatan Satuan — Desa Wisata Sogan', desc: '12 kegiatan bersama warga: membajak, menanam, gogoh iwak, membatik, dolanan. Mulai Rp 35.000 per orang.', aktif: 'wisata', og: 'bajak',
  isi: `${heroWisata}${saklar('kegiatan')}
    <div data-saring data-parameter="untuk" data-awal="12 kegiatan · mulai Rp 35.000 / orang" data-hitung="{n} dari 12 kegiatan">
      <section class="saring saring--rapat">${chips('Jenis kegiatan', [['semua', 'Semua'], ['pertanian', 'Pertanian &amp; Perikanan'], ['budaya', 'Budaya &amp; Kesenian'], ['kerajinan', 'Kerajinan'], ['dolanan', 'Dolanan'], ['sekolah', 'Edukasi sekolah']], 'semua')}${catatan('12 kegiatan · mulai Rp 35.000 / orang')}</section>
      <section class="isi"><div class="grid3 dua" data-isi>${KEGIATAN.map(kartuKegiatan).join('')}</div></section></div>
    ${strip('Kegiatan sawah ikut musim. Tanggalnya kami pastikan lewat WhatsApp.', 'Tanya jadwal', wa('Halo Pokdarwis Sogan, saya mau tanya jadwal kegiatan sawah musim ini.'))}
    <section class="sorot"><div class="sorot__panel" data-tumbuh><div class="sorot__bg" aria-hidden="true">${foto('kelas-sawah', { sizes: '100vw', attr: 'data-parallax-img' })}</div><p class="label">Edukasi sekolah</p><div><h2 class="h-64" data-split>Kelas Hari Ini<br /><em>di Sawah.</em></h2><p class="body-l">Menanam, dolanan, dan membatik bersama warga.</p>${panah('Ajak sekolahmu', { nada: 'light', attr: wa('Halo Pokdarwis Sogan, saya dari sekolah dan mau tanya kunjungan edukasi.') })}</div></div></section>
    ${jarak}${ajakan}`,
})

const isiKartu = (x) => {
  if (!x.jenis) return `<div class="kartu kartu--isi" data-rise><span class="kartu__foto">${foto(x.foto, { alt: x.nama, attr: 'class="zoom"' })}</span><span class="kartu__kat">${x.kat}</span><h3 class="h-28">${x.nama}</h3><p class="small muted">${x.info}</p></div>`
  if (x.jenis === 'kuliner') return kartuKuliner(cari(KULINER, x.slug))
  if (x.jenis === 'homestay') return kartuRumah(cari(HOMESTAY, x.slug))
  const a = cari(KEGIATAN, x.slug)
  return x.catatan ? kartuKegiatan(a).replace(/<p class="small muted kartu__bawah">[\s\S]*?<\/p>/, `<p class="small muted kartu__bawah"><span>${x.catatan}</span></p>`) : kartuKegiatan(a)
}
for (const p of PAKET) {
  const satuan = p.satuan || 'orang'
  tulis(`wisata/${p.slug}/index.html`, {
    judul: `${p.nama} · Paket ${p.k.toUpperCase()} — Desa Wisata Sogan`, desc: `${p.desc} ${rp(p.harga)} per ${satuan}.`, aktif: 'wisata', kelas: 'ada-bbar', og: p.hero,
    bar: barBawah(`Paket ${p.k.toUpperCase()}`, `${rp(p.harga)} <span>/ ${satuan}</span>`, tombolHijau('Cek ketersediaan', 'data-pesan')),
    isi: `${hero({ foto: p.hero, atas: [['Wisata', '/wisata'], [`Paket ${p.k.toUpperCase()}`]], judul: p.judul, detail: true, satuBaris: true, galeri: p.galeri.length })}
      ${detail({
        lead: p.lead,
        cerita: `<div class="blok">${label(p.isiJudul)}<div class="grid2 dua">${p.isi.map(isiKartu).join('')}</div></div>`,
        sesudah: `${fasilitas(p.fas)}<div class="blok">${label('Cocok untuk')}<p class="h-22">${p.cocok}</p></div>`,
        panel: panel({ judul: 'Info kunjungan', harga: rp(p.harga), per: satuan, atasHarga: p.sesi ? 'Harga sewa' : 'Harga', cek: p.termasuk, info: p.info, tombol: tombolHijau('Cek ketersediaan', 'data-pesan'), bawah: p.sesi ? 'Lihat sesi kosong, lalu pesan tanpa login.' : 'Lihat slot kosong, lalu pesan tanpa login.', ekstra: p.proposal ? `<a class="tautan-ik" ${wa(`Halo Pokdarwis Sogan, saya minta proposal rombongan untuk Paket ${p.k.toUpperCase()} · ${p.nama}.`)}>${ik('unduh')}Minta proposal rombongan (PDF)</a>` : '' }),
        terkaitJudul: 'Paket lain', terkait: p.terkait.map((k) => kartuPaket(cari(PAKET, k, 'k'))).join(''),
      })}
      ${fotoJson(p.galeri, p.nama)}${json('pesan', { jenis: p.sesi ? 'sesi' : 'paket', label: 'Paket', nama: p.nama, item: `Paket ${p.k.toUpperCase()} · ${p.nama}`, harga: p.harga, satuan, min: p.min, maks: p.maks, jam: p.jam, musim: p.musim, musimTeks: p.musimTeks, tambah: p.tambah, sesi: p.sesi, kembali: 'halaman paket' })}`,
  })
}
for (const x of KEGIATAN) {
  const p = cari(PAKET, x.paket, 'k')
  const info = [x.jadwal && ['Jadwal', x.jadwal], x.durasi && ['Durasi', x.durasi], x.maks && ['Kapasitas', `${x.min}–${x.maks} orang`], ['Lokasi', x.lokasi], ['Narahubung', 'Pokdarwis Sogan via WhatsApp'], x.bawa && ['Bawa', x.bawa], ['Pembayaran', 'DP 50% via transfer/QRIS, sisa di lokasi']].filter(Boolean)
  tulis(`wisata/kegiatan/${x.slug}/index.html`, {
    judul: `${x.nama} — Desa Wisata Sogan`, desc: `${x.lead.join(' ')} ${rp(x.harga)} per orang.`, aktif: 'wisata', kelas: 'ada-bbar', og: x.foto,
    bar: barBawah(x.nama, `${rp(x.harga)} <span>/ orang</span>`, tombolHijau('Cek ketersediaan', 'data-pesan')),
    isi: `${hero({ foto: x.foto, atas: [['Wisata', '/wisata/kegiatan'], [x.kat.replace('&', '&amp;')]], judul: x.judul, detail: true, satuBaris: true, galeri: x.galeri.length })}
      ${detail({
        lead: x.lead,
        cerita: x.langkah ? `<div class="blok">${label('Yang kamu lakukan')}${langkah(x.langkah)}</div>` : '',
        sesudah: `${tautanKartu({ href: `/wisata/${p.slug}`, f: p.foto, atas: `${x.paket === 'b' && x.slug !== 'egrang' && x.slug !== 'dakon' ? 'Bisa ditambahkan ke' : 'Termasuk dalam'} Paket ${p.k.toUpperCase()}`, judul: p.nama, bawah: `${rp(p.harga)} per ${p.satuan || 'orang'}` })}${fasilitas(FAS_KEGIATAN)}`,
        panel: panel({ judul: 'Info kunjungan', harga: rp(x.harga), per: 'orang', cek: x.termasuk || 'Termasuk pemandu dan alat', info, tombol: tombolHijau('Cek ketersediaan', 'data-pesan'), bawah: 'Pesan WhatsApp sudah terisi nama kegiatan ini.' }),
        terkaitJudul: 'Bisa digabung dengan', terkait: x.terkait.map((s) => kartuKegiatan(cari(KEGIATAN, s))).join(''),
      })}
      ${fotoJson(x.galeri, x.nama)}${json('pesan', { jenis: 'kegiatan', label: 'Kegiatan', nama: x.nama, item: x.nama + (x.jam ? ` · ${x.jam}` : ''), harga: x.harga, satuan: 'orang', min: x.min || 1, maks: x.maks || (x.slug === 'outbound' ? 150 : 40), rentang: !!x.maks, jam: x.jam, musim: x.musim, musimTeks: x.musimTeks, kembali: 'halaman kegiatan' })}`,
  })
}

/* ================= Kuliner ================= */
tulis('kuliner/index.html', {
  judul: 'Kuliner — Desa Wisata Sogan', desc: 'Gudeg, geblek, cenil, wedang uwuh, dan sajian lain dari dapur warga Sogan. Mulai Rp 8.000.', aktif: 'kuliner', og: 'gudeg',
  isi: `${hero({ foto: 'gudeg', atas: 'Kuliner', judul: ['Masak Pelan,', 'Makan Bersama.'], fakta: '9 sajian · mulai Rp 8.000' })}
    <div data-saring data-awal="Dimasak warga setiap hari, 07.00–14.00" data-hitung="{n} dari 9 sajian"><section class="saring">${chips('Jenis sajian', [['semua', 'Semua'], ['makanan', 'Makanan'], ['jajanan', 'Jajanan pasar'], ['minuman', 'Minuman']], 'semua')}${catatan('Dimasak warga setiap hari, 07.00–14.00')}</section>
      <section class="isi"><div class="grid3 dua" data-isi>${KULINER.map(kartuKuliner).join('')}</div></section></div>
    ${strip('Pesan untuk rombongan minimal H-1, biar dapur warga sempat menyiapkan.', 'Pesan rombongan', wa('Halo Pokdarwis Sogan, saya mau pesan makanan untuk rombongan.\n• Tanggal: \n• Jumlah porsi: \n• Menu: '))}
    <section class="sorot"><div class="sorot__panel" data-tumbuh><div class="sorot__bg" aria-hidden="true">${foto('empon', { sizes: '100vw', attr: 'data-parallax-img' })}</div><p class="label">Coba langsung</p><div><h2 class="h-64" data-split>Seduh Racikanmu<br /><em>Sendiri.</em></h2><p class="body-l">Kunyit, jahe, kencur, dan serai dari kebun warga, diracik bersama di dapur desa.</p>${panah('Lihat Paket C', { nada: 'light', attr: 'href="/wisata/jelajah-rasa-sogan"' })}</div></div></section>
    ${jarak}${ajakan}`,
})
for (const x of KULINER) {
  const info = [['Tersedia', 'Setiap hari, 07.00–14.00'], ['Porsi', x.porsi], ['Pesan rombongan', 'Min. 10 porsi, pesan H-1'], ['Lokasi', 'Dapur warga, Desa Sogan, Wates'], [x.masak ? 'Juru masak' : 'Dibuat oleh', x.masak || x.oleh], x.bawa && ['Bawa pulang', x.bawa], ['Pembayaran', 'Tunai atau QRIS; rombongan DP 50%'], ['Pembatalan', 'Rombongan gratis sampai 17.00 H-1']].filter(Boolean)
  const pesan = wa(`Halo Pokdarwis Sogan, saya mau pesan ${x.nama} (${rp(x.harga)} ${x.satuan}).\n• Tanggal & jam: \n• Jumlah: `)
  tulis(`kuliner/${x.slug}/index.html`, {
    judul: `${x.nama} — Kuliner Desa Sogan`, desc: `${x.lead.join(' ')} ${rp(x.harga)} ${x.satuan}, oleh ${x.oleh}.`, aktif: 'kuliner', kelas: 'ada-bbar', og: x.foto,
    bar: barBawah(x.nama, `${rp(x.harga)} <span>${x.satuan}</span>`, tautHijau('Pesan', pesan)),
    isi: `${hero({ foto: x.foto, atas: [['Kuliner', '/kuliner'], [x.kat]], judul: x.judul, detail: true, satuBaris: true, galeri: x.galeri.length })}
      ${detail({
        lead: x.lead, cerita: x.langkah ? `<div class="blok">${label('Yang kamu dapat')}${langkah(x.langkah)}</div>` : '',
        sesudah: tautanKartu({ href: '/wisata/jelajah-rasa-sogan', f: 'empon', atas: 'Mau cicip lebih banyak? Paket C', judul: 'Jelajah Rasa Sogan', bawah: 'Rp 85.000 per orang' }),
        panel: panel({ judul: 'Info sajian', lencana: badge('Tersedia'), harga: rp(x.harga), per: x.satuan.replace(/^per /, ''), info, tengah: '', tombol: tautHijau('Pesan lewat WhatsApp', pesan), bawah: 'Pesan WhatsApp sudah terisi nama sajian ini.' }),
        terkaitJudul: 'Cocok dengan', terkait: x.terkait.map((s) => kartuKuliner(cari(KULINER, s))).join(''),
      })}${fotoJson(x.galeri, x.nama)}`,
  })
}

/* ================= Homestay ================= */
const ADA = [['kasur', 'Kasur bersih & bantal'], ['makan', 'Sarapan masakan rumah'], ['tetes', 'Kamar mandi & air panas'], ['wifi', 'Wi-Fi di ruang tamu'], ['mobil', 'Parkir motor & mobil'], ['tim', 'Tuan rumah warga desa']]
const ATURAN = [['Check-in', 'Mulai 14.00'], ['Check-out', 'Sebelum 11.00'], ['Jam tenang', '21.00–05.00'], ['Pembatalan', 'Gratis hingga H-3'], ['Saat tiba', 'Lapor ke tuan rumah']]
tulis('homestay/index.html', {
  judul: 'Homestay — Desa Wisata Sogan', desc: 'Empat rumah warga di Desa Sogan, mulai Rp 175.000 per malam, sudah termasuk sarapan.', aktif: 'homestay', og: 'joglo',
  isi: `${hero({ foto: 'joglo', atas: 'Homestay', judul: ['Tidur di Desa,', 'Bangun di Sawah.'], fakta: '4 rumah warga · mulai Rp 175.000 / malam' })}
    <div data-saring data-awal="Harga sudah termasuk sarapan" data-hitung="{n} dari 4 rumah cocok"><section class="saring"><div class="saring__kiri"><span class="small muted">Untuk</span>${chips('Untuk', [['semua', 'Semua'], ['berdua', '1–2 orang'], ['keluarga', 'Keluarga'], ['rombongan', 'Rombongan']], 'semua')}</div>${catatan('Harga sudah termasuk sarapan')}</section>
      <section class="isi"><div class="grid4 dua" data-isi>${HOMESTAY.map(kartuRumah).join('')}</div></section></div>
    <section class="dua-kolom"><div>${label('Ada di semua homestay')}<ul class="ada">${ADA.map(([i, t]) => `<li data-reveal><span class="fas__ik">${ik(i)}</span>${t.replace('&', '&amp;')}</li>`).join('')}</ul></div><div>${label('Aturan menginap')}${baris(ATURAN)}</div></section>
    ${strip('Menginap sambil ikut kegiatan desa? Ambil Paket E, sudah termasuk 3× makan.', 'Lihat Paket E', 'href="/wisata/menginap-menyatu-dengan-desa"')}${jarak}${ajakan}`,
})
for (const x of HOMESTAY) {
  tulis(`homestay/${x.slug}/index.html`, {
    judul: `${x.nama} — Homestay Desa Sogan`, desc: `${x.lead.join(' ')} ${x.kamar} kamar, maks. ${x.maks} orang, ${rp(x.harga)} per kamar per malam.`, aktif: 'homestay', kelas: 'ada-bbar', og: x.foto,
    bar: barBawah(x.nama, `${rp(x.harga)} <span>/ malam</span>`, tombolHijau('Cek kamar', 'data-pesan')),
    isi: `${hero({ foto: x.foto, atas: [['Homestay', '/homestay'], [`${x.kamar} kamar`]], judul: x.judul, detail: true, satuBaris: true, galeri: x.galeri.length })}
      ${detail({
        lead: x.lead, cerita: x.langkah ? `<div class="blok">${label('Rumahnya')}${langkah(x.langkah)}</div>` : `<div class="blok">${label('Ada di rumah ini')}<ul class="ada">${ADA.map(([i, t]) => `<li><span class="fas__ik">${ik(i)}</span>${t.replace('&', '&amp;')}</li>`).join('')}</ul></div>`,
        sesudah: `${tautanKartu({ href: '/wisata/menginap-menyatu-dengan-desa', f: 'omah-sawah', atas: 'Bisa dipesan dalam Paket E', judul: 'Menginap & Menyatu dengan Desa', bawah: 'Rp 350.000 per orang' })}${fasilitas([['kasur', 'Kamar bersih', 'Sprei dan handuk diganti untuk tiap tamu.'], ['makan', 'Sarapan disiapkan', 'Masakan rumahan dari tuan rumah.'], ['pemandu', 'Tuan rumah siaga', x.siaga || `${x.tuan} siap membantu selama kamu menginap.`], ['bulan', 'Jam tenang', '21.00–05.00, nyaman untuk keluarga.'], ['p3k', 'Kotak P3K', 'Ada di setiap rumah homestay.'], ['mobil', 'Parkir mobil', 'Di halaman atau balai desa.']])}`,
        panel: panel({ judul: 'Info menginap', harga: rp(x.harga), per: 'kamar / malam', cek: x.termasuk || 'Harga sudah termasuk sarapan', info: [['Kamar', x.kamarTeks || `${x.kamar} kamar`], ['Kapasitas', `Maks. ${x.maks} orang`], ['Lokasi', x.lokasi || 'Desa Sogan, Wates'], ['Tuan rumah', x.tuan], ['Check-in', '14.00 · check-out 11.00'], ['Pembayaran', 'DP 50% via transfer/QRIS, sisa saat check-in']], tombol: tombolHijau('Cek kamar kosong', 'data-pesan'), bawah: 'Pilih tanggal, lalu pesan tanpa login.' }),
        terkaitJudul: 'Homestay lain', terkait: HOMESTAY.filter((h) => h !== x).map(kartuRumah).join(''),
      })}${fotoJson(x.galeri, x.nama)}${json('pesan', { jenis: 'homestay', label: 'Homestay', nama: x.nama, item: x.nama, harga: x.harga, satuan: 'kamar / malam', min: 1, maks: x.maks, rentang: true, kamar: x.kamar, kembali: 'halaman homestay' })}`,
  })
}

/* ================= Produk ================= */
tulis('produk/index.html', {
  judul: 'Produk Lokal — Desa Wisata Sogan', desc: 'Batik, anyaman janur, wedang uwuh, dan olahan warga Sogan. Mulai Rp 12.000.', aktif: 'produk', og: 'oleh-oleh',
  isi: `${hero({ foto: 'oleh-oleh', atas: 'Produk Lokal', judul: ['Bawa Pulang', 'Buatan Warga.'], fakta: '8 produk buatan warga · mulai Rp 12.000' })}
    <div data-saring data-awal="Ambil di desa atau kirim lewat ekspedisi" data-hitung="{n} dari 8 produk"><section class="saring">${chips('Jenis produk', [['semua', 'Semua'], ['kerajinan', 'Kerajinan'], ['batik', 'Batik'], ['olahan', 'Olahan pangan'], ['suvenir', 'Suvenir']], 'semua')}${catatan('Ambil di desa atau kirim lewat ekspedisi')}</section>
      <section class="isi"><div class="grid4 dua" data-isi>${PRODUK.map(kartuProduk).join('')}</div></section></div>
    <section class="umkm">${label('Direktori UMKM · 6 usaha warga')}<div class="umkm__daftar">${UMKM.map(([a, b]) => `<div class="umkm__item" data-reveal><p class="h-22">${a}</p><p class="small muted">${b.replace('&', '&amp;')}</p></div>`).join('')}</div></section>
    ${strip('Punya usaha di Desa Sogan? Daftarkan produkmu lewat Pokdarwis.', 'Daftar UMKM', wa('Halo Pokdarwis Sogan, saya mau mendaftarkan usaha saya ke direktori UMKM.\n• Nama usaha: \n• Produk: '))}${jarak}${ajakan}`,
})
for (const x of PRODUK) {
  const gal = x.galeri || [x.foto, 'oleh-oleh'].filter((v, i, a) => a.indexOf(v) === i)
  const coba = x.coba && cari(KEGIATAN, x.coba)
  const pesan = wa(`Halo Pokdarwis Sogan, saya mau pesan ${x.nama} dari ${x.oleh} (${rp(x.harga)}).\n• Jumlah: \n• Ambil di desa / kirim ke: `)
  tulis(`produk/${x.slug}/index.html`, {
    judul: `${x.nama} — Produk Desa Sogan`, desc: `${x.lead.join(' ')} ${rp(x.harga)}, oleh ${x.oleh}.`, aktif: 'produk', kelas: 'ada-bbar', og: x.foto,
    bar: barBawah(x.nama, `${rp(x.harga)} <span>${x.satuan}</span>`, tautHijau('Pesan', pesan)),
    isi: `${hero({ foto: x.foto, atas: [['Produk Lokal', '/produk'], [x.kat]], judul: x.judul, detail: true, satuBaris: true, galeri: gal.length })}
      ${detail({
        lead: x.lead, cerita: x.langkah ? `<div class="blok">${label('Cara dibuat')}${langkah(x.langkah)}</div>` : '',
        sesudah: coba ? tautanKartu({ href: `/wisata/kegiatan/${coba.slug}`, f: coba.foto, atas: 'Mau coba sendiri? · Wisata', judul: `${coba.nama} bersama warga`, bawah: `${rp(coba.harga)} per orang` }) : tautanKartu({ href: '/produk', f: 'oleh-oleh', atas: 'Buatan warga lainnya', judul: 'Lihat semua produk', bawah: '8 produk dari 6 usaha warga' }),
        panel: panel({ judul: 'Info produk', lencana: badge('Siap dipesan'), harga: rp(x.harga), per: x.per || x.satuan.replace(/^per /, ''), cek: 'Belum termasuk ongkos kirim', info: [...(x.info || [['Isi', x.satuan], ['Pembuat', x.oleh], ['Ambil di', 'Desa Sogan, Wates']]), ['Kirim', 'Ekspedisi, ongkir terpisah'], ['Pembayaran', 'Transfer, QRIS, atau tunai saat ambil'], ['Penukaran', 'Tukar bila cacat, maks. 3 hari setelah terima']], tengah: '', tombol: tautHijau('Pesan lewat WhatsApp', pesan), bawah: 'Stok dipastikan pengelola lewat WhatsApp.' }),
        terkaitJudul: 'Dari UMKM lain', terkait: PRODUK.filter((q) => q.oleh !== x.oleh).slice(0, 3).map(kartuProduk).join(''),
      })}${fotoJson(gal, x.nama)}`,
  })
}

/* ================= Informasi ================= */
const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
const HR = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']
const pecah = (t) => { const d = new Date(t + 'T00:00:00Z'); return { h: HR[d.getUTCDay()], t: d.getUTCDate(), b: BLN[d.getUTCMonth()], th: d.getUTCFullYear() } }
const biaya = (a) => (a.harga ? rp(a.harga) : 'Gratis')
const barisAgenda = (a) => { const d = pecah(a.tgl); return `
      <a class="agenda" href="/informasi/${a.slug}" data-tgl="${a.akhir || a.tgl}"${a.ulang !== undefined ? ` data-ulang="${a.ulang}"` : ''} data-rise data-cursor="${a.aksi}"><span class="agenda__tgl"><small>${d.h}</small><b>${d.t}${a.akhir ? '–' + pecah(a.akhir).t : ''}</b><small>${d.b}</small></span><span class="agenda__t"><strong class="h-28">${a.nama.replace('&', '&amp;')}</strong><span class="small muted">${a.sub}</span></span><span class="agenda__harga">${biaya(a)}</span><span class="btn-garis">${a.aksi} ${ik('panah')}</span></a>` }
const musim = `<div class="musim" data-musim>${BLN.map((b, i) => `<span class="${[3, 10, 11].includes(i) ? 'tanam' : [1, 2, 6].includes(i) ? 'panen' : ''}"><i></i><small class="mono">${b}</small></span>`).join('')}</div><p class="musim__ket small muted"><span class="tanam"><i></i>Musim tanam</span><span class="panen"><i></i>Panen raya &amp; wiwitan</span><span><i></i>Dolanan, kuliner, kerajinan: sepanjang tahun</span></p>`
const topik = [...new Set(KABAR.map((x) => x.topik))]
tulis('informasi/index.html', {
  judul: 'Informasi — Desa Wisata Sogan', desc: 'Agenda, kalender musim, dan kabar terbaru dari Desa Sogan.', aktif: 'informasi', og: 'wiwitan',
  isi: `${hero({ foto: 'wiwitan', atas: 'Informasi', judul: ['Kabar dari', 'Desa Sogan.'], fakta: '8 agenda · kabar desa terbaru' })}
    <div data-tab-isi data-parameter="lihat"><section class="saring">${chips('Jenis informasi', [['semua', 'Semua'], ['agenda', 'Agenda'], ['kalender', 'Kalender'], ['kabar', 'Kabar desa']], 'semua')}${catatan('Jadwal diperbarui setiap Senin')}</section>
      <div class="bagian">
        <section data-bagian="semua agenda">${label('Agenda terdekat', 'agenda')}<div class="agenda-daftar">${AGENDA.map(barisAgenda).join('')}</div></section>
        <section data-bagian="semua kalender">${label('Kalender musim 2027')}${musim}</section>
        <section data-bagian="kalender" hidden>${label('Kalender kegiatan')}<div class="kal" data-kal><div class="kal__utama"><div class="kal__atas"><p class="h-28" data-kal-bulan></p><div class="paket__arrows"><button type="button" class="ctrl ctrl--outline" data-kal-geser="-1" aria-label="Bulan sebelumnya">${ik('kiri')}</button><button type="button" class="ctrl ctrl--outline" data-kal-geser="1" aria-label="Bulan berikutnya">${ik('kanan')}</button></div></div><div class="kal__hari">${['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((h) => `<span>${h}</span>`).join('')}</div><div class="kal__grid" data-kal-grid></div><p class="kal__ket small muted"><i></i>Ada kegiatan · klik tanggal untuk melihat detail</p></div><aside class="kal__sisi" data-kal-sisi aria-live="polite"></aside></div></section>
        <section data-bagian="semua" data-ringkas>${label('Kabar desa')}<div class="grid3 geser">${KABAR.filter((_, i) => [0, 2, 3].includes(i)).map(kartuKabar).join('')}</div></section>
        <section data-bagian="kabar" hidden><div data-saring data-lokal><div class="topik"><span class="small muted">Topik</span>${chips('Topik', [['semua', 'Semua'], ...topik.map((t) => [t.toLowerCase(), t])], 'semua')}</div>
          <a class="utama" href="${KABAR[0].href}" data-grup="pertanian" data-kartu data-cursor="Baca"><span class="utama__foto">${foto('bajak', { sizes: '(max-width: 760px) 90vw, 60vw', attr: 'class="zoom"' })}</span><span class="utama__t"><span class="kartu__kat">${KABAR[0].topik} · ${KABAR[0].tgl}</span><strong class="h-44">${KABAR[0].judul}</strong><span class="body muted">${KABAR[0].kutip}</span><span class="small muted">${KABAR[0].meta}</span></span></a>
          <div class="grid3" data-isi>${KABAR.slice(1).map(kartuKabar).join('')}</div></div></section>
      </div></div>
    ${strip('Mau datang saat wiwitan atau panen raya? Kami kabari seminggu sebelumnya.', 'Kabari saya', wa('Halo Pokdarwis Sogan, tolong kabari saya seminggu sebelum wiwitan atau panen raya.'))}${jarak}${ajakan}
    ${json('data-agenda', AGENDA.map((a) => ({ slug: a.slug, nama: a.nama, tgl: a.tgl, akhir: a.akhir, ulang: a.ulang, jam: a.jam, tempat: a.tempat, biaya: biaya(a) + (a.per ? ` / ${a.per}` : '') + (a.kuota ? ` · kuota ${a.kuota}` : ''), panitia: a.panitia })))}`,
})
for (const a of AGENDA) {
  const d = pecah(a.tgl)
  const tanggal = a.ulang === 0 ? 'Setiap Minggu' : a.ulang === 4 ? 'Setiap Kamis' : `${d.h}, ${d.t}${a.akhir ? '–' + pecah(a.akhir).t : ''} ${d.b} ${d.th}`
  const pesan = wa(`Halo Pokdarwis Sogan, saya mau ${a.aksi === 'Lihat' ? 'tanya soal' : 'daftar'} ${a.nama} (${tanggal}, ${a.jam}).\n• Nama: \n• Jumlah orang: `)
  tulis(`informasi/${a.slug}/index.html`, {
    judul: `${a.nama} — Agenda Desa Sogan`, desc: `${a.lead.join(' ')} ${tanggal}, ${a.jam}, ${a.tempat}.`, aktif: 'informasi', kelas: 'ada-bbar', og: a.foto,
    bar: barBawah(tanggal, biaya(a), tautHijau(a.aksi === 'Lihat' ? 'Tanya' : 'Daftar', pesan)),
    isi: `${hero({ foto: a.foto, atas: [['Informasi', '/informasi'], [`Agenda · ${tanggal}`]], judul: a.judul.map((t) => t.replace('&', '&amp;')), detail: true, satuBaris: true, fakta: a.fotoCatatan })}
      ${detail({
        lead: a.lead, cerita: a.langkah ? `<div class="blok">${label('Susunan acara')}${langkah(a.langkah)}</div>` : '',
        sesudah: a.slug.startsWith('festival') ? tautanKartu({ href: '/wisata/dolan-tradisional', f: 'dakon', atas: 'Nggak bisa datang tanggal ini? · Paket B', judul: 'Dolan Tradisional, setiap hari', bawah: 'Rp 65.000 per orang' }) : tautanKartu({ href: '/informasi?lihat=kalender', f: 'wiwitan', atas: 'Cari tanggal lain?', judul: 'Lihat kalender kegiatan', bawah: 'Agenda desa sampai April 2027' }),
        panel: panel({ judul: 'Info acara', lencana: badge(a.harga ? 'Terbuka umum' : 'Gratis'), atasHarga: 'Biaya', harga: biaya(a), per: a.per, cek: a.catatan || '', info: [['Tanggal', tanggal], ['Jam', a.jam], a.untuk && ['Untuk', a.untuk], ['Tempat', a.tempat], a.panitia && ['Panitia', a.panitia], a.bawa && ['Bawa', a.bawa], ['Pembayaran', a.harga ? 'Tunai atau QRIS di lokasi' : 'Gratis, cukup kabari lewat WhatsApp'], ['Pembatalan', 'Kabari pengelola bila batal hadir']].filter(Boolean), tengah: '', tombol: tautHijau(a.aksi === 'Lihat' ? 'Tanya lewat WhatsApp' : 'Daftar lewat WhatsApp', pesan), bawah: 'Pesan WhatsApp sudah terisi nama acara ini.' }),
        terkaitJudul: 'Agenda lain', terkait: AGENDA.filter((q) => q !== a).slice(a.slug.startsWith('festival') ? 4 : 1).filter((_, i) => i < 3).map((q) => kartuKabar({ href: `/informasi/${q.slug}`, foto: q.foto, topik: q.ulang !== undefined ? 'Rutin' : 'Agenda', tgl: q.ulang === 0 ? 'Setiap Minggu' : q.ulang === 4 ? 'Setiap Kamis' : `${pecah(q.tgl).t} ${pecah(q.tgl).b} ${pecah(q.tgl).th}`, judul: q.nama.replace('&', '&amp;'), meta: `${q.tempat} · ${q.jam}` })).join(''),
      })}`,
  })
}
const B = KABAR[0], M = KEGIATAN[0]
tulis('informasi/tanam-serentak-dimulai/index.html', {
  judul: `${B.judul} — Kabar Desa Sogan`, desc: B.kutip, aktif: 'informasi', og: 'bajak',
  isi: `${hero({ foto: 'bajak', atas: [['Informasi', '/informasi?lihat=kabar'], ['Kabar desa · Pertanian']], judul: ['Tanam serentak dimulai,', 'warga membajak bersama.'], detail: true, fakta: 'Foto: Pokdarwis Sogan' })}
    ${detail({
      lead: ['Sejak Senin subuh, puluhan warga Sogan turun ke sawah untuk tanam serentak musim ini.', 'Kerbau milik Pak Darmo kembali dipakai membajak, seperti tiap awal musim.'],
      cerita: `<div class="artikel"><p class="small muted">Pokdarwis Sogan · 15 Des 2026 · 3 menit baca</p>
        <p>Tanam serentak dilakukan supaya padi tumbuh bersamaan dan hama lebih mudah dikendalikan. Pembagian air diatur bergiliran oleh kelompok tani, dari petak paling hulu sampai ke dekat sungai.</p>
        <figure data-rise>${foto('kelas-sawah', { alt: 'Anak-anak ikut menanam padi', sizes: '(max-width: 760px) 90vw, 760px' })}<figcaption class="small muted">Anak-anak ikut menanam di petak dekat pendopo, Desember 2026.</figcaption></figure>
        <blockquote data-reveal><p>“Kalau nanamnya bareng, panennya juga bareng. Wiwitan jadi ramai.”</p><cite class="small muted">Pak Darmo · petani &amp; tuan rumah</cite></blockquote>
        <p>Tamu yang datang sampai akhir Desember bisa ikut membajak dan menanam bersama warga. Kegiatan dimulai pukul 07.00 dan selesai sebelum siang, jadi bawa pakaian yang boleh kotor dan topi.</p>
        <p>Panen raya diperkirakan awal Maret 2027, diawali wiwitan massal pada 14 Februari.</p>
        <div class="bagikan"><span class="small muted">Bagikan</span><a class="btn-garis" data-bagikan-wa href="#" target="_blank" rel="noopener">Bagikan ke WhatsApp</a><button type="button" class="btn-garis" data-salin="tautan">${ik('salin')}Salin tautan</button></div></div>`,
      panel: panel({ judul: 'Ikut kegiatannya', atasHarga: 'MEMBAJAK SAWAH', harga: rp(M.harga), per: 'orang', cek: M.termasuk, info: [['Jadwal', M.jadwal], ['Durasi', M.durasi], ['Kapasitas', `${M.min}–${M.maks} orang`]], tengah: '', tombol: tautHijau('Lihat kegiatan', `href="/wisata/kegiatan/${M.slug}"`), bawah: 'Pesan lewat WhatsApp, tanggal mengikuti musim tanam.' }),
      terkaitJudul: 'Berita lain', terkait: [KABAR[1], KABAR[2], KABAR[4]].map(kartuKabar).join(''),
    })}`,
})

/* ================= Tentang ================= */
const TONGGAK = [['1912', 'Desa Sogan dibentuk', 'joglo', 'Prasasti di perempatan depan Pasar Bendungan mencatat tatanan kalurahan Sogan sejak 22 Oktober 1912.'], ['BATIK SOGA', 'Daun soga, pewarna batik', 'batik', 'Dulu pohon soga tumbuh di mana-mana. Warga membatik malam hari, lalu menjualnya siang hari. Dua helai daun soga kini jadi lambang desa.'], ['SEJAK 2017', 'Panen bagus, kirab syukur', 'wiwitan', 'Bertani jadi mata pencaharian utama. Tiap padukuhan mengeluarkan gunungan dalam kirab syukur hasil panen.'], ['HARI INI', 'Embung jadi ruang bersama', 'embung', 'Pokdarwis Sogan Sumringah merawat embung dan membuka desa untuk tamu, dengan semboyan yang sama: Sogan Sumringah.']]
const WAJAH = [['Pak Darmo · petani &amp; tuan rumah', '“Tamu paling senang waktu kakinya pertama kali masuk lumpur.”', 'bajak'], ['Bu Wahyuni · pembatik', '“Motif kami ambil dari yang tiap hari kami lihat: daun dan padi.”', 'batik'], ['Mas Bayu · Karang Taruna', '“Anak kota langsung akrab begitu naik egrang bareng.”', 'egrang']]
const isian = (id, t, ph, x = '') => `<label class="isian"><span class="label-strong">${t}</span><input name="${id}" placeholder="${ph}" ${x}/></label>`
tulis('tentang/index.html', {
  judul: 'Tentang Sogan — Desa Wisata', desc: 'Desa petani di pinggir Wates, Kulon Progo, yang membuka sawah, dapur, dan halamannya untuk tamu.', aktif: 'tentang', og: 'lanskap',
  isi: `${hero({ foto: 'lanskap', atas: 'Tentang Sogan', judul: ['Hidup dari Sawah,', 'Dirawat Bersama.'], fakta: 'Wates, Kulon Progo · Dikelola Pokdarwis Sogan Sumringah' })}
    <div class="t-isi">
      <section>${label('01 — Profil')}<div class="profil"><p class="profil__t" data-split>Desa petani di pinggir Wates yang <em>membuka sawah, dapur, dan halamannya untuk tamu.</em></p>${baris([['Lokasi', 'Kec. Wates, Kulon Progo, DIY'], ['Wilayah', '5 padukuhan, desa budaya'], ['Dari Bandara YIA', '10 menit · 6,3 km'], ['Pengelola', 'Pokdarwis Sogan Sumringah'], ['Buka', 'Setiap hari, 08.00–16.00']])}</div></section>
      <section>${label('02 — Sejarah')}<div class="kepala2 kepala2--dalam"><h2 class="h-56" data-split>Dari Sawah,<br /><em class="green">Tumbuh Jadi Desa Wisata.</em></h2><p class="body muted">Empat tonggak yang membentuk Sogan hari ini.</p></div>
        <div class="tonggak" data-tonggak><div class="tonggak__garis" aria-hidden="true"><i></i></div>${TONGGAK.map(([a, b, f, c], i) => `<article class="tonggak__k${i === 3 ? ' is-kini' : ''}"><i class="tonggak__titik"></i><span class="kartu__foto">${foto(f, { alt: b })}</span><p class="caps green">${a}</p><h3 class="h-28">${b}</h3><p class="body muted">${c}</p></article>`).join('')}</div>
        <p class="small muted">Sumber: <a class="tautan" href="https://budaya.jogjaprov.go.id/" target="_blank" rel="noopener">Dinas Kebudayaan DIY ↗</a></p></section>
      <section>${label('03 — Wajah Sogan')}<div class="wajah geser">${WAJAH.map(([a, b, f]) => `<article class="wajah__k" data-host>${foto(f, { attr: 'class="zoom"' })}<h3 class="h-28">${a}</h3><p class="body">${b}</p></article>`).join('')}</div></section>
      <section>${label('04 — Pengelola')}<div class="profil profil--urus"><div><h2 class="h-44" data-split>Pokdarwis Sogan Sumringah, dari warga untuk tamu.</h2><p class="body muted">Kelompok sadar wisata yang mengatur jadwal kegiatan, pembagian tamu ke homestay, dan memastikan hasil wisata kembali ke warga.</p></div>${baris([['Ketua', 'Pak Sutrisno'], ['Sekretaris', 'Rina Astuti'], ['Bendahara', 'Bu Sumarni'], ['Koordinator homestay', 'Pak Darmo'], ['Koordinator kuliner', 'Bu Sri Lestari'], ['Koordinator rombongan', 'Ayu Rahmawati'], ['Pemandu &amp; dolanan', 'Bayu Pratama']])}</div></section>
    </div>
    <div id="kemitraan">${strip('Ingin mendukung desa lewat CSR atau kemitraan?', 'Ajukan kemitraan', 'href="#kemitraan" data-mitra')}</div>${jarak}${ajakan}
    <template id="t-mitra"><form class="laci__form" data-mitra-form novalidate><div class="laci__isi"><div class="laci__kepala"><div><p class="caps green">KEMITRAAN &amp; CSR</p><h2 class="h-36">Ajukan kemitraan</h2></div><button type="button" class="ctrl ctrl--tutup" data-tutup aria-label="Tutup">${ik('tutup')}</button></div>${isian('perusahaan', 'Nama perusahaan / instansi', 'Contoh: PT Sinar Rasa', 'required autocomplete="organization"')}${isian('pic', 'Nama PIC', 'Nama lengkap', 'required autocomplete="name"')}${isian('hp', 'Nomor WhatsApp', '08xx xxxx xxxx', 'required type="tel" inputmode="tel" autocomplete="tel"')}${isian('bidang', 'Bidang dukungan', 'Pendidikan, lingkungan, UMKM, …')}<label class="isian"><span class="label-strong">Rencana program</span><textarea name="rencana" rows="4" placeholder="Ceritakan singkat rencananya"></textarea></label><div class="kabar-dp"><span class="kabar-dp__ik">${ik('perisai')}</span><div><p class="label-strong">Dikelola terbuka</p><p class="small muted">Dana kemitraan masuk ke rekening atas nama Pokdarwis Sogan Sumringah, dilaporkan per program.</p></div></div></div><div class="laci__kaki"><button class="btn-hijau">Kirim lewat WhatsApp ${ik('panah')}</button><p class="small muted">Tim Pokdarwis membalas dalam 2 hari kerja.</p></div></form></template>`,
})

/* ================= Galeri ================= */
const semuaFoto = GALERI.flat()
tulis('galeri/index.html', {
  judul: 'Galeri — Desa Wisata Sogan', desc: 'Foto sawah, budaya, kuliner, dan dolanan Desa Sogan oleh warga dan tamu.', aktif: 'galeri', og: 'panen',
  isi: `${hero({ foto: 'panen', atas: 'Galeri', judul: ['Sogan', 'dalam Foto.'], fakta: '86 foto · 6 video' })}
    <div data-saring data-masonry data-awal="Foto oleh warga dan tamu, dipakai dengan izin" data-hitung="{n} dari 12 pilihan"><section class="saring">${chips('Jenis foto', [['semua', 'Semua'], ['pertanian', 'Pertanian'], ['budaya', 'Budaya'], ['kuliner', 'Kuliner'], ['kerajinan', 'Kerajinan'], ['dolanan', 'Dolanan'], ['homestay', 'Homestay'], ['video', 'Video']], 'semua')}${catatan('Foto oleh warga dan tamu, dipakai dengan izin')}</section>
      <section class="masonry" data-isi>${GALERI.map((kol) => `<div class="masonry__kol">${kol.map((g) => `<button type="button" class="gfoto" data-grup="${g.kat.toLowerCase()}${g.video ? ' video' : ''}" data-kartu data-buka-foto="${semuaFoto.indexOf(g)}" data-cursor="Buka"><span class="gfoto__f" style="--t:${g.t}">${foto(g.foto, { alt: g.judul, attr: 'class="zoom"' })}${g.video ? `<span class="gfoto__v">${ik('putar')}${g.video}</span>` : ''}</span><strong class="h-22">${g.judul}</strong><span class="small muted">${g.video ? 'Video' : g.kat} · ${g.tgl}</span></button>`).join('')}</div>`).join('')}</section></div>
    ${strip('Punya foto waktu berkunjung ke Sogan? Kirim ke kami, nanti dicantumkan namamu.', 'Kirim foto', wa('Halo Pokdarwis Sogan, saya mau mengirim foto kunjungan saya untuk Galeri.\n• Nama yang dicantumkan: '))}${jarak}${ajakan}
    ${json('foto', semuaFoto.map((g) => ({ foto: g.foto, judul: g.judul, sub: `${g.kat} · ${g.tgl}${g.oleh ? ` · ${g.video ? 'Video' : 'Foto'} oleh ${g.oleh}` : ''}`, link: g.link, video: g.video })))}`,
})

/* ================= Hubungi ================= */
const barisIkon = (d) => d.map(([i, a, b]) => `<div class="bikon"><span>${ik(i)}</span><div><p class="label-strong">${a}</p><p class="small muted">${b}</p></div></div>`).join('')
tulis('hubungi/index.html', {
  judul: 'Hubungi Kami — Desa Wisata Sogan', desc: 'Chat Pokdarwis Sogan lewat WhatsApp, lihat rute dari Bandara YIA dan Yogyakarta, dan cara reservasi.', aktif: 'hubungi', og: 'kebun',
  isi: `${hero({ foto: 'kebun', atas: 'Hubungi Kami', judul: ['Kami Tunggu', 'di Sogan.'], fakta: 'Setiap hari, 08.00–16.00' })}
    <div class="h-isi">
      <section class="kontak"><div class="kontak__kiri"><article class="kwa" data-rise><span class="kwa__ik"><svg viewBox="0 0 24 24" width="24" height="24" fill="#fff" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.08.9.92-3-.2-.3a8.2 8.2 0 1 1 6.83 3.72Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.63.8-.78.96-.14.17-.28.19-.53.06a6.7 6.7 0 0 1-3.35-2.93c-.25-.43.26-.4.73-1.34.08-.17.04-.31-.02-.43l-.76-1.83c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.75 2.75 0 0 0-.86 2.05c0 1.2.88 2.37 1 2.53.13.17 1.73 2.65 4.2 3.71 1.56.68 2.17.73 2.95.62.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z"/></svg></span><h2 class="h-44">Paling cepat lewat <br /><em>WhatsApp.</em></h2><p class="body">Chat Pokdarwis Sogan. Dibalas setiap hari 08.00–16.00, biasanya kurang dari 1 jam.</p>${panah('Chat sekarang', { nada: 'light', attr: wa('Halo Pokdarwis Sogan, saya mau tanya soal kunjungan.') })}</article>${baris([['Instagram', '<a href="#" data-segera="Instagram">Desa Wisata Sogan</a>'], ['YouTube', '<a href="#" data-segera="YouTube">Desa Wisata Sogan</a>'], ['Posko', 'Pendopo Desa Sogan, 08.00–16.00']])}</div>
        <form class="tanya" data-tanya novalidate data-rise><h2 class="h-28">Kirim pertanyaan atau reservasi</h2><div class="tanya__dua">${isian('nama', 'Nama', 'Nama lengkap', 'autocomplete="name" required')}${isian('hp', 'Nomor WhatsApp', '08xx xxxx xxxx', 'type="tel" inputmode="tel" autocomplete="tel" required')}${isian('tanggal', 'Tanggal kunjungan', 'Pilih tanggal', 'type="date"')}${isian('orang', 'Jumlah orang', 'Contoh: 25', 'type="number" min="1" inputmode="numeric"')}</div>${isian('minat', 'Mau ikut apa?', 'Paket, kegiatan, atau homestay yang diminati')}<button class="btn-hijau" disabled>Kirim lewat WhatsApp</button><p class="small muted" data-tanya-ket>Isi nama dan nomor WhatsApp dulu supaya pengelola bisa membalas.</p><p class="small muted">Dengan mengirim, kamu setuju dengan <a class="tautan" href="/kebijakan-privasi">Kebijakan privasi</a>.</p></form></section>
      <section>${label('Lokasi &amp; petunjuk arah', 'lokasi')}<div class="lokasi"><div class="peta" data-peta><div class="peta__isi"><img src="/assets/peta.svg" alt="Peta gambar Desa Sogan: dari Bandara YIA 6,3 km lewat Jl. Wates" width="780" height="440" loading="lazy" /></div><div class="peta__zum"><button type="button" data-zum="1" aria-label="Perbesar peta">+</button><button type="button" data-zum="-1" aria-label="Perkecil peta">−</button></div><a class="peta__buka" href="https://www.google.com/maps/search/?api=1&amp;query=6P2V%2BQX+Wates" target="_blank" rel="noopener">${ik('lokasi')}<span>Pendopo Desa Sogan · titik kumpul</span><b>Buka di Google Maps ${ik('panah')}</b></a></div><div class="arah">${[['pesawat', 'Dari Bandara YIA', '10 menit · 6,3 km'], ['mobil', 'Dari Kota Yogyakarta', '± 1 jam lewat Jl. Wates'], ['bus', 'Bus rombongan', 'Parkir di lapangan desa'], ['jam', 'Datang lebih awal', 'Kegiatan sawah mulai 07.00']].map(([i, a, b]) => `<div data-reveal>${ik(i)}<span><strong>${a}</strong><span class="small muted">${b}</span></span></div>`).join('')}</div></div>
        <div class="alamat"><div><p class="caps muted">ALAMAT</p><p class="h-20">Desa Sogan, Wates, Kulon Progo, DI Yogyakarta</p></div><div><p class="caps muted">PLUS CODE</p><p class="mono">6P2V+QX Wates</p></div><p class="small muted alamat__ket">Di HP, petunjuk arah langsung membuka Google Maps.</p><button type="button" class="btn-garis" data-salin="Desa Sogan, Wates, Kulon Progo, DI Yogyakarta (6P2V+QX Wates)">Salin alamat ${ik('salin')}</button></div></section>
      <section>${label('Singgah sebelum terbang', 'singgah')}<div class="singgah" data-singgah><div class="singgah__foto">${foto('embung', { sizes: '(max-width: 760px) 90vw, 560px' })}</div><div class="singgah__t"><h2 class="h-44" data-split>Pagi sebelum terbang,<br /><em class="green">mampir dulu ke Sogan.</em></h2><p class="body muted">Masukkan jam pesawatmu, kami hitung kapan harus berangkat ke YIA.</p><label class="isian"><span class="label-strong">Jam pesawat (domestik)</span><input type="time" value="14:20" data-pesawat /></label><div class="jadwal" data-jadwal></div></div></div></section>
      <section class="dua-kartu"><article class="kk" data-rise><h2 class="h-44">Parkir di<br /><em class="green">Lapangan Desa.</em></h2>${barisIkon([['bus', 'Bus &amp; elf', 'Masuk lewat jalan desa, parkir di lapangan. Gratis untuk rombongan.'], ['mobil', 'Mobil &amp; motor', 'Lapangan desa atau dekat embung, dijaga warga.'], ['jam', 'Jam buka', 'Embung 06.00–18.00 · layanan WhatsApp 08.00–16.00.']])}</article><article class="kk" data-rise><h2 class="h-44">Yang perlu<br /><em class="green">kamu tahu.</em></h2>${barisIkon([['baju', 'Baju yang boleh kotor', 'Untuk kegiatan sawah dan kolam. Ada tempat bilas.'], ['matahari', 'Topi &amp; air minum', 'Sawah terbuka, matahari terik mulai jam 10.'], ['uang', 'Uang tunai kecil', 'Untuk jajan di angkringan. QRIS juga bisa.'], ['hati', 'Hormati adat', 'Ikuti arahan pemandu saat upacara seperti wiwitan.']])}</article></section>
      <section>${label('Cara reservasi', 'reservasi')}<div class="cara4">${[['Pilih kegiatan', 'Paket, kegiatan satuan, atau homestay.'], ['Kirim lewat WhatsApp', 'Tanggal, jumlah orang, dan kebutuhan khusus.'], ['Bayar DP 50%', 'Transfer bank atau QRIS, maks. H-3.'], ['Datang ke posko', 'Lapor ke Pendopo Desa Sogan, pemandu menjemput.']].map(([a, b], i) => `<article data-rise><span class="mono accent">0${i + 1}</span><h3 class="h-28">${a}</h3><p class="small muted">${b}</p></article>`).join('')}</div></section>
    </div>
    ${strip('Ingin mendukung desa lewat CSR atau kemitraan?', 'Ajukan kemitraan', 'href="/tentang?kemitraan=1#kemitraan"')}`,
})

/* ================= Legal & 404 ================= */
for (const L of [PRIVASI, SYARAT]) {
  tulis(`${L.slug}/index.html`, {
    judul: `${esc(L.label)} — Desa Wisata Sogan`, desc: L.ringkas[0], aktif: '', og: L.foto,
    isi: `${hero({ foto: L.foto, atas: esc(L.label), judul: L.judul, fakta: 'Terakhir diperbarui 18 Desember 2026' })}
    <section class="legal-isi"><nav class="legal-isi__daftar" aria-label="Daftar isi" data-daftar><p class="caps muted">DAFTAR ISI</p>${L.isi.map(([t], i) => `<a href="#pasal-${i + 1}"><span class="mono">0${i + 1}</span>${esc(t)}</a>`).join('')}</nav>
      <div class="legal-isi__teks"><div class="ringkas" data-rise><h2 class="h-28">Ringkasnya</h2><ul>${L.ringkas.map((t) => `<li>${ik('centang')}${t}</li>`).join('')}</ul></div>
        ${L.isi.map(([t, d], i) => `<section id="pasal-${i + 1}" data-pasal><h2 class="h-36">0${i + 1}. ${esc(t)}</h2><ul>${d.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}</div></section>
    ${strip(L.strip, 'Tanya lewat WhatsApp', wa(`Halo Pokdarwis Sogan, saya mau tanya soal ${L.label.toLowerCase()}.`))}${jarak}${ajakan}`,
  })
}
tulis('404.html', {
  judul: 'Halaman tidak ditemukan — Desa Wisata Sogan', desc: 'Halaman yang kamu cari tidak ditemukan.', aktif: '', kaki: false, kelas: 'tersesat',
  isi: `<section class="e404" data-phero><div class="phero__bg" aria-hidden="true">${foto('lanskap', { sizes: '100vw', segera: true, attr: 'data-phero-img' })}</div><div class="e404__isi"><p class="eyebrow glass" data-pin><i></i>Halaman 404</p><h1 class="hero__title"><span class="line"><span class="line__in" data-pline>Kayaknya</span></span><span class="line line--rot"><span class="line__in" data-pline><em>kesasar.</em></span></span></h1><p class="body-l" data-pin>Halaman yang kamu cari sudah pindah, atau alamatnya salah ketik. Jalan ke desanya masih sama.</p><div data-pin>${panah('Kembali ke Beranda', { nada: 'light', attr: 'href="/"' })}</div></div></section>`,
})

export default hasil
void gelar; void bayar; void aman; void rencana
