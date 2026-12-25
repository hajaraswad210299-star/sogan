/* Sogan — interaksi halaman dalam: saringan, laci pesan, galeri, kalender, formulir */
(() => {
  const { $, $$, toast, lenis, waUrl, keHasil, finePointer, gerak } = window.Sogan;
  const ik = (n) => `<svg class="ik" aria-hidden="true"><use href="/assets/ikon.svg#${n}"/></svg>`;
  const aman = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rp = (n) => 'Rp ' + n.toLocaleString('id-ID');
  const data = (id) => { const el = document.getElementById(id); return el ? JSON.parse(el.textContent) : null; };
  const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const hariIni = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const tambahHari = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const kunci = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dari = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const pendek = (d, th = true) => `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()].slice(0, 3)}${th ? ' ' + d.getFullYear() : ''}`;
  const berikut = (hari, mulai = hariIni()) => tambahHari(mulai, (hari - mulai.getDay() + 7) % 7);
  const param = new URLSearchParams(location.search);
  const segarkan = () => window.ScrollTrigger && ScrollTrigger.refresh();
  const buka = (url) => window.open(url, '_blank', 'noopener');
  const hpSah = (v) => /^(0|62)8\d{7,12}$/.test(v.replace(/[^\d]/g, ''));
  const salin = async (t, pesan) => { try { await navigator.clipboard.writeText(t); toast(pesan); } catch { toast('Belum bisa menyalin. Tekan lama untuk menyalin manual.'); } };

  /* ---------- Kartu muncul saat digulir ---------- */
  if (gerak) {
    ScrollTrigger.batch('[data-kartu]', {
      start: 'top 92%', once: true,
      onEnter: (els) => gsap.from(els, { y: 56, opacity: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out', clearProps: 'transform,opacity' }),
    });
    $$('.kartu__foto').slice(0, 24).forEach((f) => gsap.from(f, { clipPath: 'inset(24% 0 0 0 round 20px)', duration: 1.2, ease: 'expo.out', clearProps: 'clipPath', scrollTrigger: { trigger: f, start: 'top 92%' } }));
  }
  const munculkan = (els) => { if (gerak && els.length) { gsap.killTweensOf(els); gsap.fromTo(els, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.04, ease: 'expo.out', clearProps: 'transform,opacity' }); } };
  const setCip = (cips, v) => cips.forEach((c) => { const on = c.dataset.nilai === v; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', on); });

  /* ---------- Saringan ---------- */
  $$('[data-saring]').forEach((kotak) => {
    const milik = (el) => el.closest('[data-saring], [data-tab-isi]') === kotak;
    const cips = $$('.chip[data-nilai]', kotak).filter(milik);
    const kartu = $$('[data-kartu]', kotak);
    const ket = $$('[data-catatan]', kotak).filter(milik)[0];
    const kosong = $('[data-kosong]', kotak);
    const cipOrang = $('[data-orang]', kotak);
    const jumlah = kartu.filter((k) => !('tetap' in k.dataset)).length;
    let nilai = 'semua';
    let orang = cipOrang ? Math.min(999, parseInt(param.get('orang'), 10) || 0) : 0;
    const terapkan = (animasi) => {
      let n = 0;
      const tampil = [];
      kartu.forEach((k) => {
        const tetap = 'tetap' in k.dataset;
        const cocok = tetap || ((nilai === 'semua' || (k.dataset.grup || '').split(' ').includes(nilai)) && (!orang || +k.dataset.maks >= orang));
        k.hidden = !cocok;
        if (cocok) { tampil.push(k); if (!tetap) n++; }
      });
      if (kosong) {
        kosong.hidden = n > 0;
        $$('[data-tetap]', kotak).forEach((k) => { k.hidden = n === 0 || (nilai !== 'semua' && nilai !== 'sekolah' && n > 5); });
      }
      $$('[data-kelompok]', kotak).forEach((g) => { g.hidden = !$$('[data-kartu]', g).some((k) => !k.hidden); });
      if (cipOrang) { cipOrang.hidden = !orang; cipOrang.innerHTML = `${orang} orang ${ik('tutup')}`; cipOrang.setAttribute('aria-label', `Hapus filter ${orang} orang`); }
      if (ket) {
        const lab = (cips.find((c) => c.dataset.nilai === nilai) || {}).textContent || '';
        if (nilai === 'semua' && !orang) ket.textContent = kotak.dataset.awal;
        else if (kotak.dataset.jenis === 'paket') ket.textContent = `${n} dari ${jumlah} paket cocok untuk ${orang ? `${orang} orang` : lab.toLowerCase()}`;
        else ket.textContent = (kotak.dataset.hitung || '{n}').replace('{n}', n) + (kotak.dataset.hitung && kotak.dataset.hitung.endsWith('cocok') ? ` untuk ${lab.toLowerCase()}` : '');
      }
      if ('masonry' in kotak.dataset) $('.masonry', kotak).classList.toggle('is-saring', nilai !== 'semua');
      if (animasi) munculkan(tampil);
      segarkan();
    };
    const catat = () => {
      if (!kotak.dataset.parameter) return;
      const u = new URL(location.href);
      nilai === 'semua' ? u.searchParams.delete(kotak.dataset.parameter) : u.searchParams.set(kotak.dataset.parameter, nilai);
      orang ? u.searchParams.set('orang', orang) : u.searchParams.delete('orang');
      history.replaceState(null, '', u);
    };
    cips.forEach((c) => c.addEventListener('click', () => {
      nilai = c.dataset.nilai; setCip(cips, nilai); terapkan(true); catat();
      c.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }));
    const hapus = () => { orang = 0; terapkan(true); catat(); };
    cipOrang && cipOrang.addEventListener('click', hapus);
    $('[data-hapus-orang]', kotak) && $('[data-hapus-orang]', kotak).addEventListener('click', hapus);
    const awal = kotak.dataset.parameter && param.get(kotak.dataset.parameter);
    if (awal && cips.some((c) => c.dataset.nilai === awal)) { nilai = awal; setCip(cips, nilai); }
    if (nilai !== 'semua' || orang) terapkan(false);
  });

  /* ---------- Informasi: bagian per tab ---------- */
  $$('[data-tab-isi]').forEach((kotak) => {
    const cips = $$('.chip[data-nilai]', kotak).filter((c) => c.closest('[data-saring], [data-tab-isi]') === kotak);
    const ket = $('[data-catatan]', kotak);
    const teks = { semua: 'Jadwal diperbarui setiap Senin', agenda: '8 agenda sampai April 2027', kalender: 'Klik tanggal untuk melihat detail', kabar: '7 berita · terbaru dulu' };
    const pilih = (v, animasi) => {
      setCip(cips, v);
      const tampil = $$('[data-bagian]', kotak).filter((b) => { const on = b.dataset.bagian.split(' ').includes(v); b.hidden = !on; return on; });
      ket.textContent = teks[v];
      if (animasi) munculkan(tampil);
      segarkan();
    };
    cips.forEach((c) => c.addEventListener('click', () => {
      pilih(c.dataset.nilai, true);
      const u = new URL(location.href); c.dataset.nilai === 'semua' ? u.searchParams.delete('lihat') : u.searchParams.set('lihat', c.dataset.nilai); history.replaceState(null, '', u);
    }));
    if (teks[param.get('lihat')]) pilih(param.get('lihat'), false);
  });

  /* ---------- Agenda: tanggal rutin digeser, yang lewat disembunyikan ---------- */
  const tglAgenda = (tgl, ulang) => { const t = dari(tgl); return ulang === undefined || t >= hariIni() ? t : berikut(+ulang); };
  $$('.agenda').forEach((a) => {
    const t = tglAgenda(a.dataset.tgl, a.dataset.ulang);
    if (t < hariIni()) { a.remove(); return; }
    a.dataset.urut = +t;
    if (a.dataset.ulang !== undefined) { const [h, d, b] = $('.agenda__tgl', a).children; h.textContent = HARI[t.getDay()]; d.textContent = t.getDate(); b.textContent = BULAN[t.getMonth()].slice(0, 3); }
  });
  const daftarAgenda = $('.agenda-daftar');
  if (daftarAgenda) [...daftarAgenda.children].sort((a, b) => a.dataset.urut - b.dataset.urut).forEach((a) => daftarAgenda.append(a));
  if (gerak && $('[data-musim]')) gsap.from('[data-musim] i', { scaleX: 0, transformOrigin: 'left', duration: 0.9, stagger: 0.05, ease: 'expo.out', scrollTrigger: { trigger: '[data-musim]', start: 'top 90%' } });

  /* ---------- Kalender kegiatan ---------- */
  (() => {
    const kal = $('[data-kal]');
    if (!kal) return;
    const acara = data('data-agenda');
    const pada = (d) => acara.filter((a) => { const m = dari(a.tgl); return a.ulang !== undefined ? d >= m && d.getDay() === a.ulang : d >= m && d <= dari(a.akhir || a.tgl); });
    let pilih = hariIni();
    for (let i = 0; i < 400 && !pada(pilih).length; i++) pilih = tambahHari(pilih, 1);
    let bulan = new Date(pilih.getFullYear(), pilih.getMonth(), 1);
    const sisi = $('[data-kal-sisi]', kal), grid = $('[data-kal-grid]', kal);
    const gambarSisi = () => {
      const ada = pada(pilih);
      sisi.innerHTML = `<p class="caps green">${pendek(pilih).toUpperCase()}</p>` + (ada.length ? ada.map((a) => `<div class="kal__acara"><h3 class="h-28">${aman(a.nama)}</h3><dl class="baris"><div><dt>Jam</dt><dd>${a.jam}</dd></div><div><dt>Tempat</dt><dd>${a.tempat}</dd></div><div><dt>Biaya</dt><dd>${a.biaya}</dd></div>${a.panitia ? `<div><dt>Panitia</dt><dd>${a.panitia}</dd></div>` : ''}</dl><a class="btn-hijau" href="/informasi/${a.slug}">Lihat detail ${ik('panah')}</a></div>`).join('') : '<p class="body muted">Belum ada acara di tanggal ini. Embung tetap buka 06.00–18.00.</p>');
      if (gerak) gsap.from(sisi.children, { y: 16, opacity: 0, duration: 0.6, stagger: 0.06, ease: 'expo.out' });
    };
    const gambar = () => {
      $('[data-kal-bulan]', kal).textContent = `${BULAN[bulan.getMonth()]} ${bulan.getFullYear()}`;
      const awal = tambahHari(bulan, -((bulan.getDay() + 6) % 7));
      const minggu = Math.ceil(((bulan.getDay() + 6) % 7 + new Date(bulan.getFullYear(), bulan.getMonth() + 1, 0).getDate()) / 7);
      grid.innerHTML = Array.from({ length: minggu * 7 }, (_, i) => {
        const d = tambahHari(awal, i), ada = pada(d), luar = d.getMonth() !== bulan.getMonth();
        return `<button type="button" class="kal__h${luar ? ' is-luar' : ''}${ada.length && !luar ? ' ada' : ''}${kunci(d) === kunci(pilih) ? ' is-active' : ''}" data-d="${kunci(d)}" aria-label="${pendek(d)}${ada.length ? ', ' + ada.map((a) => aman(a.nama)).join(', ') : ''}"${kunci(d) === kunci(pilih) ? ' aria-current="date"' : ''}><b>${d.getDate()}</b>${ada.length && !luar ? `<span><i></i><em>${aman(ada[0].nama.split(' ')[ada[0].ulang === 4 ? 1 : 0])}</em></span>` : ''}</button>`;
      }).join('');
      $('[data-kal-geser="-1"]', kal).disabled = bulan <= hariIni();
    };
    grid.addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (!b) return; pilih = dari(b.dataset.d); if (pilih.getMonth() !== bulan.getMonth()) bulan = new Date(pilih.getFullYear(), pilih.getMonth(), 1); gambar(); gambarSisi(); const n = $(`[data-d="${kunci(pilih)}"]`, grid); n && n.focus({ preventScroll: true }); });
    $$('[data-kal-geser]', kal).forEach((b) => b.addEventListener('click', () => { bulan = new Date(bulan.getFullYear(), bulan.getMonth() + +b.dataset.kalGeser, 1); gambar(); munculkan($$('.kal__h', grid)); segarkan(); }));
    gambar(); gambarSisi();
  })();

  /* ---------- Embung ---------- */
  (() => {
    const cara = $('[data-cara]');
    if (cara) {
      const item = $$('[data-cara-item]', cara), pf = $('[data-cara-foto]', cara);
      const aktif = (it, buka2 = true) => {
        item.forEach((x) => { const on = x === it && buka2; x.classList.toggle('is-active', on); $('button', x).setAttribute('aria-expanded', on); });
        if (!it) return;
        const src = it.dataset.foto;
        let img = $$('img', pf).find((i) => i.getAttribute('src') === src);
        if (!img) { img = new Image(); img.alt = ''; img.src = src; pf.append(img); void img.offsetWidth; }
        $$('img', pf).forEach((i) => i.classList.toggle('is-on', i === img));
      };
      item.forEach((it) => {
        if (finePointer) it.addEventListener('mouseenter', () => aktif(it));
        $('button', it).addEventListener('focus', () => finePointer && aktif(it));
        $('button', it).addEventListener('click', () => { aktif(it, finePointer || !it.classList.contains('is-active')); setTimeout(segarkan, 520); });
      });
      if (finePointer && gerak) {
        const y = gsap.quickTo(pf, 'y', { duration: 0.7, ease: 'power3' }), x = gsap.quickTo(pf, 'x', { duration: 0.9, ease: 'power3' }), rot = gsap.quickTo(pf, 'rotation', { duration: 0.8, ease: 'power3' });
        let px = 0;
        gsap.set(pf, { rotation: 4 });
        $('.cara__daftar', cara).addEventListener('pointermove', (e) => {
          const r = $('.cara__daftar', cara).getBoundingClientRect();
          y(Math.max(-60, Math.min(r.height - 280, e.clientY - r.top - 170))); x((e.clientX - r.left - r.width / 2) * 0.06);
          rot(4 + Math.max(-8, Math.min(8, (e.clientX - px) * 0.6))); px = e.clientX;
        });
      }
    }
    const mg = $('[data-minggu]');
    if (mg) {
      const kini = new Date();
      let t = berikut(0);
      if ((kini.getDay() === 6 && kini.getHours() >= 17) || kini.getDay() === 0) t = tambahHari(berikut(0), 7);
      mg.textContent = `Minggu, ${t.getDate()} ${BULAN[t.getMonth()].slice(0, 3)} ${t.getFullYear()}`;
      $('[data-wa-minggu]').href = waUrl(`Halo Pokdarwis Sogan, saya mau daftar Lomba Pancing Mingguan, ${mg.textContent}.\n• Nama: `);
    }
    const busur = $('[data-busur]');
    if (busur) {
      const jam = new Date().getHours() + new Date().getMinutes() / 60;
      const k = $$('.busur__k', busur);
      let kini = -1;
      k.forEach((el, i) => { const [h, m] = el.dataset.jam.split('.').map(Number); if (jam >= h + m / 60) kini = i; });
      k[kini < 0 ? 0 : kini].classList.add('is-kini');
      if (gerak) {
        gsap.fromTo('[data-busur-tutup]', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: busur, start: 'top 85%', end: 'top 20%', scrub: 0.6 } });
        gsap.from(k, { y: 120, opacity: 0, duration: 1.3, stagger: 0.12, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: busur, start: 'top 75%' } });
      }
    }
    const terang = $('[data-terang]');
    if (terang && gerak && window.SplitText) SplitText.create(terang, { type: 'words', onSplit: (s) => gsap.fromTo(s.words, { color: '#b9b8ac' }, { color: '#0e1a13', stagger: 0.05, ease: 'none', scrollTrigger: { trigger: terang, start: 'top 80%', end: 'bottom 45%', scrub: true } }) });
    if (gerak && $('[data-tonggak]')) {
      gsap.from('.tonggak__garis i', { scaleX: 0, transformOrigin: 'left', ease: 'none', scrollTrigger: { trigger: '[data-tonggak]', start: 'top 80%', end: 'top 30%', scrub: 0.6 } });
      gsap.from('.tonggak__k', { y: 60, opacity: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '[data-tonggak]', start: 'top 75%' } });
    }
  })();

  /* ---------- Laci: panel kanan di layar lebar, lembar bawah di ponsel ---------- */
  let laci = null;
  const fokusBisa = (el) => $$('a[href], button:not([disabled]), input:not([disabled]), textarea, select', el).filter((x) => x.offsetParent !== null);
  const tutupLaci = (cepat) => {
    if (!laci) return;
    const { el, papan, asal, sesudah } = laci; laci = null;
    const beres = () => { el.remove(); if (!laci) { document.body.classList.remove('is-locked', 'laci-buka'); lenis && lenis.start(); } sesudah && sesudah(); };
    asal && asal.focus && asal.focus({ preventScroll: true });
    if (gerak && !cepat) {
      const hp = innerWidth <= 760;
      gsap.to($('.laci__tirai', el), { opacity: 0, duration: 0.35 });
      gsap.to(papan, { [hp ? 'yPercent' : 'xPercent']: 100, duration: 0.45, ease: 'power3.in', onComplete: beres });
    } else beres();
  };
  const bukaLaci = (isi, { asal, judul, kelas = '', sesudah } = {}) => {
    tutupLaci(true);
    const el = document.createElement('div');
    el.className = 'laci ' + kelas;
    el.innerHTML = `<div class="laci__tirai" data-tutup></div><div class="laci__papan" role="dialog" aria-modal="true" aria-label="${aman(judul)}" data-lenis-prevent tabindex="-1"></div>`;
    const papan = $('.laci__papan', el);
    typeof isi === 'string' ? (papan.innerHTML = isi) : papan.append(isi);
    document.body.append(el);
    document.body.classList.add('is-locked', 'laci-buka');
    lenis && lenis.stop();
    laci = { el, papan, asal, sesudah };
    el.addEventListener('click', (e) => { if (e.target.closest('[data-tutup]')) tutupLaci(); });
    if (gerak) {
      const hp = innerWidth <= 760;
      gsap.from($('.laci__tirai', el), { opacity: 0, duration: 0.4 });
      gsap.from(papan, { [hp ? 'yPercent' : 'xPercent']: 100, duration: 0.75, ease: 'expo.out', clearProps: 'transform' });
    }
    setTimeout(() => papan.focus({ preventScroll: true }), 40);
    return papan;
  };
  document.addEventListener('keydown', (e) => {
    if (!laci) return;
    if (e.key === 'Escape') { tutupLaci(); return; }
    if (e.key !== 'Tab') return;
    const f = fokusBisa(laci.papan);
    if (!f.length) return;
    if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === laci.papan)) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  const tombolTutup = `<button type="button" class="ctrl ctrl--tutup" data-tutup aria-label="Tutup">${ik('tutup')}</button>`;
  const kepala = (atas, judul) => `<div class="laci__kepala"><div>${atas ? `<p class="caps green">${atas}</p>` : ''}<h2 class="h-36">${judul}</h2></div>${tombolTutup}</div>`;

  /* ---------- Kalender pilih tanggal (dipakai laci pesan dan rencana) ---------- */
  const kalender = (wadah, { mulai, akhir = null, rentang = false, status = () => null, ket = '', onPilih }) => {
    const min = tambahHari(hariIni(), 1);
    let bulan = new Date((mulai || min).getFullYear(), (mulai || min).getMonth(), 1);
    const gambar = () => {
      const awal = tambahHari(bulan, -((bulan.getDay() + 6) % 7));
      const minggu = Math.ceil(((bulan.getDay() + 6) % 7 + new Date(bulan.getFullYear(), bulan.getMonth() + 1, 0).getDate()) / 7);
      // hari penuh pertama sesudah check-in tetap boleh jadi hari check-out
      let pulang = null;
      if (rentang && mulai && !akhir) for (let i = 1; i < 60 && !pulang; i++) { const x = tambahHari(mulai, i), st = status(x); if (st && st.mati) pulang = kunci(x); }
      const maxB = new Date(min.getFullYear(), min.getMonth() + 11, 1);
      wadah.innerHTML = `<div class="ktgl__atas"><div><p class="label-strong">${rentang ? 'Tanggal menginap' : 'Tanggal kunjungan'}</p><p class="small muted" aria-live="polite">${BULAN[bulan.getMonth()]} ${bulan.getFullYear()}${ket ? ' · ' + ket : ''}</p></div><div class="ktgl__nav"><button type="button" data-g="-1" aria-label="Bulan sebelumnya"${bulan <= min ? ' disabled' : ''}>${ik('kiri')}</button><button type="button" data-g="1" aria-label="Bulan berikutnya"${bulan >= maxB ? ' disabled' : ''}>${ik('kanan')}</button></div></div>
        <div class="ktgl__hari">${['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((h) => `<span>${h}</span>`).join('')}</div>
        <div class="ktgl__grid">${Array.from({ length: minggu * 7 }, (_, i) => {
        const d = tambahHari(awal, i), luar = d.getMonth() !== bulan.getMonth(), lewat = d < min;
        const s = luar || lewat ? null : status(d);
        const pil = (mulai && kunci(d) === kunci(mulai)) || (akhir && kunci(d) === kunci(akhir));
        const antara = mulai && akhir && d > mulai && d < akhir;
        const mati = luar || lewat || (s && s.mati && kunci(d) !== pulang);
        return `<button type="button" data-d="${kunci(d)}" class="ktgl__h${mati ? ' is-mati' : ''}${s && s.penuh ? ' is-penuh' : ''}${s && s.sedikit ? ' is-sedikit' : ''}${pil && !luar ? ' is-active' : ''}${antara && !luar ? ' is-antara' : ''}"${mati ? ' disabled' : ''} aria-label="${pendek(d)}${s && s.teks ? ', ' + s.teks : ''}" aria-pressed="${!!pil}"><b>${d.getDate()}</b>${s && s.teks ? `<small>${pil ? '<i></i>' : ''}${s.teks}</small>` : ''}</button>`;
      }).join('')}</div>`;
    };
    wadah.addEventListener('click', (e) => {
      const g = e.target.closest('[data-g]');
      if (g) { bulan = new Date(bulan.getFullYear(), bulan.getMonth() + +g.dataset.g, 1); gambar(); munculkan($$('.ktgl__h', wadah)); const n = $(`[data-g="${g.dataset.g}"]`, wadah); n && n.focus(); return; }
      const b = e.target.closest('[data-d]');
      if (!b || b.disabled) return;
      const d = dari(b.dataset.d);
      if (!rentang) mulai = d;
      else if (!mulai || akhir || d <= mulai) { mulai = d; akhir = null; }
      else {
        let putus = false;
        for (let x = mulai; x < d; x = tambahHari(x, 1)) { const s = status(x); if (s && s.mati) putus = true; }
        if (putus) { toast('Ada malam yang penuh di antara tanggal itu.'); mulai = d; } else akhir = d;
      }
      gambar(); $(`[data-d="${kunci(d)}"]`, wadah).focus({ preventScroll: true }); onPilih(mulai, akhir);
    });
    gambar();
    return { segar: gambar };
  };
  const stepper = (nama, ket, teks) => `<div class="medan"><div class="medan__atas"><span class="label-strong">${nama}</span><span class="small muted">${ket}</span></div><div class="stepper"><button type="button" data-ubah="-1" aria-label="Kurangi">${ik('kurang')}</button><output aria-live="polite">${teks}</output><button type="button" data-ubah="1" aria-label="Tambah">${ik('tambah')}</button></div></div>`;
  // tahan tombol +/- untuk menambah cepat
  const pasangStepper = (el, ubah) => $$('[data-ubah]', el).forEach((b) => {
    let t; const jalan = () => ubah(+b.dataset.ubah);
    b.addEventListener('click', jalan);
    b.addEventListener('pointerdown', () => { t = setTimeout(() => { t = setInterval(jalan, 90); }, 450); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((n) => b.addEventListener(n, () => { clearTimeout(t); clearInterval(t); }));
  });
  const ingat = () => { try { return JSON.parse(sessionStorage.getItem('sogan-rencana')) || {}; } catch { return {}; } };

  /* ---------- Rencana kunjungan ---------- */
  window.Sogan.bukaRencana = (asal) => {
    const s = { apa: '', tanggal: ingat().tanggal || '', orang: 0, inap: '' };
    const PILAR = [['pertanian', 'Pertanian & Perikanan'], ['kuliner', 'Cita Rasa Sogan'], ['budaya', 'Budaya & Kesenian'], ['kerajinan', 'Kerajinan Lokal'], ['dolanan', 'Dolanan Tradisional']];
    const papan = bukaLaci(`<i class="laci__pegangan" aria-hidden="true"></i><div class="laci__isi">${kepala('', 'Rencanakan kunjungan')}
      <div class="medan"><div class="medan__atas"><span class="label-strong">Mau ikut apa</span><span class="small muted">Boleh dilewati</span></div><div class="pilih" data-apa>${PILAR.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="false">${t.replace('&', '&amp;')}</button>`).join('')}</div></div>
      <div class="medan"><span class="label-strong">Kapan datang</span><button type="button" class="kotak-tgl" data-buka-tgl aria-expanded="false">${ik('kalender')}<span>Pilih tanggal</span>${ik('bawah')}</button><div class="ktgl" data-ktgl hidden></div></div>
      <div data-orang>${stepper('Berapa orang', 'Boleh dikira-kira', 'Belum diisi')}</div>
      <div class="medan"><span class="label-strong">Menginap</span><div class="pilih pilih--dua" data-inap><button type="button" data-v="ya" aria-pressed="false">Ya</button><button type="button" data-v="tidak" aria-pressed="false">Tidak</button></div></div></div>
      <div class="laci__kaki"><button type="button" class="btn-hijau" data-lihat>Lihat pilihan yang cocok ${ik('panah')}</button></div>`, { asal, judul: 'Rencanakan kunjungan', kelas: 'laci--rencana' });
    const pilihan = (sel, k) => $(sel, papan).addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b) return; s[k] = s[k] === b.dataset.v ? '' : b.dataset.v; $$('[data-v]', $(sel, papan)).forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === s[k])); });
    pilihan('[data-apa]', 'apa'); pilihan('[data-inap]', 'inap');
    const bt = $('[data-buka-tgl]', papan), kt = $('[data-ktgl]', papan);
    const isiTgl = () => { $('span', bt).textContent = s.tanggal ? pendek(dari(s.tanggal)) : 'Pilih tanggal'; bt.classList.toggle('is-set', !!s.tanggal); };
    const lipat = (b) => { kt.hidden = !b; bt.setAttribute('aria-expanded', b); if (b) { munculkan([kt]); setTimeout(() => kt.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 60); } };
    if (s.tanggal && dari(s.tanggal) <= hariIni()) s.tanggal = '';
    kalender(kt, { mulai: s.tanggal ? dari(s.tanggal) : null, onPilih: (d) => { s.tanggal = kunci(d); isiTgl(); setTimeout(() => lipat(false), 260); } });
    isiTgl();
    bt.addEventListener('click', () => lipat(kt.hidden));
    const oEl = $('[data-orang]', papan);
    pasangStepper(oEl, (n) => { s.orang = Math.max(0, Math.min(200, s.orang + n)); $('output', oEl).textContent = s.orang ? `${s.orang} orang` : 'Belum diisi'; });
    $('[data-lihat]', papan).addEventListener('click', () => keHasil(s));
  };

  /* ---------- Bar rencana di hero: satu panel yang berpindah mengikuti kolomnya ---------- */
  (() => {
    const form = $('[data-planner]');
    if (!form) return;
    const s = { apa: '', kapan: '', orang: 0, inap: '' };
    const kolom = $$('[data-pf]', form), tombol = (n) => kolom.find((k) => k.dataset.pf === n);
    const APA = [
      ['paket', 'Paket siap jalan', '8 paket, mulai Rp 65.000', 'tanam'], ['pertanian', 'Pertanian & Perikanan', 'Membajak, menanam, gogoh iwak', 'bajak'],
      ['kuliner', 'Cita Rasa Sogan', 'Gudeg, cenil, empon-empon', 'gudeg'], ['budaya', 'Budaya & Kesenian', 'Wiwitan, gamelan, jamasan', 'wiwitan'],
      ['kerajinan', 'Kerajinan Lokal', 'Anyaman janur, membatik', 'janur'], ['dolanan', 'Dolanan Tradisional', 'Egrang, dakon, outbound', 'egrang'],
    ];
    const INAP = [['ya', 'Ya, menginap', 'Di rumah warga, mulai Rp 175.000', 'joglo'], ['tidak', 'Tidak, pulang hari', 'Datang pagi, pulang sore', 'embung']];
    const ORANG = [[2, 'Berdua'], [5, 'Keluarga'], [20, 'Rombongan'], [40, 'Sekolah'], [100, 'Acara besar']];
    const LEBAR = { apa: 620, kapan: 380, orang: 400, inap: 460 };
    const nilai = { apa: () => (APA.find((x) => x[0] === s.apa) || [])[1], kapan: () => s.kapan && pendek(dari(s.kapan), false), orang: () => s.orang && `${s.orang} orang`, inap: () => (INAP.find((x) => x[0] === s.inap) || [])[1] };
    const pop = document.createElement('div');
    pop.className = 'planner__pop'; pop.hidden = true; pop.tabIndex = -1;
    pop.setAttribute('role', 'dialog'); pop.dataset.lenisPrevent = '';
    form.append(pop);
    let kini = '', atas = false;

    const tulis = () => {
      kolom.forEach((k) => { const v = nilai[k.dataset.pf](), o = $('[data-ph]', k); o.textContent = v || o.dataset.ph; k.classList.toggle('is-set', !!v); });
      form.classList.toggle('has-value', kolom.some((k) => k.classList.contains('is-set')));
      const h = $('[data-hapus]', pop); if (h) h.hidden = !s[kini];
    };
    const kartu = (daftar, k) => `<div class="ppilih ppilih--${k}">${daftar.map(([v, t, sub, f]) => `<button type="button" data-v="${v}" aria-pressed="${s[k] === v}"><img src="/assets/foto/${f}-k.webp" alt="" /><span><b>${aman(t)}</b><small>${sub}</small></span><i>${ik('cek')}</i></button>`).join('')}</div>`;
    const pilihKartu = (el, k, lanjut) => $$('[data-v]', el).forEach((b) => b.addEventListener('click', () => {
      s[k] = s[k] === b.dataset.v ? '' : b.dataset.v;
      $$('[data-v]', el).forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === s[k]));
      tulis(); if (s[k]) terus(lanjut);
    }));
    // sesudah memilih, lanjut ke kolom berikutnya yang masih kosong
    let jeda;
    const terus = (n) => { clearTimeout(jeda); const dari2 = kini; jeda = setTimeout(() => { if (kini !== dari2) return; n && !s[n] ? buka2(n) : tutup(true); }, 320); };

    const ISI = {
      apa: (el) => { el.innerHTML = kartu(APA, 'apa'); pilihKartu(el, 'apa', 'kapan'); },
      inap: (el) => { el.innerHTML = kartu(INAP, 'inap'); pilihKartu(el, 'inap'); },
      kapan: (el) => {
        const besok = tambahHari(hariIni(), 1), cepat = [['Besok', besok], ['Sabtu', berikut(6, besok)], ['Minggu', berikut(0, besok)]].filter(([, d], i, a) => a.findIndex((x) => +x[1] === +d) === i);
        el.innerHTML = `<div class="pcepat">${cepat.map(([t, d]) => `<button type="button" data-c="${kunci(d)}"><b>${t}</b> ${d.getDate()} ${BULAN[d.getMonth()].slice(0, 3)}</button>`).join('')}</div><div class="ktgl"></div>`;
        const isi = (d) => { s.kapan = kunci(d); tulis(); terus('orang'); };
        kalender($('.ktgl', el), { mulai: s.kapan ? dari(s.kapan) : null, onPilih: isi });
        $$('[data-c]', el).forEach((b) => b.addEventListener('click', () => { isi(dari(b.dataset.c)); $$('[data-c]', el).forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
      },
      orang: (el) => {
        el.innerHTML = `<div class="stepper stepper--besar"><button type="button" data-ubah="-1" aria-label="Kurangi">${ik('kurang')}</button><output aria-live="polite"></output><button type="button" data-ubah="1" aria-label="Tambah">${ik('tambah')}</button></div><div class="pilih pilih--orang">${ORANG.map(([n, t]) => `<button type="button" data-n="${n}">${t} <small>${n}</small></button>`).join('')}</div><p class="small muted">Boleh dikira-kira, jumlah pastinya menyusul.</p>`;
        const set = (n) => { s.orang = Math.max(0, Math.min(200, n)); $('output', el).innerHTML = s.orang ? `<b>${s.orang}</b> orang` : 'Belum diisi'; $$('[data-n]', el).forEach((b) => b.setAttribute('aria-pressed', +b.dataset.n === s.orang)); tulis(); };
        pasangStepper(el, (n) => set(s.orang + n));
        $$('[data-n]', el).forEach((b) => b.addEventListener('click', () => { set(+b.dataset.n); terus('inap'); }));
        set(s.orang);
      },
    };

    const letak = (n) => {
      const r = form.getBoundingClientRect(), k = tombol(n).getBoundingClientRect(), l = Math.min(LEBAR[n], r.width);
      return { width: l, left: Math.max(0, Math.min(r.width - l, k.left - r.left - 20)) - form.clientLeft };
    };
    const buka2 = (n, fokus = true) => {
      if (kini === n) return;
      const baru = !kini, tinggi0 = pop.offsetHeight;
      kini = n; clearTimeout(jeda);
      kolom.forEach((k) => { const on = k.dataset.pf === n; k.classList.toggle('is-buka', on); k.setAttribute('aria-expanded', on); });
      const judul = $('strong', tombol(n)).textContent;
      pop.setAttribute('aria-label', judul);
      pop.innerHTML = `<div class="planner__isi"><div class="planner__kepala"><p class="label-strong">${judul}</p><button type="button" class="tautan" data-hapus hidden>Hapus pilihan</button></div><div data-badan></div></div>`;
      const badan = $('[data-badan]', pop), p = letak(n);
      pop.hidden = false; form.classList.add('is-buka');
      if (baru) { const r = form.getBoundingClientRect(); atas = innerHeight - r.bottom < 470 && r.top > innerHeight - r.bottom; pop.classList.toggle('is-atas', atas); }
      ISI[n](badan); tulis();
      $('[data-hapus]', pop).addEventListener('click', () => { s[n] = n === 'orang' ? 0 : ''; ISI[n](badan); tulis(); pop.focus({ preventScroll: true }); });
      if (gerak) {
        gsap.killTweensOf(pop);
        gsap.set(pop, { height: 'auto', width: p.width });
        if (baru) { gsap.set(pop, { left: p.left }); gsap.fromTo(pop, { opacity: 0, y: atas ? 18 : -18, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'expo.out' }); }
        else { const t = pop.offsetHeight; gsap.set(pop, { opacity: 1, y: 0, scale: 1 }); gsap.fromTo(pop, { height: tinggi0 }, { height: t, left: p.left, duration: 0.55, ease: 'expo.out', onComplete: () => { pop.style.height = 'auto'; } }); }
        gsap.from($$('.ppilih > *, .pcepat > *, .ktgl > *, .stepper, .pilih > *, p.small', badan), { y: 14, opacity: 0, duration: 0.5, stagger: 0.03, delay: 0.05, ease: 'expo.out', clearProps: 'transform,opacity' });
      } else Object.assign(pop.style, { left: p.left + 'px', width: p.width + 'px' });
      if (fokus) ($('[aria-pressed="true"]', badan) || (n === 'kapan' ? pop : $('button', badan))).focus({ preventScroll: true });
    };
    const tutup = (fokus) => {
      if (!kini) return;
      const k = tombol(kini); kini = ''; clearTimeout(jeda);
      kolom.forEach((x) => { x.classList.remove('is-buka'); x.setAttribute('aria-expanded', 'false'); });
      if (fokus) k.focus({ preventScroll: true });
      const beres = () => { if (kini) return; pop.hidden = true; form.classList.remove('is-buka'); };
      if (gerak) gsap.to(pop, { opacity: 0, y: atas ? 10 : -10, scale: 0.98, duration: 0.22, ease: 'power2.in', onComplete: beres }); else beres();
    };
    kolom.forEach((k) => k.addEventListener('click', () => (kini === k.dataset.pf ? tutup() : buka2(k.dataset.pf))));
    document.addEventListener('pointerdown', (e) => { if (kini && !form.contains(e.target)) tutup(); });
    form.addEventListener('focusout', (e) => { if (kini && e.relatedTarget && !form.contains(e.relatedTarget)) tutup(); });
    form.addEventListener('keydown', (e) => {
      if (!kini) return;
      if (e.key === 'Escape') { e.stopPropagation(); tutup(true); return; }
      const arah = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      const grup = arah && e.target.closest('.ppilih, .pcepat, .pilih, .ktgl__grid');
      if (!grup) return;
      const b = $$('button:not([disabled])', grup), langkah = (grup.matches('.ktgl__grid') && /Up|Down/.test(e.key)) ? 7 : grup.matches('.ppilih--apa') && /Up|Down/.test(e.key) ? 2 : 1;
      const t = b[b.indexOf(e.target) + arah * langkah];
      e.preventDefault(); t && t.focus({ preventScroll: true });
    });
    new IntersectionObserver(([e]) => { if (!e.isIntersecting) tutup(); }).observe(form);
    window.addEventListener('resize', () => { if (kini) { const p = letak(kini); Object.assign(pop.style, { left: p.left + 'px', width: p.width + 'px' }); } });
    form.addEventListener('submit', (e) => { e.preventDefault(); keHasil({ apa: s.apa, tanggal: s.kapan, orang: s.orang || '', inap: s.inap }); });
    window.Sogan.bukaPlanner = (n) => buka2(n);
  })();

  /* ---------- Pesan & cek ketersediaan ---------- */
  // Belum ada sistem stok: sisa tempat di bawah ini contoh, kepastiannya lewat WhatsApp.
  const acak = (t) => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return ((h >>> 0) % 1000) / 1000; };
  const P = data('pesan');
  const bukaPesan = (asal) => {
    const inap = P.jenis === 'homestay', sesi = P.jenis === 'sesi', paket = P.jenis === 'paket';
    const r = ingat();
    const batas = (n) => Math.max(P.min, Math.min(P.maks, n));
    const s = { orang: batas(+r.orang || (inap ? 2 : sesi ? 50 : P.min > 1 ? P.min : 2)), tgl: null, keluar: null, tambah: [], sesi: 0, nama: '', hp: '' };
    const status = (d) => {
      if (P.musim && !P.musim.includes(d.getMonth() + 1)) return { mati: true, teks: '' };
      const a = acak((P.asli || P.nama) + kunci(d));
      if (a < 0.08) return { mati: true, penuh: true, teks: 'Penuh' };
      if (inap) return null;
      if (sesi) return a < 0.26 ? { sedikit: true, teks: '1 sesi' } : null;
      if (paket) return a < 0.24 ? { sedikit: true, teks: 'sisa 1' } : null;
      const sisa = a < 0.24 ? Math.max(2, Math.round(P.maks * a * 2.4)) : P.maks;
      return sisa < P.maks ? { sedikit: true, teks: `sisa ${sisa}`, mati: sisa < s.orang } : null;
    };
    if (r.tanggal) { const d = dari(r.tanggal), st = d > hariIni() ? status(d) : { mati: 1 }; if (!(st && st.mati)) s.tgl = d; }
    // buka kalender di bulan pertama yang musimnya cocok
    let bulanAwal = tambahHari(hariIni(), 1);
    if (P.musim) while (!P.musim.includes(bulanAwal.getMonth() + 1)) bulanAwal = new Date(bulanAwal.getFullYear(), bulanAwal.getMonth() + 1, 1);
    const malam = () => (s.tgl && s.keluar ? Math.round((s.keluar - s.tgl) / 864e5) : 0);
    const kamar = () => Math.min(P.kamar, Math.ceil(s.orang / Math.ceil(P.maks / P.kamar)));
    const total = () => (inap ? kamar() * malam() * P.harga : sesi ? P.harga : s.orang * (P.harga + s.tambah.reduce((t, x) => t + x.harga, 0)));
    const siap = () => (inap ? !!(s.tgl && s.keluar) : !!s.tgl);
    const jam = () => (sesi ? P.sesi[s.sesi] : P.jam);
    const tanggal = () => (inap ? `${pendek(s.tgl, false)} – ${pendek(s.keluar)}` : pendek(s.tgl) + (jam() ? ` · ${jam()}` : ''));
    const rincian = () => (inap ? `${kamar()} kamar × ${malam()} malam × ${rp(P.harga)}` : sesi ? `Sewa 1 sesi (${P.sesi[s.sesi].split(' ')[0].toLowerCase()})` : `${s.orang} × ${rp(P.harga + s.tambah.reduce((t, x) => t + x.harga, 0))}`);
    const satuan = sesi ? 'tamu' : inap ? 'tamu' : 'orang';
    const papan = bukaLaci('<div class="laci__form"></div>', { asal, judul: 'Cek ketersediaan', kelas: 'laci--pesan' });
    const form = $('.laci__form', papan);
    const ganti = (html, arah) => { form.innerHTML = html; $('.laci__isi', form) && ($('.laci__isi', form).scrollTop = 0); if (gerak && arah) gsap.from($$('.laci__isi > *, .laci__kaki, .laci__beres > *', form), { x: arah * 40, opacity: 0, duration: 0.6, stagger: 0.04, ease: 'expo.out', clearProps: 'transform,opacity' }); };

    const langkah1 = (arah) => {
      ganti(`<div class="laci__isi">${kepala('LANGKAH 1 DARI 2', inap ? 'Cek kamar kosong' : 'Cek ketersediaan')}
        <div class="medan"><span class="label-strong">${P.label}</span><p class="kotak-baca">${aman(P.item)}</p></div>
        ${sesi ? `<div class="medan"><span class="label-strong">Sesi</span><div class="pilih pilih--dua" data-sesi>${P.sesi.map((t, i) => `<button type="button" data-i="${i}" aria-pressed="${i === s.sesi}">${t}</button>`).join('')}</div></div>` : ''}
        <div data-orang>${stepper(sesi ? 'Perkiraan tamu' : inap ? 'Jumlah tamu' : 'Jumlah orang', P.min > 1 ? `${P.min}–${P.maks} orang` : P.rentang || paket || sesi || inap ? `Maks. ${P.maks} orang` : '', `${s.orang} ${satuan}`)}</div>
        <div class="ktgl" data-ktgl></div>
        ${inap ? '<div class="inap" data-inap-ket></div>' : ''}
        ${P.tambah ? `<div class="medan"><div class="medan__atas"><span class="label-strong">Tambah kegiatan</span><span class="small muted">Boleh dilewati</span></div>${P.tambah.map((t, i) => `<label class="tambah"><input type="checkbox" data-t="${i}"${s.tambah.includes(t) ? ' checked' : ''}/><span class="tambah__c">${ik('cek')}</span><span>${t.nama}</span><b>${t.harga ? `+ ${rp(t.harga)} per orang` : 'Gratis'}</b></label>`).join('')}</div>` : ''}
        ${inap ? `<div class="kabar-dp"><span class="kabar-dp__ik">${ik('makan')}</span><div><p class="label-strong">Sarapan sudah termasuk</p><p class="small muted">Check-in 14.00, check-out 11.00. Batal gratis sampai H-3, DP kembali penuh.</p></div></div>` : P.musimTeks ? `<div class="kabar-dp"><span class="kabar-dp__ik">${ik('daun')}</span><div><p class="label-strong">${P.musimTeks[0]}</p><p class="small muted">${P.musimTeks[1]}</p></div></div>` : ''}
        <p class="contoh small muted">Tanda “sisa” dan “Penuh” di kalender ini masih contoh. Kepastian tempat dikabari pengelola lewat WhatsApp.</p></div>
        <div class="laci__kaki" data-kaki></div>`, arah);
      const kaki = $('[data-kaki]', form);
      const segarKaki = () => {
        const ok = siap();
        kaki.innerHTML = `${ok ? `<p class="hitung"><span class="muted">${rincian()}</span><b>${rp(total())}</b></p><p class="hitung"><span class="muted">DP 50% saat pesan</span><b class="h-20">${rp(total() / 2)}</b></p>` : ''}<button type="button" class="btn-hijau" data-lanjut${ok ? '' : ' disabled'}>${ok ? `Lanjut ${ik('panah')}` : inap && s.tgl ? 'Pilih tanggal check-out' : 'Pilih tanggal dulu'}</button>`;
        const ket = $('[data-inap-ket]', form);
        if (ket) ket.innerHTML = `<span><small>Masuk</small><b>${s.tgl ? pendek(s.tgl, false) : '—'}</b></span><span><small>Inap</small><b>${malam() ? malam() + ' malam' : '—'}</b></span><span><small>Keluar</small><b>${s.keluar ? pendek(s.keluar, false) : '—'}</b></span>`;
      };
      const ktWadah = $('[data-ktgl]', form);
      const kt = kalender(ktWadah, { mulai: s.tgl, akhir: s.keluar, rentang: inap, status, ket: inap ? 'pilih check-in lalu check-out' : sesi ? 'tanpa tanda = 2 sesi kosong' : paket ? 'angka kecil = sisa slot rombongan' : 'angka kecil = sisa tempat', onPilih: (a, b) => { s.tgl = a; s.keluar = b; segarKaki(); } });
      if (!s.tgl && P.musim && bulanAwal.getMonth() !== tambahHari(hariIni(), 1).getMonth()) { let n = (bulanAwal.getFullYear() - new Date().getFullYear()) * 12 + bulanAwal.getMonth() - tambahHari(hariIni(), 1).getMonth(); while (n-- > 0) $('[data-g="1"]', ktWadah).click(); }
      pasangStepper($('[data-orang]', form), (n) => {
        s.orang = batas(s.orang + n * (P.maks >= 100 && s.orang + n * 5 <= P.maks && s.orang + n * 5 >= P.min ? 5 : 1)); $('[data-orang] output', form).textContent = `${s.orang} ${satuan}`;
        if (P.jenis === 'kegiatan') { const st = s.tgl && status(s.tgl); if (st && st.mati) { s.tgl = null; toast('Tempat di tanggal itu tidak cukup, pilih tanggal lain.'); langkah1(); return; } kt.segar(); }
        segarKaki();
      });
      $$('[data-t]', form).forEach((c) => c.addEventListener('change', () => { s.tambah = P.tambah.filter((_, i) => $(`[data-t="${i}"]`, form).checked); segarKaki(); }));
      $('[data-sesi]', form) && $('[data-sesi]', form).addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b) return; s.sesi = +b.dataset.i; $$('[data-i]', form).forEach((x) => x.setAttribute('aria-pressed', x === b)); segarKaki(); });
      kaki.addEventListener('click', (e) => { if (e.target.closest('[data-lanjut]:not([disabled])')) langkah2(1); });
      segarKaki();
    };
    const barisRingkas = () => [[P.label, P.nama], ['Tanggal', tanggal()], [inap || sesi ? 'Tamu' : 'Jumlah', `${s.orang} orang${inap ? `, ${kamar()} kamar` : ''}`], ...(s.tambah.length ? [['Tambahan', s.tambah.map((t) => t.nama).join(', ')]] : [])];
    const ringkas = (harga) => `<dl class="ringkasan">${[...barisRingkas(), ...(harga ? [['Total', rp(total())], ['DP 50% saat pesan', rp(total() / 2)]] : [])].map(([a, b]) => `<div><dt>${a}</dt><dd>${aman(b)}</dd></div>`).join('')}</dl>`;
    const langkah2 = (arah) => {
      ganti(`<form class="laci__form" novalidate><div class="laci__isi">${kepala('LANGKAH 2 DARI 2', 'Data pemesan')}
        <label class="isian"><span class="label-strong">Nama</span><input name="nama" autocomplete="name" placeholder="Nama lengkap" value="${aman(s.nama)}"/><small class="galat" hidden>Isi nama dulu, ya.</small></label>
        <label class="isian"><span class="label-strong">Nomor WhatsApp</span><input name="hp" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xx xxxx xxxx" value="${aman(s.hp)}"/><small class="galat" hidden>Nomornya kurang lengkap. Contoh: 0813 9024 6618.</small></label>
        ${ringkas(true)}
        <div class="kabar-dp"><span class="kabar-dp__ik">${ik('perisai')}</span><div><p class="label-strong">DP aman, bisa kembali</p><p class="small muted">Batal paling lambat H-3, DP kembali penuh. Ganti tanggal gratis satu kali. Transfer hanya ke rekening atas nama Pokdarwis.</p><a class="tautan" href="/syarat-ketentuan" target="_blank" rel="noopener">Baca syarat &amp; ketentuan</a></div></div>
        <div class="bayar"><span class="small muted">Bayar pakai</span><span class="cip">${ik('qr')}QRIS</span><span class="cip">${ik('bank')}Transfer bank</span><span class="cip">${ik('uang')}Tunai di lokasi</span></div></div>
        <div class="laci__kaki"><button class="btn-hijau">Kirim via WhatsApp ${ik('panah')}</button><p class="hitung"><button type="button" class="tautan" data-kembali>← Kembali</button><span class="small muted">Tanpa login. Kami balas dalam beberapa jam.</span></p><p class="small muted">Dengan mengirim, kamu setuju dengan <a class="tautan" href="/kebijakan-privasi" target="_blank" rel="noopener">Kebijakan privasi</a>.</p></div></form>`, arah);
      const f = $('form', form);
      const cek = (inp, ok) => { inp.setAttribute('aria-invalid', !ok); $('.galat', inp.parentElement).hidden = ok; return ok; };
      const simpan = () => { s.nama = f.nama.value.trim(); s.hp = f.hp.value.trim(); };
      f.addEventListener('input', (e) => { simpan(); if (e.target.getAttribute('aria-invalid') === 'true') cek(e.target, e.target.name === 'hp' ? hpSah(s.hp) : !!s.nama); });
      $('[data-kembali]', f).addEventListener('click', () => { simpan(); langkah1(-1); });
      f.addEventListener('submit', (e) => {
        e.preventDefault(); simpan();
        const a = cek(f.nama, !!s.nama), b = cek(f.hp, hpSah(s.hp));
        if (!a || !b) { (a ? f.hp : f.nama).focus(); return; }
        const url = waUrl(['Halo Pokdarwis Sogan, saya mau pesan:', ...barisRingkas().map(([k, v]) => `• ${k}: ${v}`), `• Perkiraan total: ${rp(total())} (DP 50% ${rp(total() / 2)})`, '', `Nama: ${s.nama}`, `WhatsApp: ${s.hp}`, '', 'Apakah tempatnya masih ada?'].join('\n'));
        buka(url); beres(url);
      });
    };
    const beres = (url) => {
      ganti(`<div class="laci__beres"><img src="/assets/ilustrasi-terkirim.svg" width="320" height="224" alt="" /><h2 class="h-36">Tinggal tekan kirim</h2><p class="body muted">Pesananmu sudah tertulis di WhatsApp. Tekan kirim di sana supaya sampai ke pengelola. DP ${rp(total() / 2)} dibayar setelah tempatnya kami konfirmasi.</p>${ringkas()}<a class="btn-hijau" href="${aman(url)}" target="_blank" rel="noopener">Buka WhatsApp ${ik('panah')}</a><button type="button" class="btn-garis" data-tutup>Kembali ke ${P.kembali}</button></div>`, 1);
    };
    langkah1();
  };
  if (P) $$('[data-pesan]').forEach((b) => b.addEventListener('click', () => bukaPesan(b)));

  /* ---------- Bar harga bawah (ponsel) ---------- */
  const bbar = $('[data-bbar]'), pnl = $('[data-panel]');
  if (bbar && pnl) {
    let panelTampak = false, lewatHero = false;
    const set = () => bbar.classList.toggle('is-on', lewatHero && !panelTampak);
    new IntersectionObserver(([e]) => { panelTampak = e.isIntersecting; set(); }, { threshold: 0.12 }).observe(pnl);
    new IntersectionObserver(([e]) => { lewatHero = !e.isIntersecting; set(); }, { threshold: 0.15 }).observe($('.phero'));
  }

  /* ---------- Kemitraan ---------- */
  const mitra = (asal) => {
    const papan = bukaLaci($('#t-mitra').content.cloneNode(true), { asal, judul: 'Ajukan kemitraan', kelas: 'laci--pesan' });
    const f = $('form', papan);
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      const salah = [['perusahaan', !d.perusahaan.trim()], ['pic', !d.pic.trim()], ['hp', !hpSah(d.hp)]].filter((x) => x[1]).map((x) => f[x[0]]);
      ['perusahaan', 'pic', 'hp'].forEach((n) => f[n].setAttribute('aria-invalid', salah.includes(f[n])));
      if (salah.length) { salah[0].focus(); toast(salah[0].name === 'hp' ? 'Nomor WhatsApp belum lengkap.' : 'Lengkapi dulu kolom yang bertanda.'); return; }
      const url = waUrl(`Halo Pokdarwis Sogan, kami ingin mengajukan kemitraan.\n• Instansi: ${d.perusahaan}\n• PIC: ${d.pic}\n• WhatsApp: ${d.hp}${d.bidang ? `\n• Bidang: ${d.bidang}` : ''}${d.rencana ? `\n• Rencana: ${d.rencana}` : ''}`);
      buka(url);
      papan.innerHTML = `<div class="laci__beres"><img src="/assets/ilustrasi-mitra.svg" width="320" height="224" alt="" /><h2 class="h-36">Tinggal tekan kirim</h2><p class="body muted">Pengajuanmu sudah tertulis di WhatsApp. Setelah terkirim, Tim Pokdarwis membalas dalam 2 hari kerja.</p><dl class="ringkasan"><div><dt>Perusahaan</dt><dd>${aman(d.perusahaan)}</dd></div>${d.bidang ? `<div><dt>Bidang</dt><dd>${aman(d.bidang)}</dd></div>` : ''}<div><dt>PIC</dt><dd>${aman(d.pic)}</dd></div></dl><a class="btn-hijau" href="${aman(url)}" target="_blank" rel="noopener">Buka WhatsApp ${ik('panah')}</a><button type="button" class="btn-garis" data-tutup>Kembali ke Tentang Sogan</button></div>`;
      if (gerak) gsap.from($$('.laci__beres > *', papan), { x: 40, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'expo.out' });
    });
  };
  $$('[data-mitra]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); mitra(a); }));
  if (param.get('kemitraan') && $('#t-mitra')) setTimeout(() => mitra($('[data-mitra]')), 500);

  /* ---------- Lightbox ---------- */
  (() => {
    const F = data('foto');
    if (!F) return;
    let i = 0, el = null, asal = null;
    const alamat = () => `${location.origin}${location.pathname}?foto=${i + 1}`;
    const isi = (arah = 0) => {
      const f = F[i];
      $('.lightbox__no', el).textContent = `${i + 1} / ${F.length}`;
      const media = $('.lightbox__media', el);
      const img = new Image(); img.src = `/assets/foto/${f.foto}.webp`; img.alt = f.judul;
      const lama = $$('img', media);
      media.append(img);
      if (gerak && arah) {
        gsap.fromTo(img, { clipPath: arah > 0 ? 'inset(0 0 0 100% round 20px)' : 'inset(0 100% 0 0 round 20px)' }, { clipPath: 'inset(0 0% 0 0% round 20px)', duration: 0.7, ease: 'expo.inOut', onComplete: () => lama.forEach((x) => x.remove()) });
      } else lama.forEach((x) => x.remove());
      $('.lightbox__video', el).hidden = !f.video;
      if (f.video) $('.lightbox__video span', el).textContent = `Video ${f.video} · segera diunggah`;
      $('.lightbox__judul', el).textContent = f.judul; $('.lightbox__sub', el).textContent = f.sub;
      const a = $('.lightbox__link', el); a.hidden = !f.link; if (f.link) { a.href = f.link[1]; $('span', a).textContent = f.link[0]; }
      $$('.lightbox__kecil button', el).forEach((b, n) => { b.classList.toggle('is-active', n === i); b.setAttribute('aria-current', n === i); if (n === i) b.parentElement.scrollTo({ left: b.offsetLeft - b.parentElement.clientWidth / 2 + 36, behavior: 'smooth' }); });
    };
    const geser = (n) => { i = (i + n + F.length) % F.length; isi(n); };
    const tutup = () => {
      if (!el) return;
      const x = el; el = null;
      document.body.classList.remove('is-locked', 'laci-buka'); lenis && lenis.start();
      if (gerak) gsap.to(x, { opacity: 0, duration: 0.35, onComplete: () => x.remove() }); else x.remove();
      asal && asal.focus({ preventScroll: true });
    };
    const bagikan = () => {
      const u = alamat(), t = F[i].judul;
      const m = document.createElement('div'); m.className = 'bagi';
      m.innerHTML = `<div class="bagi__tirai" data-x></div><div class="bagi__kotak" role="dialog" aria-modal="true" aria-label="Bagikan"><div class="laci__kepala"><h2 class="h-36">Bagikan</h2><button type="button" class="ctrl ctrl--tutup" data-x aria-label="Tutup">${ik('tutup')}</button></div><div class="bagi__pra"><img src="/assets/foto/${F[i].foto}-k.webp" alt="" /><div><p class="h-20">${aman(t)}</p><p class="small muted">Desa Wisata Sogan</p></div></div><div class="bagi__opsi"><a href="https://wa.me/?text=${encodeURIComponent(t + ' ' + u)}" target="_blank" rel="noopener"><img src="/assets/glyph-wa.svg" width="36" height="36" alt="" />WhatsApp</a><a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u)}" target="_blank" rel="noopener">${ik('bagi')}Facebook</a><button type="button" data-s>${ik('tautan')}Salin tautan</button></div><div class="bagi__tautan"><span class="mono">${aman(u.replace(/^https?:\/\//, ''))}</span><button type="button" class="btn-garis" data-s>Salin</button></div></div>`;
      m.addEventListener('click', (e) => { if (e.target.closest('[data-x]')) { m.remove(); $('[data-l="bagi"]', el).focus(); } if (e.target.closest('[data-s]')) salin(u, 'Tautan disalin.'); });
      el.append(m); $('.ctrl', m).focus();
      if (gerak) gsap.from($('.bagi__kotak', m), { y: 40, opacity: 0, duration: 0.6, ease: 'expo.out' });
    };
    const bukaFoto = (n, dariEl) => {
      i = n; asal = dariEl;
      el = document.createElement('div');
      el.className = 'lightbox'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Galeri foto');
      el.innerHTML = `<div class="lightbox__atas"><span class="mono lightbox__no" aria-live="polite"></span><div><button type="button" data-l="bagi" aria-label="Bagikan">${ik('bagi')}</button><button type="button" data-l="tutup" aria-label="Tutup">${ik('tutup')}</button></div></div>
        <div class="lightbox__panggung"><button type="button" class="lightbox__n" data-l="-1" aria-label="Foto sebelumnya">${ik('kiri')}</button><div class="lightbox__media"><p class="lightbox__video">${ik('putar')}<span></span></p></div><button type="button" class="lightbox__n" data-l="1" aria-label="Foto berikutnya">${ik('kanan')}</button></div>
        <div class="lightbox__ket"><div><p class="h-28 lightbox__judul"></p><p class="small lightbox__sub"></p></div><a class="lightbox__link"><span></span>${ik('panah')}</a></div>
        <div class="lightbox__kecil">${F.map((f, n) => `<button type="button" data-n="${n}" aria-label="${aman(f.judul)}, ${n + 1}"><img src="/assets/foto/${f.foto}-k.webp" alt="" />${f.video ? ik('putar') : ''}</button>`).join('')}</div>`;
      document.body.append(el); document.body.classList.add('is-locked', 'laci-buka'); lenis && lenis.stop();
      el.addEventListener('click', (e) => {
        const l = e.target.closest('[data-l]'), k = e.target.closest('[data-n]');
        if (k) { const n2 = +k.dataset.n, a = Math.sign(n2 - i); if (a) { i = n2; isi(a); } }
        if (!l) return;
        if (l.dataset.l === 'tutup') tutup(); else if (l.dataset.l === 'bagi') bagikan(); else geser(+l.dataset.l);
      });
      let sx = null;
      const media = $('.lightbox__media', el);
      media.addEventListener('pointerdown', (e) => { sx = e.clientX; });
      media.addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 50) geser(e.clientX < sx ? 1 : -1); sx = null; });
      isi();
      if (gerak) { gsap.from(el, { opacity: 0, duration: 0.35 }); gsap.from(media, { scale: 0.94, y: 30, duration: 0.8, ease: 'expo.out', clearProps: 'transform' }); }
      $('[data-l="tutup"]', el).focus({ preventScroll: true });
    };
    document.addEventListener('keydown', (e) => {
      if (!el) return;
      const m = $('.bagi', el);
      if (e.key === 'Escape') { if (m) { m.remove(); $('[data-l="bagi"]', el).focus(); } else tutup(); }
      else if (!m && e.key === 'ArrowRight') geser(1);
      else if (!m && e.key === 'ArrowLeft') geser(-1);
      else if (e.key === 'Tab') { const f = fokusBisa(m || el); const a = f[0], b = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); } else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); } }
    });
    $$('[data-buka-foto]').forEach((b) => b.addEventListener('click', () => bukaFoto(+b.dataset.bukaFoto, b)));
    const n = parseInt(param.get('foto'), 10);
    if (n >= 1 && n <= F.length) bukaFoto(n - 1, null);
  })();

  /* ---------- Hubungi ---------- */
  (() => {
    const f = $('[data-tanya]');
    if (f) {
      const btn = $('button', f), ket = $('[data-tanya-ket]', f);
      f.tanggal.min = kunci(hariIni());
      const cek = () => { const ok = f.nama.value.trim() && hpSah(f.hp.value); btn.disabled = !ok; ket.textContent = ok ? 'WhatsApp terbuka dengan pesan yang sudah terisi, tinggal tekan kirim.' : f.hp.value.replace(/\D/g, '').length >= 6 && !hpSah(f.hp.value) ? 'Nomornya kurang lengkap. Contoh: 0813 9024 6618.' : 'Isi nama dan nomor WhatsApp dulu supaya pengelola bisa membalas.'; };
      f.addEventListener('input', cek); cek();
      f.addEventListener('submit', (e) => {
        e.preventDefault(); if (btn.disabled) return;
        const d = Object.fromEntries(new FormData(f));
        buka(waUrl(['Halo Pokdarwis Sogan, saya mau tanya / reservasi.', `• Nama: ${d.nama}`, `• WhatsApp: ${d.hp}`, d.tanggal && `• Tanggal: ${pendek(dari(d.tanggal))}`, d.orang && `• Jumlah: ${d.orang} orang`, d.minat && `• Mau ikut: ${d.minat}`].filter(Boolean).join('\n')));
        toast('Tinggal tekan kirim di WhatsApp.');
      });
    }
    const peta = $('[data-peta]');
    if (peta) {
      let z = 1; const img = $('.peta__isi', peta);
      $$('[data-zum]', peta).forEach((b) => b.addEventListener('click', () => { z = Math.max(1, Math.min(2.2, z + 0.4 * +b.dataset.zum)); img.style.transform = `scale(${z})`; }));
    }
    const jam = $('[data-pesawat]');
    if (jam) {
      const out = $('[data-jadwal]'), dua = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`;
      const hitung = (anim) => {
        const [h, m] = (jam.value || '14:20').split(':').map(Number);
        const terbang = h * 60 + m, berangkat = terbang - 150, tiba = terbang - 120, buka1 = 6 * 60;
        const datang = Math.max(buka1, Math.min(berangkat - 60, 8 * 60 + 30));
        const lama = berangkat - datang;
        let brs;
        if (berangkat < buka1 + 60) brs = null;
        else if (lama >= 150 && datang >= 8 * 60) brs = [[datang, 'Tiba di Sogan, titip koper di posko'], [datang + 15, 'Ngopi di gazebo tepi embung'], [datang + 60, berangkat >= 11 * 60 ? 'Jalan-jalan dipandu, lanjut memancing' : 'Jalan-jalan dipandu keliling embung']];
        else brs = [[datang, datang < 8 * 60 ? 'Tiba di embung, koper tetap di mobil (posko buka 08.00)' : 'Tiba di Sogan, titip koper di posko'], [datang + 15, 'Jalan pelan di tepi embung']];
        out.innerHTML = brs ? [...brs.map(([a, b]) => `<p><span class="mono">${dua(a)}</span>${b}</p>`), `<p class="is-pergi"><span class="mono">${dua(berangkat)}</span>Berangkat ke YIA, 10 menit${ik('awas')}</p>`, `<p><span class="mono">${dua(tiba)}</span>Tiba di YIA, 2 jam sebelum terbang</p>`].join('') : '<p>Penerbanganmu terlalu pagi untuk mampir. Embung baru buka pukul 06.00; coba menginap semalam di homestay warga.</p>';
        if (anim && gerak) gsap.from(out.children, { x: 24, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'expo.out' });
      };
      jam.addEventListener('input', () => hitung(true)); hitung(false);
    }
  })();

  /* ---------- Salin, bagikan, daftar isi ---------- */
  $$('[data-salin]').forEach((b) => b.addEventListener('click', () => (b.dataset.salin === 'tautan' ? salin(location.href.split('?')[0], 'Tautan disalin.') : salin(b.dataset.salin, 'Alamat disalin.'))));
  $$('[data-bagikan-wa]').forEach((a) => { a.href = `https://wa.me/?text=${encodeURIComponent(document.title + ' ' + location.href)}`; });
  const daftar = $('[data-daftar]');
  if (daftar) {
    const l = $$('a', daftar), p = $$('[data-pasal]');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) l.forEach((a) => { const on = a.hash === '#' + e.target.id; a.classList.toggle('is-active', on); if (on && daftar.scrollWidth > daftar.clientWidth) daftar.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' }); }); }), { rootMargin: '-20% 0px -65% 0px' });
    p.forEach((x) => io.observe(x)); l[0].classList.add('is-active');
  }
})();
