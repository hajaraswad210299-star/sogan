import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import panah from '../assets/arrow-up-right.svg'
import { keluar, pegas } from '../motion'

/** Ikon dari Figma dipakai sebagai mask, jadi warnanya ikut tema. */
export function Ikon({ src, ukuran = 18, className = '' }: { src: string; ukuran?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`ikon ${className}`}
      style={{ '--src': `url("${src}")`, width: ukuran, height: ukuran } as CSSProperties}
    />
  )
}

/** Panah yang melesat keluar lalu masuk lagi saat induknya di-hover. */
export function Panah({ src = panah, ukuran = 18 }: { src?: string; ukuran?: number }) {
  return (
    <span className="panah" style={{ width: ukuran, height: ukuran }}>
      <Ikon src={src} ukuran={ukuran} />
      <Ikon src={src} ukuran={ukuran} />
    </span>
  )
}

/** Angka yang berhitung ke nilai barunya. */
export function Angka({ nilai, tunda = 0 }: { nilai: number; tunda?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const terlihat = useInView(ref, { once: true })
  const diam = useReducedMotion()
  const mv = useMotionValue(diam ? nilai : 0)
  const teks = useTransform(mv, (v) => Math.round(v).toString())
  const pertama = useRef(true)

  useEffect(() => {
    if (!terlihat) return
    if (diam) return mv.set(nilai)
    const c = animate(mv, nilai, {
      duration: pertama.current ? 1.4 : 0.7,
      delay: pertama.current ? tunda : 0,
      ease: keluar,
      onComplete: () => (pertama.current = false),
    })
    return () => c.stop()
  }, [nilai, terlihat, diam, mv, tunda])

  return (
    <span ref={ref}>
      <motion.span aria-hidden>{teks}</motion.span>
      <span className="sr">{nilai}</span>
    </span>
  )
}

/** Teks yang bergulir ke atas ketika isinya berganti. */
export function Gulir({ children }: { children: string }) {
  return (
    <span className="gulir">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={children}
          initial={{ y: '90%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-90%', opacity: 0 }}
          transition={pegas}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export function Kepala({ ikon, gerak, judul, sub, label, onBuka }: {
  ikon: string
  gerak: 'putar' | 'angguk'
  judul: string
  sub: ReactNode
  label: string
  onBuka: () => void
}) {
  return (
    <header className="kepala">
      <span className={`petak petak-ikon ${gerak}`}>
        <Ikon src={ikon} />
      </span>
      <div className="kepala-teks">
        <h2>{judul}</h2>
        <p>{sub}</p>
      </div>
      <button className="petak petak-buka" aria-label={label} onClick={onBuka}>
        <Panah />
      </button>
    </header>
  )
}
