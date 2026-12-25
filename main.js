/* Sogan — Desa Wisata · interactions & motion */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const fmt = (n) => Math.round(n).toLocaleString('id-ID');

  // Nomor WhatsApp pengelola diatur di situs/data.mjs (NOMOR_WA).
  const waUrl = (teks) => `https://wa.me/${document.documentElement.dataset.nomorWa || ''}?text=${encodeURIComponent(teks)}`;
  const akar = document.documentElement;
  const layar = $('.loader');
  const loaderEl = akar.classList.contains('muat') ? layar : null; // layar "sogan." sedang menutup halaman ini

  if (reduced) document.documentElement.classList.add('reduced');
  if (loaderEl) {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }

  /* ---------- Toast ---------- */
  const toastEl = $('[data-toast]');
  let toastT;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200);
  };

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);
  if (!reduced && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    if (hasGsap) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    if (loaderEl) lenis.stop();
  }
  const scrollTo = (target, opts = {}) => {
    if (lenis) lenis.scrollTo(target, { offset: -20, duration: 1.4, ...opts });
    else (typeof target === 'number' ? window.scrollTo({ top: target, behavior: 'smooth' }) : target.scrollIntoView({ behavior: 'smooth' }));
  };

  // tautan jangkar: "#x" di halaman ini, atau "/halaman#x" kalau kita sudah di halamannya
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a || e.defaultPrevented) return;
    if (a.dataset.segera) { e.preventDefault(); toast(`Tautan ${a.dataset.segera} segera dipasang.`); return; }
    if (a.hasAttribute('data-to-planner') || a.hasAttribute('data-mitra') || a.getAttribute('href') === '#') return;
    const u = new URL(a.href);
    if (u.pathname !== location.pathname || u.origin !== location.origin || u.search !== location.search) return;
    const t = u.hash === '#top' ? 0 : $(u.hash);
    if (t === null) return;
    e.preventDefault();
    closeMenu();
    history.replaceState(null, '', u.hash);
    scrollTo(t);
  });

  /* ---------- Menu ---------- */
  const menu = $('#menu');
  const menuBtns = $$('[data-menu-open]');
  let menuOpener = null;
  const animOK = () => typeof window.gsap !== 'undefined' && !reduced;
  let menuTl = null;
  function openMenu(e) {
    if (menu.classList.contains('is-open')) return;
    menuOpener = e && e.currentTarget;
    menu.classList.add('is-open'); menu.removeAttribute('inert'); menu.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open', 'is-locked');
    menuBtns.forEach((b) => b.setAttribute('aria-expanded', 'true'));
    lenis && lenis.stop();
    menu.scrollTop = 0;
    if (animOK()) {
      menuTl && menuTl.kill();
      menuTl = gsap.timeline()
        // panel wipes down (clip-path, 0.6 s, expo.out)
        .fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'expo.out' })
        // items rise with stagger 0.05
        .fromTo($$('.menu__list li > a', menu), { yPercent: 100 }, { yPercent: 0, duration: 0.9, stagger: 0.05, ease: 'expo.out' }, 0.12)
        .fromTo([$('.menu__head', menu), $('.menu__side', menu), $('.menu__bottom', menu)], { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: 'expo.out' }, 0.18)
        .fromTo($$('.menu__list li', menu), { borderBottomColor: 'rgba(255,255,255,0)' }, { borderBottomColor: 'rgba(255,255,255,.14)', duration: 0.8, stagger: 0.05 }, 0.2);
    } else {
      menu.style.clipPath = 'none';
    }
    setTimeout(() => $('[data-menu-close]').focus({ preventScroll: true }), 60);
  }
  function closeMenu() {
    if (!menu.classList.contains('is-open')) return;
    menuBtns.forEach((b) => b.setAttribute('aria-expanded', 'false'));
    menu.setAttribute('aria-hidden', 'true');
    const done = () => {
      menu.classList.remove('is-open'); menu.setAttribute('inert', '');
      document.body.classList.remove('menu-open', 'is-locked');
      lenis && lenis.start();
    };
    if (animOK()) {
      menuTl && menuTl.kill();
      menuTl = gsap.timeline({ onComplete: done })
        .to($$('.menu__list li > a', menu), { yPercent: -100, duration: 0.35, stagger: 0.02, ease: 'power3.in' }, 0)
        .to(menu, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.55, ease: 'expo.inOut' }, 0.15);
    } else done();
    menuOpener && menuOpener.focus({ preventScroll: true });
  }
  menuBtns.forEach((b) => b.addEventListener('click', openMenu));
  $('[data-menu-close]').addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => {
    if (!menu.classList.contains('is-open')) return;
    if (e.key === 'Escape') { closeMenu(); return; }
    if (e.key !== 'Tab') return;
    // focus trap
    const f = $$('a[href], button:not([disabled])', menu).filter((el) => el.offsetParent !== null);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // hover / focus swaps the preview photo + caption
  (() => {
    const prev = $('[data-menu-preview]');
    const cap = $('[data-menu-caption]');
    const links = $$('[data-menu-list] a');
    const cache = new Map([[ $('img', prev).getAttribute('src'), $('img', prev) ]]);
    let cur = $('img', prev).getAttribute('src');
    const show = (a) => {
      links.forEach((l) => l.classList.toggle('is-active', l === a));
      const src = a.dataset.preview;
      cap.textContent = a.dataset.caption;
      if (src === cur) return;
      let img = cache.get(src);
      if (!img) { img = new Image(); img.src = src; img.alt = ''; prev.insertBefore(img, cap); cache.set(src, img); }
      cache.forEach((el) => el.classList.toggle('is-on', el === img));
      cur = src;
    };
    links.forEach((a) => { a.addEventListener('mouseenter', () => show(a)); a.addEventListener('focus', () => show(a)); });
    show(links.find((l) => l.hasAttribute('aria-current')) || links[2]); // Kuliner, as in the design
    // warm the cache so swaps are instant
    menuBtns.forEach((b) => b.addEventListener('click', () => links.forEach((a) => { const i = new Image(); i.src = a.dataset.preview; }), { once: true }));
  })();

  /* ---------- Tema terang / gelap: diingat di perangkat, dipasang sebelum cat pertama oleh skrip di <head> ---------- */
  const temaKini = () => (akar.dataset.tema === 'gelap' ? 'gelap' : 'terang');
  const segarTema = () => $$('.theme__opt').forEach((o) => { const on = o.dataset.temaKe === temaKini(); o.classList.toggle('is-active', on); o.setAttribute('aria-pressed', on); });
  const pasangTema = (v) => { if (v === 'gelap') akar.dataset.tema = 'gelap'; else delete akar.dataset.tema; segarTema(); };
  const bacaTema = () => { try { return localStorage.getItem('sogan-tema'); } catch { return null; } };
  $$('.theme__opt').forEach((b) => b.addEventListener('click', () => {
    const v = b.dataset.temaKe;
    if (v === temaKini()) return;
    try { localStorage.setItem('sogan-tema', v); } catch { /* mode privat */ }
    if (reduced || !document.startViewTransition) { pasangTema(v); return; }
    const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const jari = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    akar.classList.add('ganti-tema');
    const t = document.startViewTransition(() => pasangTema(v));
    t.ready.then(() => akar.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${jari}px at ${x}px ${y}px)`] }, { duration: 750, easing: 'cubic-bezier(.65, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    t.finished.catch(() => {}).then(() => akar.classList.remove('ganti-tema'));
  }));
  segarTema();
  window.addEventListener('storage', (e) => { if (e.key === 'sogan-tema') pasangTema(e.newValue); });
  window.addEventListener('pageshow', (e) => { if (e.persisted) pasangTema(bacaTema()); });

  /* ---------- Bahasa: tautan ke halaman yang sama dalam bahasa lain, saringan yang sedang dipakai ikut ---------- */
  $$('.lang__opt').forEach((a) => a.addEventListener('click', (e) => {
    if (a.hasAttribute('aria-current')) { e.preventDefault(); return; }
    a.search = location.search;
  }));

  /* ---------- Floating nav: appears once the hero is out of view,
     hides while scrolling down fast, returns on scroll up ---------- */
  const nav = $('[data-nav]');
  const fnav = $('[data-fnav]');
  const heroHead = $('.hero__head') || $('.phero') || $('main');
  const ujung = () => heroHead.offsetTop + Math.min(heroHead.offsetHeight, 620);
  let lastY = 0, lastT = performance.now();
  const FAST = 4; // px per ms (~65px per frame) counts as a fast downward flick
  const onScroll = (y, lenisVel) => {
    const now = performance.now();
    // lenis reports px per frame; fall back to measured px per ms
    const v = lenisVel !== undefined ? lenisVel / 16.7 : (y - lastY) / Math.max(1, now - lastT);
    const past = y > ujung();
    if (!past) fnav.classList.remove('is-on');
    else if (v > FAST) fnav.classList.remove('is-on');
    else if (v < -0.05 || !fnav.classList.contains('was-shown')) { fnav.classList.add('is-on', 'was-shown'); }
    if (!past) fnav.classList.remove('was-shown');
    lastY = y; lastT = now;
  };
  if (lenis) lenis.on('scroll', ({ scroll, velocity }) => onScroll(scroll, velocity));
  else window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });

  // di ujung halaman navigasi mengapung menepi, supaya tidak menutupi tulisan Desa Sogan
  const tulisan = $('.wordmark');
  if (tulisan) new IntersectionObserver(([e]) => document.body.classList.toggle('di-ujung', e.isIntersecting), { threshold: 0.2 }).observe(tulisan);

  /* ---------- Rotating word ---------- */
  (() => {
    if (!$('[data-rotator]')) return;
    const rot = $('[data-rotator]');
    const words = $$('.rotator__word', rot);
    if (reduced || words.length < 2) return;
    let i = 0, paused = false;
    const head = $('.hero__title');
    head.addEventListener('mouseenter', () => (paused = true));
    head.addEventListener('mouseleave', () => (paused = false));
    setInterval(() => {
      if (paused || document.hidden) return;
      const cur = words[i];
      i = (i + 1) % words.length;
      const next = words[i];
      cur.classList.remove('is-on'); cur.classList.add('is-out');
      next.classList.remove('is-out');
      void next.offsetWidth;
      next.classList.add('is-on');
      setTimeout(() => cur.classList.remove('is-out'), 450);
    }, 2500);
  })();

  /* ---------- Rencana kunjungan ---------- */
  // Pilihan pengunjung diarahkan ke halaman yang cocok; tanggal dan jumlah orang ikut terbawa.
  const keHasil = ({ apa, tanggal, orang, inap }) => {
    const q = new URLSearchParams();
    let ke = '/wisata';
    if (['pertanian', 'budaya', 'kerajinan', 'dolanan'].includes(apa)) { ke = '/wisata/kegiatan'; q.set('untuk', apa); }
    else if (apa === 'kuliner') ke = '/kuliner';
    else if (!apa && inap === 'ya') ke = '/homestay';
    if (ke === '/wisata' && orang) q.set('orang', orang);
    try { sessionStorage.setItem('sogan-rencana', JSON.stringify({ tanggal, orang, inap })); } catch { /* mode privat */ }
    pindah(ke + (q.toString() ? '?' + q : ''));
  };
  $$('[data-to-planner]').forEach((b) => b.addEventListener('click', (e) => {
    e.preventDefault();
    closeMenu();
    const form = $('[data-planner]');
    if (!form || window.innerWidth <= 760) { window.Sogan.bukaRencana && window.Sogan.bukaRencana(b); return; }
    scrollTo(0, { offset: 0 });
    setTimeout(() => window.Sogan.bukaPlanner && window.Sogan.bukaPlanner('apa'), window.scrollY > 200 ? 1300 : 50);
  }));

  /* ---------- Opt-in: pendaftaran dikirim pengunjung sendiri lewat WhatsApp ---------- */
  $('[data-optin]') && $('[data-optin]').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('input', e.target);
    if (!/^[+\d][\d\s-]{8,}$/.test(inp.value.trim())) { toast('Nomor WhatsApp belum lengkap.'); inp.focus(); return; }
    window.open(waUrl(`Halo Pokdarwis Sogan, tolong daftarkan nomor ${inp.value.trim()} untuk kabar musim tanam, panen, dan agenda desa.`), '_blank', 'noopener');
    toast('Tinggal kirim pesannya di WhatsApp untuk mendaftar.');
  });

  /* ---------- Today card ---------- */
  (() => {
    if (!$('[data-today-date]')) return;
    const now = new Date();
    const wd = now.toLocaleDateString('id-ID', { weekday: 'long' }).toUpperCase();
    const dm = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }).toUpperCase().replace('.', '');
    $('[data-today-date]').textContent = `${wd}, ${dm}`;
    const mins = now.getHours() * 60 + now.getMinutes();
    const rows = $$('.today__row');
    const starts = rows.map((r) => { const [h, m] = $('.mono', r).textContent.split('.').map(Number); return h * 60 + m; });
    let idx = -1;
    starts.forEach((s, i) => { if (mins >= s && mins < 18 * 60) idx = i; });
    if (idx >= 0) rows[idx].classList.add('is-now');
  })();

  /* ---------- Jelajah track: drag, arrows, counter ---------- */
  (() => {
    if (!$('[data-track]')) return;
    const track = $('[data-track]');
    const cards = $$('.pilar', track);
    const cur = $('[data-pilar-cur]');
    const prev = $('[data-pilar-prev]');
    const next = $('[data-pilar-next]');
    const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth;
      const atEnd = track.scrollLeft >= max - 4;
      const i = atEnd ? cards.length : Math.round(track.scrollLeft / step()) + 1;
      cur.textContent = String(i).padStart(2, '0');
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = atEnd;
    };
    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

    // mouse drag with momentum
    let down = false, startX = 0, startL = 0, lastX = 0, lastT = 0, vel = 0, moved = false;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; startX = lastX = e.clientX; startL = track.scrollLeft; lastT = performance.now(); vel = 0;
      if (hasGsap) gsap.killTweensOf(track);
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) { moved = true; track.classList.add('is-dragging'); }
      if (!moved) return;
      track.scrollLeft = startL - dx;
      const t = performance.now();
      vel = (e.clientX - lastX) / Math.max(1, t - lastT);
      lastX = e.clientX; lastT = t;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      if (!moved) return;
      const target = track.scrollLeft - vel * 380;
      const done = () => { const s = step(); const snapTo = Math.round(track.scrollLeft / s) * s; track.scrollTo({ left: snapTo, behavior: 'smooth' }); track.classList.remove('is-dragging'); };
      if (hasGsap && !reduced) gsap.to(track, { scrollLeft: target, duration: 0.8, ease: 'power3.out', onComplete: done });
      else done();
    });
    track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  })();

  /* ---------- Paket carousel ---------- */
  (() => {
    if (!$('[data-paket]')) return;
    const P = JSON.parse($('#paket-home').textContent);
    const n = P.length;
    let active = 0, busy = false;
    const sides = $('[data-paket-sides]');
    const bgs = $('[data-paket-bgs]');
    const card = $('[data-active-card]');
    const photoWrap = $('[data-pk-photo]');
    const fields = { title: $('[data-pk="title"]'), desc: $('[data-pk="desc"]'), for: $('[data-pk="for"]'), price: $('[data-pk="price"]') };

    const sideEls = P.map((p, i) => {
      const el = document.createElement('div');
      el.className = 'side-card';
      el.innerHTML = `<img src="${p.photo}" alt="" loading="lazy" /><p class="h-28">${p.title}</p>`;
      el.addEventListener('click', () => go(i));
      sides.appendChild(el);
      const bg = document.createElement('img');
      bg.src = p.bg; bg.alt = ''; bg.loading = i ? 'lazy' : 'eager';
      bgs.appendChild(bg);
      return el;
    });
    const bgEls = $$('img', bgs);

    const layout = () => {
      const narrow = window.innerWidth < 1080;
      const dx = narrow ? 470 : 620;
      sideEls.forEach((el, i) => {
        let off = (i - active + n) % n;
        if (off > n / 2) off -= n;
        let t, o = 0.85, b = 3, z = 1;
        if (off === 0) { t = 'translate(0px, 10px) scale(.7) rotate(0deg)'; o = 0; z = 0; }
        else if (off === -1) t = `translate(${-dx}px, 33px) rotate(8deg)`;
        else if (off === 1) t = `translate(${dx}px, -17px) rotate(-8deg)`;
        else { t = `translate(${off * (dx + 520)}px, 20px) rotate(${-off * 10}deg)`; o = 0; }
        el.style.transform = t; el.style.opacity = o; el.style.filter = `blur(${b}px)`; el.style.zIndex = z;
        el.setAttribute('aria-hidden', off === 0 ? 'true' : 'false');
      });
      bgEls.forEach((b, i) => b.classList.toggle('is-on', i === active));
    };

    const fill = (p) => {
      fields.title.textContent = p.title;
      fields.desc.textContent = p.desc;
      fields.for.textContent = p.for;
      fields.price.textContent = `Paket ${p.k} dari H · ${p.price}`;
      $('[data-pk-link]').href = p.href;
    };

    function go(i, dir) {
      if (busy || i === active) return;
      dir = dir || ((i - active + n) % n <= n / 2 ? 1 : -1);
      active = (i + n) % n;
      const p = P[active];
      layout();
      // photo wipe
      const img = new Image(); img.src = p.photo; img.alt = '';
      img.style.clipPath = dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
      photoWrap.appendChild(img);
      if (!hasGsap || reduced) {
        img.style.clipPath = 'none'; fill(p);
        while (photoWrap.children.length > 1) photoWrap.firstElementChild.remove();
        return;
      }
      busy = true;
      const txt = [fields.title, fields.desc, fields.for, fields.price];
      gsap.timeline({ onComplete: () => { busy = false; } })
        .to(card, { rotate: dir * -1.2, duration: 0.25, ease: 'power2.out' }, 0)
        .to(txt, { y: -14, opacity: 0, duration: 0.25, stagger: 0.03, ease: 'power2.in' }, 0)
        .to(img, { clipPath: 'inset(0 0% 0 0%)', duration: 0.8, ease: 'expo.inOut' }, 0)
        .fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.1, ease: 'expo.out' }, 0)
        .add(() => fill(p), 0.3)
        .fromTo(txt, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'expo.out' }, 0.32)
        .to(card, { rotate: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' }, 0.25)
        .add(() => { while (photoWrap.children.length > 1) photoWrap.firstElementChild.remove(); img.style.clipPath = ''; });
    }
    // di ponsel paketnya berupa deretan kartu yang digeser
    const deret = $('[data-pk-track]');
    const geser = (arah) => {
      if (deret.offsetParent === null) return go((active + arah + n) % n, arah);
      const k = deret.children;
      deret.scrollBy({ left: arah * (k[1].offsetLeft - k[0].offsetLeft), behavior: 'smooth' });
    };
    const ujungDeret = () => {
      if (deret.offsetParent === null) { $$('[data-pk-prev], [data-pk-next]').forEach((b) => { b.disabled = false; }); return; }
      $('[data-pk-prev]').disabled = deret.scrollLeft < 8;
      $('[data-pk-next]').disabled = deret.scrollLeft > deret.scrollWidth - deret.clientWidth - 8;
      const i = Math.min(n - 1, Math.round(deret.scrollLeft / (deret.children[1].offsetLeft - deret.children[0].offsetLeft)));
      $('[data-pk-link]').href = P[i].href;
    };
    deret.addEventListener('scroll', ujungDeret, { passive: true });
    window.addEventListener('resize', ujungDeret);
    ujungDeret();
    $('[data-pk-next]').addEventListener('click', () => geser(1));
    $('[data-pk-prev]').addEventListener('click', () => geser(-1));
    window.addEventListener('resize', layout);

    // swipe / drag
    const stage = $('[data-stage]');
    let sx = null, digeser = false;
    stage.addEventListener('pointerdown', (e) => { sx = e.clientX; });
    card.addEventListener('click', () => { if (!digeser) pindah(P[active].href); });
    window.addEventListener('pointerup', (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 50) { digeser = true; setTimeout(() => { digeser = false; }, 60); }
      if (Math.abs(dx) > 50) go(dx < 0 ? (active + 1) % n : (active - 1 + n) % n, dx < 0 ? 1 : -1);
    });
    // keyboard
    $('[data-paket]').addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') go((active + 1) % n, 1);
      if (e.key === 'ArrowLeft') go((active - 1 + n) % n, -1);
    });
    layout();
  })();

  /* ---------- FAQ ---------- */
  (() => {
    if (!$('[data-accordion]')) return;
    const DATA = {
      kunjungan: [
        ['Jam berapa desa bisa dikunjungi?', 'Desa menerima tamu setiap hari pukul 08.00–16.00. Embung Sogan buka lebih panjang, 06.00–18.00.'],
        ['Apakah harus memesan sebelum datang?', 'Untuk jalan-jalan ke embung tidak perlu. Untuk paket kegiatan, kabari pengelola lewat WhatsApp dulu supaya warga bisa menyiapkan pemandu dan bahan.'],
        ['Bagaimana cara ke Sogan?', 'Desa Sogan ada di Wates, Kulon Progo, sekitar 10 menit dari Bandara YIA. Petunjuk arah ada di halaman <a class="ulink" href="/hubungi#lokasi">Hubungi Kami</a>.'],
      ],
      paket: [
        ['Berapa harga paketnya?', 'Paket mulai Rp 65.000 per orang, sudah termasuk pemandu dan alat. Rincian tiap paket ada di halaman <a class="ulink" href="/wisata">Wisata</a>.'],
        ['Apakah harus memesan sebelum datang?', 'Ya, untuk paket sebaiknya pesan dulu lewat WhatsApp Pokdarwis supaya warga bisa menyiapkan kegiatan dan konsumsi.'],
        ['Bisa pilih kegiatan sendiri di luar paket?', 'Bisa. Ceritakan kegiatan yang kamu mau, pengelola akan menyusunkan jadwal bersama warga.'],
        ['Bagaimana kalau jadwal tanam bergeser?', 'Kegiatan sawah mengikuti kalender tanam. Kalau bergeser, pengelola akan mengabari dan menawarkan kegiatan pengganti atau tanggal lain.'],
      ],
      inap: [
        ['Ada homestay di desa?', 'Ada. Homestay dikelola langsung oleh warga, mulai Rp 175.000 per malam sudah termasuk sarapan. Lihat empat rumahnya di halaman <a class="ulink" href="/homestay">Homestay</a>.'],
        ['Bagaimana cara bayarnya?', 'DP 50% lewat transfer atau QRIS ke rekening atas nama Pokdarwis, sisanya dibayar saat check-in.'],
      ],
      rombongan: [
        ['Paket apa yang cocok untuk sekolah?', 'Sehari Menjadi Petani: membajak, menanam padi, mengenal panen, dan tradisi wiwitan. Cocok untuk sekolah dan rombongan.'],
        ['Bisa menerima rombongan besar?', 'Bisa. Rombongan sekolah berisi puluhan orang sudah sering datang. Kabari jumlah peserta agar pemandu disiapkan cukup.'],
      ],
    };
    const acc = $('[data-accordion]');
    const tabs = $$('[data-tab]');
    const pill = $('[data-tab-pill]');
    const render = (key, animate) => {
      acc.innerHTML = DATA[key].map(([q, a], i) => `
        <div class="acc${i === 0 ? ' is-open' : ''}">
          <button class="acc__q" type="button" aria-expanded="${i === 0}" aria-controls="acc-${key}-${i}">
            <span>${q}</span>
            <span class="acc__icon"><img class="i-add" src="/assets/icon-add.svg" width="20" height="20" alt="" /><img class="i-sub" src="/assets/icon-subtract.svg" width="20" height="20" alt="" /></span>
          </button>
          <div class="acc__a" id="acc-${key}-${i}" role="region"><div><p>${a}</p></div></div>
        </div>`).join('');
      if (animate && hasGsap && !reduced) gsap.from($$('.acc', acc), { y: 24, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'expo.out' });
      lenis && setTimeout(() => ScrollTrigger.refresh(), 520);
    };
    acc.addEventListener('click', (e) => {
      const btn = e.target.closest('.acc__q');
      if (!btn) return;
      const item = btn.parentElement;
      const open = !item.classList.contains('is-open');
      $$('.acc', acc).forEach((a) => { a.classList.remove('is-open'); $('.acc__q', a).setAttribute('aria-expanded', 'false'); });
      if (open) { item.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); }
      hasGsap && setTimeout(() => ScrollTrigger.refresh(), 520);
    });
    const movePill = (t) => { pill.style.transform = `translateY(${t.offsetTop}px)`; if (window.innerWidth <= 760) t.parentElement.scrollTo({ left: t.offsetLeft - 20, behavior: 'smooth' }); };
    tabs.forEach((t) => t.addEventListener('click', () => {
      tabs.forEach((o) => { o.classList.toggle('is-active', o === t); o.setAttribute('aria-selected', o === t); });
      movePill(t); render(t.dataset.tab, true);
    }));
    render('paket', false);
    movePill($('.tab.is-active'));
    window.addEventListener('resize', () => movePill($('.tab.is-active')));
  })();

  /* ---------- Cursor ---------- */
  if (finePointer && !reduced && hasGsap) {
    const c = $('.cursor');
    const label = $('.cursor__label', c);
    const xTo = gsap.quickTo(c, 'x', { duration: 0.35, ease: 'power3' });
    const yTo = gsap.quickTo(c, 'y', { duration: 0.35, ease: 'power3' });
    window.addEventListener('pointermove', (e) => {
      c.classList.add('is-visible');
      xTo(e.clientX); yTo(e.clientY);
      const t = e.target instanceof Element ? e.target : null;
      const lab = t && t.closest('[data-cursor]');
      c.classList.toggle('is-big', !!lab);
      if (lab) label.textContent = lab.dataset.cursor;
      c.classList.toggle('is-dark-bg', !!(t && t.closest('.hero__head, .planner, .nav, .fnav, .menu, .paket__panel, .photo-card, .host, .phero, .sorot__panel, .lomba__panel, .kwa, .lightbox, .wajah__k, .angka__k--hijau')));
    });
    document.addEventListener('mouseleave', () => c.classList.remove('is-visible'));
  }

  /* ---------- Magnetic ---------- */
  if (finePointer && !reduced && hasGsap) {
    $$('.magnetic').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.25);
        yTo((e.clientY - r.top - r.height / 2) * 0.35);
      });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
    // tilt on reviews
    $$('[data-tilt]').forEach((el) => {
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3' });
      gsap.set(el, { transformPerspective: 900 });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 6);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 6);
      });
      el.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
  }

  /* ================= GSAP motion ================= */
  const finishLoading = () => {
    akar.classList.remove('muat', 'pindah');
    if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
    if (lenis && !document.body.classList.contains('is-locked')) lenis.start();
    if (loaderEl && location.hash.length > 1 && $(location.hash)) setTimeout(() => scrollTo($(location.hash), { duration: 1 }), 80);
    try { sessionStorage.setItem('sogan-sudah', '1'); } catch { /* mode privat */ }
  };
  let sudah = false;
  try { sudah = sessionStorage.getItem('sogan-sudah') === '1'; } catch { /* mode privat */ }

  /* ---------- Pindah halaman: layar "sogan." naik menutup, hitungannya dilanjutkan halaman berikutnya ---------- */
  const hitung = { v: 0 };
  const tulisHitung = () => { $('[data-count]', layar).textContent = Math.round(hitung.v); $('.loader__bar i', layar).style.transform = `scaleX(${hitung.v / 100})`; };
  let berangkat = null, batalT;
  function pindah(ke) {
    const u = new URL(ke, location.href);
    if (!hasGsap || reduced || (u.pathname === location.pathname && u.search === location.search)) { location.href = u.href; return; }
    if (berangkat) return;
    lenis && lenis.stop();
    hitung.v = 0; tulisHitung();
    layar.classList.add('is-keluar');
    berangkat = gsap.timeline()
      .fromTo(layar, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.65, ease: 'expo.inOut' }, 0)
      .set('.loader__inner', { y: 0, opacity: 1 }, 0)
      .fromTo('.loader__logo span', { yPercent: 130, y: 0 }, { yPercent: 0, y: 0, duration: 0.65, ease: 'expo.out' }, 0.22)
      .to(hitung, { v: 40, duration: 0.5, ease: 'power2.out', onUpdate: tulisHitung }, 0.25)
      .add(() => { location.href = u.href; batalT = setTimeout(batalPindah, 12000); }, 0.78)
      .to(hitung, { v: 85, duration: 8, ease: 'power2.out', onUpdate: tulisHitung }, 0.8);
  }
  function batalPindah() {
    if (!berangkat) return;
    clearTimeout(batalT); berangkat.kill(); berangkat = null;
    layar.classList.remove('is-keluar');
    closeMenu();
    if (lenis && !document.body.classList.contains('is-locked')) lenis.start();
  }
  window.addEventListener('pagehide', () => { if (berangkat) try { sessionStorage.setItem('sogan-pindah', JSON.stringify({ t: Date.now(), v: hitung.v })); } catch { /* mode privat */ } });
  window.addEventListener('pageshow', (e) => { if (e.persisted) { try { sessionStorage.removeItem('sogan-pindah'); } catch { /* mode privat */ } batalPindah(); } });
  // tautan ke halaman lain di situs ini saja; tab baru, berkas, dan /admin dibiarkan apa adanya
  const tujuan = (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('download') || a.hasAttribute('data-to-planner') || a.getAttribute('href').startsWith('#')) return null;
    const u = new URL(a.href);
    if (u.origin !== location.origin || /\.\w+$/.test(u.pathname) || u.pathname.startsWith('/admin')) return null;
    return u.pathname === location.pathname && u.search === location.search ? null : u;
  };
  window.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !hasGsap || reduced) return;
    const u = tujuan(e);
    if (u) { e.preventDefault(); pindah(u.href); }
  });
  // halaman tujuan mulai diambil begitu tautannya disentuh
  const diambil = new Set();
  const ambil = (e) => {
    const u = tujuan(e);
    if (!u || diambil.has(u.pathname) || (navigator.connection && navigator.connection.saveData)) return;
    diambil.add(u.pathname);
    document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', href: u.pathname + u.search }));
  };
  document.addEventListener('pointerover', ambil, { passive: true });
  document.addEventListener('touchstart', ambil, { passive: true });

  window.Sogan = { pindah, $, $$, toast, lenis, scrollTo, waUrl, keHasil, reduced, hasGsap, finePointer, gerak: hasGsap && !reduced, fmt };

  if (!hasGsap || reduced) {
    finishLoading();
    return;
  }

  const ST = { start: 'top 85%' };

  const intro = () => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo(layar, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut' }, 0)
      .fromTo('[data-hero-img]', { scale: 1.25 }, { scale: 1, duration: 2.2 }, 0.15)
      .from(nav.children, { y: -40, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.55)
      .from('[data-hero-line]', { yPercent: 115, rotate: 3, duration: 1.4, stagger: 0.12 }, 0.6)
      .from('[data-hero-in]', { y: 30, opacity: 0, duration: 1.2, stagger: 0.12 }, 0.85)
      .from('.planner__field, .planner__div', { y: 14, opacity: 0, duration: 0.9, stagger: 0.05 }, 1.1)
      .add(finishLoading, 1);
  };

  // loader count
  const runLoader = () => {
    const lanjut = akar.classList.contains('pindah');
    const imgs = $$('[data-hero-img], [data-phero-img], .nav img, .planner img').filter((i) => i.tagName === 'IMG' && !i.complete);
    const deadline = performance.now() + (lanjut ? 2500 : 3500);
    let loaded = 0;
    imgs.forEach((i) => ['load', 'error'].forEach((n) => i.addEventListener(n, () => loaded++, { once: true })));
    hitung.v = window.soganDari || 0;
    if (!lanjut) gsap.fromTo('.loader__logo span', { yPercent: 130, y: 0 }, { yPercent: 0, y: 0, duration: 1, ease: 'expo.out' });
    const lari = { v: hitung.v };
    gsap.to(lari, {
      v: 100, duration: lanjut ? 0.55 : sudah || !$('.hero') ? 1.1 : 1.8, ease: 'power2.inOut',
      onUpdate: () => {
        const cap = imgs.length ? 60 + (loaded / imgs.length) * 40 : 100;
        hitung.v = Math.max(hitung.v, Math.min(lari.v, cap)); tulisHitung();
      },
      onComplete: function wait() {
        if (loaded < imgs.length && performance.now() < deadline) { setTimeout(wait, 80); return; }
        hitung.v = 100; tulisHitung();
        gsap.to('.loader__inner', { y: -30, opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: buka });
      },
    });
  };

  // layar terangkat, isi halaman masuk di belakangnya
  const buka = () => {
    if ($('.hero')) { intro(); return; }
    gsap.fromTo(layar, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut', onComplete: finishLoading });
    if ($('[data-phero]')) introDalam().delay(0.3);
  };

  // halaman dalam: judul naik begitu layar terangkat
  const introDalam = () => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo('[data-phero-img]', { scale: 1.14 }, { scale: 1, duration: 1.8 }, 0)
      .from('[data-pline]', { yPercent: 115, rotate: 2, duration: 1.2, stagger: 0.1 }, 0.05)
      .from('[data-pin]', { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, 0.25);
    return tl;
  };

  // safety net: never leave the visitor stuck behind the loader
  setTimeout(() => {
    if (akar.classList.contains('muat')) finishLoading();
  }, 9000);

  const ready = document.fonts ? document.fonts.ready : Promise.resolve();
  ready.then(() => {
    if (!loaderEl) { if ($('[data-phero]')) introDalam(); }
    else runLoader();
    setupScroll();
  });

  function setupScroll() {
    // hero parallax
    if ($('[data-phero]')) gsap.to('[data-phero-img]', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '[data-phero]', start: 'top top', end: 'bottom top', scrub: true } });
    if ($('.hero')) gsap.to('[data-hero-img]', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    if ($('.hero')) gsap.to('.hero__head', { yPercent: -25, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '45% top', scrub: true } });

    // split headings
    const hasSplit = typeof window.SplitText !== 'undefined';
    $$('[data-split]').forEach((el) => {
      if (!hasSplit) {
        gsap.from(el, { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, ...ST } });
        return;
      }
      SplitText.create(el, {
        type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 110, rotate: 2, duration: 1.3, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: el, ...ST } }),
      });
    });

    if ($('.bento')) {
    // bento title (inline lines w/ inlay)
    gsap.from('.bento__title .split-row', { yPercent: 60, opacity: 0, duration: 1.3, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.bento', start: 'top 80%' } });
    gsap.fromTo('[data-inlay]', { width: 0 }, { width: () => (window.innerWidth <= 760 ? 72 : 128), duration: 1.4, ease: 'expo.inOut', delay: 0.35, scrollTrigger: { trigger: '.bento', start: 'top 80%' } });
    gsap.from('[data-bento]', { y: 120, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.bento-wrap', start: 'top 95%' } });

    }
    // generic reveals
    $$('[data-reveal]').forEach((el) => gsap.from(el, { y: 28, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
    ScrollTrigger.batch('[data-rise]', {
      start: 'top 90%', once: true,
      onEnter: (els) => gsap.from(els, { y: 80, opacity: 0, duration: 1.3, stagger: 0.1, ease: 'expo.out', clearProps: 'transform,opacity' }),
    });
    $$('[data-line]').forEach((el) => {
      const rule = el.classList.contains('rule') ? el : $('.rule', el);
      const lab = $('.label', el);
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 90%' } });
      tl.from(rule, { scaleX: 0, duration: 1.4, ease: 'expo.inOut' });
      if (lab) tl.from(lab, { y: 20, opacity: 0, duration: 0.9, ease: 'expo.out' }, 0.2);
    });

    $$('[data-tumbuh]').forEach((el) => gsap.fromTo(el, { clipPath: 'inset(6% 4% 6% 4% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 32px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 30%', scrub: true } }));

    // embung
    if ($('.embung__panel')) gsap.fromTo('.embung__panel', { clipPath: 'inset(8% 6% 8% 6% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 32px)', ease: 'none', scrollTrigger: { trigger: '.embung', start: 'top 95%', end: 'top 25%', scrub: true } });
    $$('[data-parallax-img]').forEach((img) => gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    if ($('[data-today]')) {
    gsap.from('[data-today]', { x: 80, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '[data-today]', start: 'top 92%' } });
    gsap.from('.today__row', { y: 20, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'expo.out', delay: 0.3, scrollTrigger: { trigger: '[data-today]', start: 'top 92%' } });
    gsap.from('[data-stagger] > div', { y: 24, opacity: 0, duration: 1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '[data-stagger]', start: 'top 92%' } });

    }
    // count ups
    $$('[data-countup]').forEach((el) => {
      const end = +el.dataset.countup; const o = { v: 0 };
      gsap.to(o, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => (el.textContent = fmt(o.v)), scrollTrigger: { trigger: el, start: 'top 92%' } });
    });
    $$('[data-countup-dec]').forEach((el) => {
      const end = +el.dataset.countupDec; const o = { v: 0 };
      gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out', onUpdate: () => (el.textContent = o.v.toFixed(1).replace('.', ',')), scrollTrigger: { trigger: el, start: 'top 92%' } });
    });
    if ($('[data-stars]')) gsap.from('[data-stars] img', { scale: 0, rotate: -90, duration: 0.8, stagger: 0.08, ease: 'back.out(2.5)', scrollTrigger: { trigger: '[data-stars]', start: 'top 92%' } });

    if ($('[data-track]')) {
    // jelajah cards
    gsap.from('.pilar', { x: 120, opacity: 0, duration: 1.4, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '[data-track]', start: 'top 88%' } });
    gsap.from('.pilar__photo', { clipPath: 'inset(100% 0 0 0 round 20px)', duration: 1.4, stagger: 0.08, ease: 'expo.inOut', scrollTrigger: { trigger: '[data-track]', start: 'top 88%' } });

    // paket panel grow
    gsap.fromTo('.paket__panel', { clipPath: 'inset(6% 4% 6% 4% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 32px)', ease: 'none', scrollTrigger: { trigger: '.paket', start: 'top 95%', end: 'top 30%', scrub: true } });
    gsap.from('[data-active-card]', { y: 80, opacity: 0, rotate: -3, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '[data-stage]', start: 'top 85%' } });
    gsap.from('[data-paket-sides]', { opacity: 0, scale: 0.85, duration: 1.4, ease: 'expo.out', delay: 0.2, scrollTrigger: { trigger: '[data-stage]', start: 'top 85%' } });

    }
    // hosts
    [...new Set($$('[data-host]').map((h) => h.parentElement))].forEach((grup) => {
      const k = $$('[data-host]', grup);
      gsap.from(k, { clipPath: 'inset(100% 0% 0% 0% round 20px)', duration: 1.4, stagger: 0.12, ease: 'expo.inOut', scrollTrigger: { trigger: grup, start: 'top 85%' } });
      gsap.from(k.map((h) => $('img', h)), { scale: 1.35, duration: 1.8, stagger: 0.12, ease: 'expo.out', clearProps: 'transform', scrollTrigger: { trigger: grup, start: 'top 85%' } });
    });

    // faq
    if ($('[data-accordion]')) gsap.from('.acc', { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '[data-accordion]', start: 'top 88%' } });

    // ajakan photo stack fan-out
    if ($('[data-stack]')) {
    const stk = gsap.timeline({ scrollTrigger: { trigger: '[data-stack]', start: 'top 90%', end: 'top 45%', scrub: 1 } });
    stk.fromTo('.stack__card--l', { x: 150, rotate: 0, scale: 0.8 }, { x: 0, rotate: 6, scale: 1, ease: 'none' }, 0)
      .fromTo('.stack__card--r', { x: -150, rotate: 0, scale: 0.8 }, { x: 0, rotate: -6, scale: 1, ease: 'none' }, 0)
      .fromTo('.stack__card--c', { y: 40, scale: 0.9 }, { y: 0, scale: 1, ease: 'none' }, 0);

    }
    // wordmark
    if ($('.wordmark')) gsap.fromTo('.wordmark__isi', { yPercent: 45, opacity: 0 }, { yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.wordmark', start: 'top bottom', end: 'bottom bottom', scrub: true } });

    // nav colour on dark panels
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }
})();
