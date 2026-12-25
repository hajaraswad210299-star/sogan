// Kerangka dan potongan yang dipakai bersama oleh semua halaman publik.
import { rp, NOMOR_WA } from './data.mjs'

export const esc = (s) => String(s).replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
export const ik = (nama, kelas = '') => `<svg class="ik ${kelas}" aria-hidden="true"><use href="/assets/ikon.svg#${nama}"/></svg>`
export const foto = (nama, { alt = '', sizes = '(max-width: 760px) 90vw, 440px', segera = false, attr = '' } = {}) =>
  `<img src="/assets/foto/${nama}-k.webp" srcset="/assets/foto/${nama}-k.webp 760w, /assets/foto/${nama}.webp 1280w" sizes="${sizes}" alt="${esc(alt)}"${segera ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async" ${attr}/>`
export const json = (id, isi) => `<script type="application/json" id="${id}">${JSON.stringify(isi).replace(/</g, '\\u003c')}</script>`
export const wa = (teks) => `data-wa="${esc(teks)}" href="https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}" target="_blank" rel="noopener"`

const NAV = [['embung', 'Embung'], ['wisata', 'Wisata'], ['kuliner', 'Kuliner'], ['homestay', 'Homestay']]
const MENU = [
  ['/embung', 'Embung', 'embung', 'Buka 06.00–18.00 · tiket Rp 5.000', 'embung'],
  ['/wisata', 'Wisata', 'bajak', '8 paket · 12 kegiatan', 'wisata'],
  ['/kuliner', 'Kuliner', 'gudeg', 'Gudeg · cenil · empon-empon', 'kuliner'],
  ['/produk', 'Produk Lokal', 'oleh-oleh', 'Suvenir · olahan UMKM', 'produk'],
  ['/homestay', 'Homestay', 'joglo', '4 rumah warga · mulai Rp 175.000', 'homestay'],
  ['/informasi', 'Informasi', 'wiwitan', 'Agenda · kalender musim · kabar desa', 'informasi'],
]
const KENALI = [
  ['/', 'Beranda', 'Halaman utama', 'beranda'],
  ['/tentang', 'Tentang Sogan', 'Cerita desa &amp; pengelola', 'tentang'],
  ['/galeri', 'Galeri', '86 foto · 6 video', 'galeri'],
  ['/hubungi', 'Hubungi Kami', 'WhatsApp &amp; lokasi', 'hubungi'],
]
const logo = (nada) => `<a href="/" class="logo logo--${nada}" aria-label="Sogan, Desa Wisata — Beranda"><span class="logo__mark">sogan.</span><span class="logo__tag">Desa Wisata</span></a>`
const item = (aktif, kelas = '') => NAV.map(([k, t]) => `<a href="/${k}" class="nav__item ${kelas}${aktif === k ? ' is-active' : ''}"${aktif === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')
const bahasa = `<div class="lang glass" role="group" aria-label="Bahasa"><a class="lang__opt" href="{{url-id}}" lang="id" hreflang="id" aria-label="Bahasa Indonesia">ID</a><a class="lang__opt" href="{{url-en}}" lang="en" hreflang="en" aria-label="English">EN</a></div>`
const tombolMenu = `<button class="nav__menu" type="button" data-menu-open aria-expanded="false" aria-controls="menu">Semua menu <img src="/assets/icon-navigation.svg" width="18" height="18" alt="" /></button>`
export const panah = (teks, { nada = 'dark', tag = 'a', attr = '', kelas = '', cursor = 'Ayo' } = {}) =>
  `<${tag} class="btn-arrow btn-arrow--${nada} ${kelas}" ${attr} data-cursor="${cursor}"><span>${teks}</span><span class="btn-arrow__box"><img src="/assets/arrow-right-${nada === 'dark' ? 'dark' : 'light'}.svg" width="18" height="18" alt="" /></span></${tag}>`
export const rencana = (opsi = {}) => panah('Rencanakan kunjungan', { attr: 'href="/#rencana" data-to-planner', ...opsi })

const nav = (aktif) => `
  <header class="nav" data-nav>
    ${logo('light')}
    <nav class="nav__seg glass" aria-label="Utama">${item(aktif)}<span class="nav__div" aria-hidden="true"></span>${tombolMenu}</nav>
    <div class="nav__actions">${bahasa}${rencana({ nada: 'light', kelas: 'magnetic nav__rencana' })}
      <button class="nav__burger glass" type="button" data-menu-open aria-expanded="false" aria-controls="menu" aria-label="Buka semua menu"><img src="/assets/icon-navigation.svg" width="20" height="20" alt="" /></button>
    </div>
  </header>
  <nav class="fnav" data-fnav aria-label="Navigasi mengapung">
    ${logo('light')}
    <div class="nav__seg glass">${item(aktif, 'fnav__link')}<span class="nav__div fnav__link" aria-hidden="true"></span>${tombolMenu}</div>
    <button class="fnav__burger glass" type="button" data-menu-open aria-expanded="false" aria-controls="menu" aria-label="Buka semua menu"><img src="/assets/icon-navigation.svg" width="20" height="20" alt="" /></button>
    ${rencana({ nada: 'light', kelas: 'fnav__rencana' })}
  </nav>
  <div class="menu" id="menu" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Semua menu" aria-hidden="true" inert>
    <header class="menu__head">${logo('light')}
      <div class="nav__seg glass menu__seg">${item(aktif)}<span class="nav__div" aria-hidden="true"></span><button class="menu__close" type="button" data-menu-close>Tutup <img src="/assets/icon-dismiss.svg" width="18" height="18" alt="" /></button></div>
      <div class="nav__actions">${bahasa}${rencana({ nada: 'light' })}</div>
    </header>
    <div class="menu__body">
      <ul class="menu__list" data-menu-list>${MENU.map(([h, t, f, c, k], i) => `<li><a href="${h}" data-preview="/assets/foto/${f}-k.webp" data-caption="${c}"${aktif === k ? ' aria-current="page"' : ''}><span class="menu__num">0${i + 1}</span><span class="menu__label">${t}</span><img class="menu__arrow" src="/assets/arrow-right-gold.svg" width="28" height="28" alt="" /></a></li>`).join('')}</ul>
      <aside class="menu__side">
        <div class="menu__preview" data-menu-preview><img src="/assets/foto/gudeg-k.webp" alt="" class="is-on" loading="lazy" /><span class="menu__tag" data-menu-caption>Gudeg · cenil · empon-empon</span></div>
        <div class="menu__kenali"><p class="caps menu__kicker">KENALI SOGAN</p>${KENALI.map(([h, t, s, k]) => `<a href="${h}" class="menu__link"${aktif === k ? ' aria-current="page"' : ''}><span><strong>${t}</strong><small>${s}</small></span><img src="/assets/arrow-right-20.svg" width="20" height="20" alt="" /></a>`).join('')}</div>
      </aside>
    </div>
    <footer class="menu__bottom">
      ${rencana({ nada: 'light', kelas: 'menu__rencana' })}
      <div class="theme glass" role="group" aria-label="Tema"><button type="button" class="theme__opt is-active" data-tema-ke="terang" aria-pressed="true" aria-label="Mode terang"><img src="/assets/icon-sunny.svg" width="20" height="20" alt="" /></button><button type="button" class="theme__opt" data-tema-ke="gelap" aria-pressed="false" aria-label="Mode gelap"><img src="/assets/icon-moon.svg" width="20" height="20" alt="" /></button></div>
      <div class="menu__contact"><a ${wa('Halo Pokdarwis Sogan, saya mau tanya soal kunjungan.')}>WhatsApp pengelola</a><span>Wates, Kulon Progo</span><a href="#" data-segera="Instagram">Instagram</a></div>
    </footer>
  </div>`

const sosial = [['ig', 'Instagram', 2], ['wa', 'WhatsApp', 4], ['yt', 'YouTube', -3]].map(([k, t, r]) =>
  `<a ${k === 'wa' ? wa('Halo Pokdarwis Sogan, saya mau tanya soal kunjungan.') : `href="#" data-segera="${t}"`} class="social__btn"><span class="sicon"><img class="sicon__blob" src="/assets/blob-${k}.svg" width="32" height="32" alt="" /><img class="sicon__glyph" style="--r:${r}deg" src="/assets/glyph-${k}.svg" width="32" height="32" alt="" /></span>${t}</a>`).join('')

export const ajakan = `
    <section class="ajakan" id="ajakan">
      <div class="ajakan__bg" aria-hidden="true"><img src="/assets/landscape.webp" alt="" data-parallax-img loading="lazy" /><div class="ajakan__fade-top"></div><div class="ajakan__fade-bottom"></div></div>
      <div class="stack" data-stack>
        <a class="stack__card stack__card--l" href="/wisata/kegiatan"><img src="/assets/sawah.webp" alt="" loading="lazy" /><span>Sawah</span></a>
        <a class="stack__card stack__card--r" href="/wisata/dolan-tradisional"><img src="/assets/dolanan.webp" alt="" loading="lazy" /><span>Dolanan</span></a>
        <a class="stack__card stack__card--c" href="/kuliner"><img src="/assets/dapur.webp" alt="" loading="lazy" /><span>Dapur</span></a>
      </div>
      <h2 class="h-56 center" data-split>Cerita Berikutnya<br /><em>Dimulai di Sogan.</em></h2>
      <p class="body muted center" data-reveal>Pilih tanggal, ajak rombongan, dan biarkan warga desa menyiapkan harimu.</p>
      <div data-reveal>${rencana({ kelas: 'magnetic' })}</div>
      <div class="ajakan__spacer" aria-hidden="true"></div>
      <div class="social" data-reveal><p class="label-strong">Ikuti kabar desa</p><div class="social__row">${sosial}</div></div>
    </section>`

const footer = `
  <footer class="footer">
    <div class="footer__top">
      <div class="footer__brand">${logo('dark')}
        <p class="small muted">Kabar musim tanam, panen, dan agenda desa dikirim lewat WhatsApp, sebulan sekali.</p>
        <form class="optin" data-optin><label class="optin__input"><img src="/assets/icon-phone.svg" width="18" height="18" alt="" /><input type="tel" inputmode="tel" autocomplete="tel" placeholder="Nomor WhatsApp" aria-label="Nomor WhatsApp" required /></label><button type="submit" class="optin__btn">Kabari saya</button></form>
        <p class="small muted">Dengan mendaftar, kamu setuju dengan <a href="/kebijakan-privasi" class="ulink accent">Kebijakan privasi</a>.</p>
      </div>
      <div class="footer__cols">
        <div class="fcol fcol--120"><p class="label-strong">Jelajahi</p><a href="/embung">Embung</a><a href="/wisata">Wisata</a><a href="/kuliner">Kuliner</a><a href="/produk">Produk Lokal</a><a href="/homestay">Homestay</a></div>
        <div class="fcol fcol--120"><p class="label-strong">Desa</p><a href="/tentang">Tentang Sogan</a><a href="/galeri">Galeri</a><a href="/informasi">Informasi</a><a href="/hubungi">Hubungi Kami</a><a href="/tentang?kemitraan=1#kemitraan">Kemitraan &amp; CSR</a></div>
        <div class="fcol fcol--140"><p class="label-strong">Bantuan</p><a href="/#tanya">Tanya jawab</a><a href="/hubungi#lokasi">Cara ke Sogan</a><a href="/syarat-ketentuan#pasal-3">Kebijakan pembatalan</a></div>
        <div class="fcol fcol--grow"><p class="label-strong">Kontak</p><a ${wa('Halo Pokdarwis Sogan, saya mau tanya soal kunjungan.')}>WhatsApp Pokdarwis Sogan</a><span>Desa Sogan, Wates, Kulon Progo</span><span>Setiap hari, 08.00–16.00</span></div>
      </div>
    </div>
    <div class="footer__legal small muted"><a href="/kebijakan-privasi">Kebijakan privasi</a><span>© 2026 Desa Wisata Sogan · Dikelola Pokdarwis Sogan Sumringah</span><a href="/syarat-ketentuan">Syarat &amp; ketentuan</a></div>
    <div class="wordmark" data-wordmark aria-hidden="true"><div class="wordmark__isi">${[0, 1, 2, 3, 4, 5].map((i) => `<p class="wordmark__text wordmark__text--${i}">Desa Sogan</p>`).join('')}</div><div class="wordmark__fade"></div></div>
  </footer>`

export const halaman = ({ judul, desc, aktif, isi, beranda = false, kaki = true, kelas = '', og = 'lanskap', bar = '' }) => `<!DOCTYPE html>
<html lang="id" data-nomor-wa="${NOMOR_WA}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>${esc(judul)}</title>
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />
  <!-- Pratinjau: hapus baris robots ini saat rilis -->
  <meta name="robots" content="noindex" />
  <meta name="theme-color" content="#0f3d2b" />
  <meta name="description" content="${esc(desc)}" />
  <meta property="og:title" content="${esc(judul)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:image" content="https://sogan.vercel.app/assets/foto/${og}.webp" />
  <script>
  // Layar pembuka "sogan.": tampil sejak cat pertama saat pindah halaman atau kunjungan baru, tidak saat tombol kembali.
  (function (d, s, n, p) {
    try { if (localStorage.getItem('sogan-tema') === 'gelap') d.dataset.tema = 'gelap'; } catch (e) {}
    try { s = JSON.parse(sessionStorage.getItem('sogan-pindah')); sessionStorage.removeItem('sogan-pindah'); } catch (e) {}
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    n = (performance.getEntriesByType('navigation')[0] || {}).type;
    p = s && Date.now() - s.t < 20000;
    if (!p && (n === 'back_forward' || (n === 'reload' && ['/', '/en', '/en/'].indexOf(location.pathname) < 0))) return;
    d.classList.add('muat');
    if (p) { d.classList.add('pindah'); window.soganDari = s.v; }
    setTimeout(function () { d.classList.remove('muat', 'pindah'); }, 12000);
  })(document.documentElement);
  </script>
  <link rel="alternate" hreflang="id" href="https://sogan.vercel.app{{url-id}}" />
  <link rel="alternate" hreflang="en" href="https://sogan.vercel.app{{url-en}}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Urbanist:wght@400;500;600;800&family=STIX+Two+Text:ital,wght@1,400&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/styles.css" />
  <link rel="stylesheet" href="/halaman.css" />
</head>
<body class="${beranda ? '' : 'dalam '}${kelas}">
  <div class="loader" aria-hidden="true"><div class="loader__inner"><div class="loader__logo"><span>sogan.</span></div><div class="loader__count"><span data-count>0</span>%</div></div><div class="loader__bar"><i></i></div></div>
  <script>if (window.soganDari) { document.querySelector('.loader [data-count]').textContent = Math.round(soganDari); document.querySelector('.loader__bar i').style.transform = 'scaleX(' + soganDari / 100 + ')'; }</script>
  <a class="lewati" href="#top">Lewati ke isi</a>
  <div class="cursor" aria-hidden="true"><span class="cursor__label"></span></div>
  ${nav(aktif)}
  <main id="top">${isi}</main>
  ${kaki ? footer : ''}
  ${bar}
  <div class="toast" role="status" aria-live="polite" data-toast></div>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js"></script>
  <script src="/main.js"></script>
  <script src="/halaman.js"></script>
</body>
</html>
`

/* ---------- Potongan halaman dalam ---------- */
export const hero = ({ foto: f, atas, judul, fakta, detail = false, galeri, satuBaris = false }) => `
    <section class="phero${detail ? ' phero--detail' : ''}" data-phero>
      <div class="phero__bg" aria-hidden="true">${foto(f, { sizes: '100vw', segera: true, attr: 'data-phero-img' })}</div>
      <div class="phero__isi">
        <div class="phero__judul">
          <p class="label" data-pin>${Array.isArray(atas) ? atas.map(([t, h], i) => (h ? `<a href="${h}" class="phero__remah">${t}</a>` : `<span>${t}</span>`) + (i < atas.length - 1 ? '<i>/</i>' : '')).join('') : atas}</p>
          <h1 class="phero__h">${satuBaris
    ? `<span class="line"><span class="line__in" data-pline>${judul[0] ? judul[0] + ' ' : ''}<em>${judul[1]}</em></span></span>`
    : `<span class="line"><span class="line__in" data-pline>${judul[0]}</span></span><span class="line"><span class="line__in" data-pline><em>${judul[1]}</em></span></span>`}</h1>
        </div>
        ${galeri ? `<button type="button" class="phero__foto glass" data-pin data-buka-foto="0">${ik('galeri')}<span>1 / ${galeri} foto</span></button>` : fakta ? `<p class="phero__fakta" data-pin>${fakta}</p>` : ''}
      </div>
    </section>`

export const chips = (nama, daftar, aktif) => `<div class="chips" role="group" aria-label="${nama}">${daftar.map(([v, t]) => `<button type="button" class="chip${v === aktif ? ' is-active' : ''}" data-nilai="${v}" aria-pressed="${v === aktif}">${t}</button>`).join('')}</div>`
export const catatan = (awal) => `<p class="catatan small muted" aria-live="polite"><i></i><span data-catatan>${awal}</span></p>`
export const label = (teks, id = '') => `<div class="label-section" data-line${id ? ` id="${id}"` : ''}><p class="label">${teks}</p><span class="rule"></span></div>`
export const strip = (teks, tautan, attr) => `
    <section class="strip-wrap"><a class="strip" ${attr} data-rise data-cursor="Ayo"><span class="strip__t">${teks}</span><span class="link-arrow">${tautan} ${ik('panah')}</span></a></section>`

const kartu = ({ href, f, alt, kat, nama, bawah, harga, grup = '', kelas = '', bidik = 'Lihat' }) => `
        <a class="kartu ${kelas}" href="${href}"${grup ? ` data-grup="${grup}"` : ''} data-kartu data-cursor="${bidik}">
          <span class="kartu__foto">${foto(f, { alt: alt || nama, attr: 'class="zoom"' })}</span>
          ${kat ? `<span class="kartu__kat">${kat}</span>` : ''}
          <h3 class="h-28">${nama}</h3>
          <p class="small muted kartu__bawah"><span>${bawah}</span>${harga ? `<span class="titik"> · </span><span class="kartu__harga">${harga}</span>` : ''}</p>
        </a>`
export const kartuKegiatan = (x) => kartu({ href: `/wisata/kegiatan/${x.slug}`, f: x.foto, kat: x.kat, nama: x.nama, bawah: x.info, harga: rp(x.harga), grup: x.grup })
export const kartuKuliner = (x) => kartu({ href: `/kuliner/${x.slug}`, f: x.foto, kat: x.kat, nama: x.nama, bawah: x.oleh, harga: `${rp(x.harga)} ${x.satuan}`, grup: x.grup })
export const kartuProduk = (x) => kartu({ href: `/produk/${x.slug}`, f: x.foto, kat: x.oleh, nama: x.nama, bawah: rp(x.harga), harga: x.satuan, grup: x.grup })
export const kartuRumah = (x) => kartu({ href: `/homestay/${x.slug}`, f: x.foto, kat: `${x.kamar} kamar · maks. ${x.maks} orang`, nama: x.nama, bawah: `${rp(x.harga)} / kamar / malam`, grup: x.grup })
export const kartuKabar = (x) => `
        <a class="kartu kartu--kabar" href="${x.href}" data-grup="${x.topik.toLowerCase()}" data-kartu data-cursor="Baca">
          <span class="kartu__foto">${foto(x.foto, { alt: x.judul, attr: 'class="zoom"' })}</span>
          <span class="kartu__kat">${x.topik} · ${x.tgl}</span><h3 class="h-28">${x.judul}</h3><p class="small muted">${x.meta}</p></a>`
export const kartuPaket = (x) => `
        <a class="kpaket" href="/wisata/${x.slug}" data-grup="${x.grup}" data-maks="${x.maks}" data-kartu data-cursor="Pesan">
          <span class="kpaket__foto">${foto(x.foto, { alt: x.nama, attr: 'class="zoom"' })}</span>
          <span class="kpaket__isi">
            <span class="kpaket__lencana"><span class="badge"><img src="/assets/dot-badge.svg" width="6" height="6" alt="" />Siap dipesan</span><span class="caps muted">PAKET ${x.k.toUpperCase()}</span></span>
            <h3 class="h-28">${x.nama}</h3>
            <p class="small muted kpaket__desc">${x.desc}</p>
            <p class="caps muted kpaket__cocok">${x.cocok}</p>
            <span class="kpaket__kaki"><span class="kpaket__harga"><span class="serif-40">${rp(x.harga)}</span> <span class="small muted">per ${x.satuan || 'orang'}</span></span><span class="link-arrow accent">Pesan ${ik('panah')}</span></span>
          </span>
        </a>`
export const badge = (t = 'Siap dipesan') => `<span class="badge"><img src="/assets/dot-badge.svg" width="6" height="6" alt="" />${t}</span>`
export const baris = (daftar) => `<dl class="baris">${daftar.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`
export const aman = `
            <div class="kabar-dp"><span class="kabar-dp__ik">${ik('perisai')}</span><div><p class="label-strong">DP aman, bisa kembali</p><p class="small muted">Batal paling lambat H-3, DP kembali penuh. Ganti tanggal gratis satu kali. Transfer hanya ke rekening atas nama Pokdarwis.</p><a href="/syarat-ketentuan" class="tautan">Baca syarat &amp; ketentuan</a></div></div>`
export const bayar = `<div class="bayar"><span class="small muted">Bayar pakai</span><span class="cip">${ik('qr')}QRIS</span><span class="cip">${ik('bank')}Transfer bank</span><span class="cip">${ik('uang')}Tunai di lokasi</span></div>`
export const langkah = (daftar) => `<ol class="langkah">${daftar.map((t, i) => `<li data-reveal><span class="mono">0${i + 1}</span><p>${t}</p></li>`).join('')}</ol>`
export const fasilitas = (daftar) => `
          <div class="blok"><h2 class="h-44" data-split>Fasilitas &amp; keamanan</h2>
            <div class="fas">${daftar.map(([i, a, b]) => `<div class="fas__item" data-rise><span class="fas__ik">${ik(i)}</span><div><p class="label-strong">${a}</p><p class="small muted">${b}</p></div></div>`).join('')}</div></div>`
export const tautanKartu = ({ href, f, atas, judul, bawah }) => `
          <a class="tkartu" href="${href}" data-rise data-cursor="Lihat"><span class="tkartu__foto">${foto(f, { sizes: '160px' })}</span><span class="tkartu__t"><span class="small muted">${atas}</span><strong>${judul}</strong><span class="small muted">${bawah}</span></span>${ik('panah')}</a>`

export const detail = ({ lead, cerita, sesudah = '', panel, terkaitJudul, terkait }) => `
    <section class="detail">
      <div class="detail__cerita"><p class="detail__lead" data-split>${lead[0]} <em>${lead[1]}</em></p>${cerita}</div>
      <aside class="panel" data-panel>${panel}</aside>
      <div class="detail__sesudah">${sesudah}</div>
    </section>
    <section class="terkait">${label(terkaitJudul)}<div class="grid3 geser">${terkait}</div></section>`

export const panel = ({ judul, lencana = badge(), harga, per, atasHarga = 'Harga', cek, info, tengah = bayar + aman, tombol, bawah = '', ekstra = '' }) => `
        <div class="panel__kepala"><p class="h-22">${judul}</p>${lencana}</div>
        <div class="panel__harga"><p class="caps muted">${atasHarga}</p><p class="panel__angka">${harga}${per ? ` <span>/ ${per}</span>` : ''}</p>${cek ? `<p class="small panel__cek">${ik('centang')}${cek}</p>` : ''}</div>
        ${baris(info)}${tengah}
        <div class="panel__aksi">${tombol}${bawah ? `<p class="small muted center">${bawah}</p>` : ''}${ekstra}</div>`
export const barBawah = (atas, harga, tombol) => `<div class="bbar" data-bbar><div><p class="small">${atas}</p><p class="bbar__harga">${harga}</p></div>${tombol}</div>`
export { rp }
