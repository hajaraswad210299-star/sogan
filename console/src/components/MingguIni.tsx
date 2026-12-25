import { motion } from 'motion/react'
import kalender from '../assets/calendar.svg'
import kawasan from '../assets/kawasan.webp'
import { acaraMinggu, hari, type Acara, type Menu, type Pesanan } from '../data'
import { naik } from '../motion'
import { Gulir, Kepala } from './Dasar'
import { GrafikTamu, type TamuHarian } from './GrafikTamu'

const BINGKAI = { w: 175, h: 136 }

/**
 * Kelima foto adalah jendela ke satu ilustrasi kawasan yang sama. Kamera mulai
 * dari pemandangan utuh, lalu terbang ke tempat acaranya.
 */
function Jendela({ bingkai: { x, y, w }, urut }: { bingkai: Acara['bingkai']; urut: number }) {
  const h = (w * 2) / 3
  const utuh = BINGKAI.h * 1.5
  return (
    <div className="jendela">
      <div className="jendela-kamera">
        <motion.img
          src={kawasan}
          alt=""
          draggable={false}
          style={{
            left: `${(x / BINGKAI.w) * 100}%`,
            top: `${(y / BINGKAI.h) * 100}%`,
            width: `${(w / BINGKAI.w) * 100}%`,
            originX: 0,
            originY: 0,
          }}
          initial={{
            x: `${(((BINGKAI.w - utuh) / 2 - x) / w) * 100}%`,
            y: `${(-y / h) * 100}%`,
            scale: utuh / w,
          }}
          whileInView={{ x: '0%', y: '0%', scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.7, ease: [0.7, 0, 0.12, 1], delay: 0.75 + urut * 0.1 }}
        />
      </div>
    </div>
  )
}

export function MingguIni({ pesanan, jam, tamu, sorot, onSorot, onMenu }: {
  pesanan: Pesanan[]
  /** Jam yang diisi dari "Perlu diurus", per nomor pesanan. */
  jam: Record<string, string>
  tamu: TamuHarian
  sorot: number | null
  onSorot: (tanggal: number | null) => void
  onMenu: (menu: Menu) => void
}) {
  const adaAcara = acaraMinggu.some((a) => a.tanggal === sorot)

  return (
    <motion.section className="kartu minggu" {...naik(4)}>
      <Kepala ikon={kalender} gerak="angguk" judul="Minggu ini" sub="21–27 Desember, 5 dari 6 acara" label="Buka kalender" onBuka={() => onMenu('Kalender')} />
      <div className="minggu-isi">
        <GrafikTamu data={tamu} sorot={sorot} onSorot={onSorot} />
        <ul className="acara-baris">
          {acaraMinggu.map((a, i) => {
            const belum = pesanan.some((p) => p.id === a.pesanan)
            return (
              <motion.li key={a.nama} {...naik(5 + i, 36)}>
                <button
                  className={`acara ${belum ? 'belum' : ''} ${adaAcara && sorot !== a.tanggal ? 'redup' : ''}`}
                  onClick={() => onMenu('Kalender')}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && onSorot(a.tanggal)}
                  onPointerLeave={() => onSorot(null)}
                  onFocus={() => onSorot(a.tanggal)}
                  onBlur={() => onSorot(null)}
                >
                  <Jendela bingkai={a.bingkai} urut={i} />
                  <span className="acara-teks">
                    <b>{a.nama}</b>
                    <Gulir>{(a.pesanan && jam[a.pesanan]) || a.jam}</Gulir>
                  </span>
                  <span className="acara-kaki">
                    <b>{hari(a.tanggal)}</b>
                    <span>{a.jumlah}</span>
                  </span>
                </button>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </motion.section>
  )
}

