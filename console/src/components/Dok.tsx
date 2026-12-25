import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { pegas, pegasLentur } from '../motion'
import { Ikon } from './Dasar'

export type IsiDok = { kunci: number; ikon: string; judul: string; rincian: string; urungkan?: () => void }

/** Kabar ringan di bawah halaman. Hilang sendiri, kecuali sedang ditunjuk. */
export function Dok({ isi, onTutup }: { isi: IsiDok | null; onTutup: () => void }) {
  const [tahan, setTahan] = useState(false)

  useEffect(() => {
    if (!isi || tahan) return
    const t = setTimeout(onTutup, isi.urungkan ? 7000 : 4000)
    return () => clearTimeout(t)
  }, [isi, tahan, onTutup])

  return (
    <div className="dok-tempat" role="status">
      <AnimatePresence mode="popLayout">
        {isi && (
          <motion.div
            key={isi.kunci}
            className="dok"
            initial={{ y: 110, opacity: 0, scale: 0.94 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
            transition={pegas}
            onHoverStart={() => setTahan(true)}
            onHoverEnd={() => setTahan(false)}
            onFocus={() => setTahan(true)}
            onBlur={() => setTahan(false)}
          >
            <motion.span
              className="petak dok-ikon"
              initial={{ scale: 0.4, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ ...pegasLentur, delay: 0.12 }}
            >
              <Ikon src={isi.ikon} className="ikon-tulis" />
            </motion.span>
            <div className="dok-teks">
              <p>{isi.judul}</p>
              <small>{isi.rincian}</small>
            </div>
            {isi.urungkan && (
              <button
                className="dok-urung"
                onClick={() => {
                  setTahan(false)
                  isi.urungkan!()
                }}
              >
                Urungkan
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
