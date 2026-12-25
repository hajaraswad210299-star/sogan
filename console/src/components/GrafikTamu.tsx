import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { HARI_INI, hari } from '../data'
import { keluar, pegas } from '../motion'

export type TamuHarian = Record<number, { jumlah: number; pasti: boolean }>

const TINGGI = 170
const DASAR = 146
const HARI = 31
const PX_PER_TAMU = 1.32
const TINGGI_KOSONG = 8
const LAMA_SAPUAN = 1.8
const JEDA_ANGIN = 9000

const tinggiHari = (jumlah: number) => Math.max(10, jumlah * PX_PER_TAMU)
const halus = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2)
const gelombang = (jarak: number, lebar: number) => Math.exp(-((jarak / lebar) ** 2))

type Garis = { x: number; tanggal: number; ke: number }

/**
 * Grafik garis tamu sepanjang Desember. Tiap garis punya pegas sendiri:
 * penanda "Hari ini" menyapu dari tanggal 1, garis ikut berdiri saat dilewati,
 * lalu mengikuti kursor seperti batang padi kena angin.
 */
export function GrafikTamu({ data, sorot, onSorot }: {
  data: TamuHarian
  sorot: number | null
  onSorot: (tanggal: number | null) => void
}) {
  const wadah = useRef<HTMLDivElement>(null)
  const [lebar, setLebar] = useState(0)
  const [sampai, setSampai] = useState(false)
  const [tunjuk, setTunjuk] = useState<number | null>(null)
  const terlihat = useInView(wadah, { once: true, amount: 0.4 })
  const diam = !!useReducedMotion()

  const elGaris = useRef<(SVGRectElement | null)[]>([])
  const elNilai = useRef(new Map<number, SVGTextElement>())
  const elPenanda = useRef<SVGGElement>(null)
  const elPenandaTeks = useRef<SVGTextElement>(null)
  const sim = useRef({ h: [] as number[], v: [] as number[], mulai: 0, usai: false, kursor: null as number | null, angin: 0, bangun: () => {} })

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setLebar(e.contentRect.width))
    ro.observe(wadah.current!)
    return () => ro.disconnect()
  }, [])

  const langkah = lebar / HARI
  const garis = useMemo<Garis[]>(() => {
    if (!langkah) return []
    const n = Math.max(1, Math.min(6, Math.floor(langkah / 5)))
    const awal = (langkah - (n * 5 - 3)) / 2
    return Array.from({ length: HARI * n }, (_, i) => {
      const tanggal = Math.floor(i / n) + 1
      const ke = i % n
      return { x: (tanggal - 1) * langkah + awal + ke * 5, tanggal, ke }
    })
  }, [langkah])

  // Dibaca mesin animasi tanpa membuat ulang loop-nya.
  const kini = useRef({ data, sorot })
  const lama = useRef(data)
  useEffect(() => {
    kini.current = { data, sorot }
    const s = sim.current
    garis.forEach((g, i) => {
      const a = lama.current[g.tanggal]
      const b = data[g.tanggal]
      // Pesanan baru saja dipastikan: batangnya melompat.
      if (a && b && a.pasti !== b.pasti) s.v[i] = (s.v[i] ?? 0) + 260 - g.ke * 18
    })
    lama.current = data
    s.bangun()
  }, [data, sorot, garis])

  useEffect(() => {
    if (!garis.length || !terlihat) return
    const s = sim.current
    const xHariIni = (HARI_INI - 0.5) * langkah
    if (diam) s.usai = true
    if (!s.mulai) s.mulai = performance.now() + 550
    if (s.h.length !== garis.length) {
      s.h = garis.map((g) => (s.usai ? (kini.current.data[g.tanggal] ? tinggiHari(kini.current.data[g.tanggal].jumlah) : TINGGI_KOSONG) : 0))
      s.v = garis.map(() => 0)
    }

    let raf = 0
    let sebelum = 0

    const gambar = (now: number) => {
      const dt = Math.min(0.032, sebelum ? (now - sebelum) / 1000 : 0.016)
      sebelum = now
      const p = s.usai ? 1 : Math.max(0, Math.min(1, (now - s.mulai) / 1000 / LAMA_SAPUAN))
      const depan = halus(p) * (lebar + 60)
      const pAngin = s.angin ? (now - s.angin) / 2600 : 1
      const xAngin = pAngin < 1 ? pAngin * (lebar + 240) - 120 : null
      if (pAngin >= 1) s.angin = 0

      let gerak = p < 1 || xAngin !== null
      const puncak = new Map<number, number>()

      garis.forEach((g, i) => {
        const isi = kini.current.data[g.tanggal]
        let tuju = 0
        if (p === 1 || g.x <= depan) {
          tuju = isi ? tinggiHari(isi.jumlah) : TINGGI_KOSONG
          if (!isi) {
            if (p < 1) tuju += 18 * gelombang(g.x - depan, 26)
            if (s.kursor !== null) tuju += 14 * gelombang(g.x - s.kursor, 24)
            if (xAngin !== null) tuju += 6 * gelombang(g.x - xAngin, 46)
          } else if (kini.current.sorot === g.tanggal) tuju += 5
        }
        if (diam) {
          s.h[i] = tuju
          s.v[i] = 0
        } else {
          const [k, c] = isi ? [230, 17] : [340, 28]
          s.v[i] += (k * (tuju - s.h[i]) - c * s.v[i]) * dt
          s.h[i] += s.v[i] * dt
          if (Math.abs(s.v[i]) > 0.4 || Math.abs(tuju - s.h[i]) > 0.05) gerak = true
          else s.h[i] = tuju
        }
        const h = Math.max(0, s.h[i])
        const el = elGaris.current[i]
        el?.setAttribute('height', h.toFixed(2))
        el?.setAttribute('y', (DASAR - h).toFixed(2))
        if (isi) puncak.set(g.tanggal, Math.max(puncak.get(g.tanggal) ?? 0, h))
      })

      puncak.forEach((h, tanggal) => {
        const el = elNilai.current.get(tanggal)
        const { jumlah } = kini.current.data[tanggal]
        const bagian = h / tinggiHari(jumlah)
        el?.setAttribute('y', (DASAR - h - 6.65).toFixed(2))
        if (el) {
          el.style.opacity = String(Math.min(1, bagian * 1.5))
          el.textContent = String(Math.min(jumlah, Math.round(jumlah * bagian)))
        }
      })

      const xp = Math.min(depan, xHariIni)
      elPenanda.current?.setAttribute('transform', `translate(${xp.toFixed(2)} 0)`)
      if (elPenanda.current) elPenanda.current.style.opacity = p > 0 ? '1' : '0'
      const tiba = xp >= xHariIni
      if (elPenandaTeks.current) {
        elPenandaTeks.current.textContent = tiba ? 'Hari ini' : String(Math.min(HARI_INI, Math.floor(xp / langkah) + 1))
        elPenandaTeks.current.style.opacity = xp > 24 ? '1' : '0'
      }
      if (tiba) setSampai(true)
      if (p === 1) s.usai = true

      if (gerak) raf = requestAnimationFrame(gambar)
      else {
        raf = 0
        sebelum = 0
      }
    }

    s.bangun = () => {
      if (!raf) raf = requestAnimationFrame(gambar)
    }
    s.bangun()

    // Sesekali angin lewat, hanya kalau grafiknya benar-benar terlihat.
    let diLayar = true
    const io = new IntersectionObserver(([e]) => (diLayar = e.isIntersecting))
    io.observe(wadah.current!)
    const angin = diam
      ? 0
      : setInterval(() => {
          if (!diLayar || document.hidden || s.kursor !== null) return
          s.angin = performance.now()
          s.bangun()
        }, JEDA_ANGIN)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(angin)
      io.disconnect()
      s.bangun = () => {}
    }
  }, [garis, langkah, lebar, terlihat, diam])

  const gerakKursor = (e: PointerEvent) => {
    if (!langkah) return
    const x = e.clientX - wadah.current!.getBoundingClientRect().left
    const tanggal = Math.max(1, Math.min(HARI, Math.floor(x / langkah) + 1))
    sim.current.kursor = x
    sim.current.bangun()
    if (tanggal !== tunjuk) {
      setTunjuk(tanggal)
      onSorot(data[tanggal] ? tanggal : null)
    }
  }
  const lepas = () => {
    sim.current.kursor = null
    sim.current.bangun()
    setTunjuk(null)
    onSorot(null)
  }

  const berisi = Object.keys(data).map(Number)
  const label = [1, 5, 10, 15, HARI_INI, ...berisi].filter((t) => !(langkah < 14 && t === 27))
  const ringkas = berisi.map((t) => `${hari(t)}: ${data[t].jumlah} tamu${data[t].pasti ? '' : ', belum pasti'}`).join('; ')
  const isiTunjuk = tunjuk ? data[tunjuk] : undefined
  const tengah = (tanggal: number) => (tanggal - 0.5) * langkah

  return (
    <div ref={wadah} className="grafik" onPointerMove={gerakKursor} onPointerLeave={lepas} onPointerCancel={lepas}>
      <svg width="100%" height={TINGGI} role="img" aria-label={`Tamu per hari, Desember 2026. ${ringkas}.`}>
        {langkah > 0 && (
          <>
            <motion.rect
              className="g-minggu"
              x={20 * langkah}
              y={4}
              width={7 * langkah}
              height={142}
              rx={8}
              style={{ originX: 0.21 }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={sampai ? { scaleX: 1, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: keluar }}
            />
            {garis.map((g, i) => {
              const isi = data[g.tanggal]
              const redup = sorot !== null && isi && sorot !== g.tanggal
              return (
                <rect
                  key={i}
                  ref={(el) => void (elGaris.current[i] = el)}
                  className={`g-garis ${isi ? (isi.pasti ? 'pasti' : 'belum') : ''} ${redup ? 'redup' : ''}`}
                  style={{ transitionDelay: `${g.ke * 45}ms` }}
                  x={g.x}
                  width={2}
                />
              )
            })}
            {berisi.map((t) => (
              <text
                key={t}
                ref={(el) => void (el ? elNilai.current.set(t, el) : elNilai.current.delete(t))}
                className="g-nilai"
                x={tengah(t)}
                style={{ opacity: 0 }}
              />
            ))}
            {label.map((t, i) => (
              <motion.text
                key={t}
                className={`g-label ${t === HARI_INI ? 'kini' : ''} ${data[t] ? 'isi' : ''} ${tunjuk === t ? 'tunjuk' : ''}`}
                x={tengah(t)}
                y={165.4}
                initial={{ opacity: 0 }}
                animate={terlihat ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.05, duration: 0.5 }}
              >
                {t}
              </motion.text>
            ))}
            <g ref={elPenanda} className="g-penanda" style={{ opacity: 0 }}>
              <rect x={-0.75} y={16} width={1.5} height={130} />
              <text ref={elPenandaTeks} x={-6.4} y={29.4} />
            </g>
          </>
        )}
      </svg>
      <AnimatePresence>
        {tunjuk !== null && (
          <motion.div
            key="petunjuk"
            className="petunjuk"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: 1,
              scale: 1,
              left: Math.max(70, Math.min(lebar - 70, tengah(tunjuk))),
              top: DASAR - (isiTunjuk ? tinggiHari(isiTunjuk.jumlah) + 34 : 38),
            }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
            transition={pegas}
          >
            <b>{hari(tunjuk)} Des</b> {isiTunjuk ? `${isiTunjuk.jumlah} tamu${isiTunjuk.pasti ? '' : ', belum pasti'}` : 'kosong'}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
