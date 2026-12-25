import { motion } from 'motion/react'
import { useState } from 'react'
import tambah from '../assets/add.svg'
import panahKecil from '../assets/arrow-up-right-16.svg'
import { type Menu, type Pesanan } from '../data'
import { keluar, pegasLentur } from '../motion'
import { Ikon, Panah } from './Dasar'
import type { TamuHarian } from './GrafikTamu'
import { KartuBelumPasti, KartuJenis, KartuTamu } from './KartuAngka'
import { MingguIni } from './MingguIni'
import { PerluDiurus, type AksiPesanan } from './PerluDiurus'

/** Kartu "Paling ramai"; dua lembar di belakangnya mengipas keluar. */
function PalingRamai({ onSorot, onMenu }: { onSorot: (t: number | null) => void; onMenu: (m: Menu) => void }) {
  const [tunjuk, setTunjuk] = useState(false)
  const lembar = (dari: number, geser: number, tunda: number, opacity: number) => ({
    initial: { x: dari, opacity: 0 },
    animate: { x: tunjuk ? geser : 0, opacity },
    transition: { x: { ...pegasLentur, delay: tunjuk ? 0 : tunda }, opacity: { duration: 0.4, delay: tunda } },
  })
  const [siap, setSiap] = useState(false)
  const ubah = (v: boolean) => {
    setTunjuk(v)
    onSorot(v ? 26 : null)
  }

  return (
    <div className="tumpukan">
      <motion.div className="lembar lembar-2" {...lembar(-150, 18, siap ? 0 : 0.75, 0.28)} onAnimationComplete={() => setSiap(true)} />
      <motion.div className="lembar lembar-1" {...lembar(-90, 9, siap ? 0 : 0.65, 0.5)} />
      <motion.button
        className="sorotan"
        onClick={() => onMenu('Kalender')}
        onPointerEnter={(e) => e.pointerType === 'mouse' && ubah(true)}
        onPointerLeave={() => ubah(false)}
        onFocus={() => ubah(true)}
        onBlur={() => ubah(false)}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: keluar, delay: 0.2 }}
      >
        <span className="sorotan-teks">
          <span>Paling ramai</span>
          <span className="sorotan-isi">
            {[
              <span key="1"><b>Sabtu 26 Des</b>, <b>82 tamu</b> datang</span>,
              <span key="2">buat panggung dan homestay.</span>,
            ].map((baris, i) => (
              <span className="topeng" key={i}>
                <motion.span initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: keluar, delay: 0.45 + i * 0.1 }}>
                  {baris}
                </motion.span>
              </span>
            ))}
          </span>
        </span>
        <Panah src={panahKecil} ukuran={16} />
      </motion.button>
    </div>
  )
}

export function Ringkasan({ pesanan, pasti, jam, onMenu, ...aksi }: AksiPesanan & {
  pesanan: Pesanan[]
  pasti: Record<number, number>
  jam: Record<string, string>
  onMenu: (menu: Menu) => void
}) {
  const [sorot, setSorot] = useState<number | null>(null)

  const tamu: TamuHarian = {}
  for (const [t, n] of Object.entries(pasti)) tamu[+t] = { jumlah: n, pasti: true }
  for (const p of pesanan) tamu[p.tanggal] = { jumlah: (tamu[p.tanggal]?.jumlah ?? 0) + p.orang, pasti: false }

  const totalPasti = Object.values(pasti).reduce((a, b) => a + b, 0)
  const totalBelum = pesanan.reduce((a, p) => a + p.orang, 0)
  const belumDihubungi = pesanan.filter((p) => p.status === 'Baru').length

  return (
    <div className="ringkasan">
      <div className="pembuka">
        <div className="judul">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: keluar, delay: 0.15 }}>
            Selasa, 22 Des 2026
          </motion.p>
          <h1 aria-label="Kawasan Sogan">
            {['Kawasan', 'Sogan'].map((kata, i) => (
              <span className="topeng" aria-hidden key={kata}>
                <motion.span
                  initial={{ y: '105%', rotate: 5 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 1.1, ease: keluar, delay: 0.15 + i * 0.1 }}
                >
                  {kata}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>
        <PalingRamai onSorot={setSorot} onMenu={onMenu} />
      </div>

      <motion.button
        className="tombol utama catat"
        onClick={() => onMenu('Pesanan')}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...pegasLentur, delay: 0.45 }}
      >
        <Ikon src={tambah} ukuran={16} className="tambah" />
        Catat pesanan
      </motion.button>

      <div className="kiri">
        <div className="angka-baris">
          <KartuTamu pasti={totalPasti} belum={totalBelum} onMenu={onMenu} />
          <KartuBelumPasti belumDihubungi={belumDihubungi} nungguKabar={pesanan.length - belumDihubungi} onMenu={onMenu} />
          <KartuJenis onMenu={onMenu} />
        </div>
        <MingguIni pesanan={pesanan} jam={jam} tamu={tamu} sorot={sorot} onSorot={setSorot} onMenu={onMenu} />
      </div>

      <PerluDiurus pesanan={pesanan} onMenu={onMenu} {...aksi} />
    </div>
  )
}
