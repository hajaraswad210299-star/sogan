import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import jam from '../assets/jam.svg'
import jenis from '../assets/jenis.svg'
import tamu from '../assets/tamu.svg'
import { TOTAL_PESANAN, jenisPesanan, type Menu } from '../data'
import { keluar, naik, pegas, pegasLentur } from '../motion'
import { Angka, Gulir, Kepala } from './Dasar'

type Buka = { onMenu: (menu: Menu) => void }

/** Balok yang tumbuh dari kiri; lebarnya mengikuti porsi. */
function Blok({ porsi, warna, tunda }: { porsi: number; warna: 'data' | 'emas'; tunda: number }) {
  return (
    <motion.div
      className={`blok blok-${warna}`}
      initial={{ flexGrow: porsi, clipPath: 'inset(0 100% 0 0 round 8px)' }}
      whileInView={{ clipPath: 'inset(0 0% 0 0 round 8px)' }}
      animate={{ flexGrow: porsi }}
      exit={{ flexGrow: 0, opacity: 0 }}
      viewport={{ once: true }}
      transition={{ flexGrow: pegasLentur, clipPath: { duration: 1, ease: keluar, delay: tunda }, opacity: { duration: 0.25 } }}
    />
  )
}

export function KartuTamu({ pasti, belum, onMenu }: Buka & { pasti: number; belum: number }) {
  return (
    <motion.section className="kartu kartu-angka" {...naik(1)}>
      <Kepala ikon={tamu} gerak="angguk" judul="Tamu Desember" sub={`${TOTAL_PESANAN} pesanan`} label="Buka pesanan Desember" onBuka={() => onMenu('Pesanan')} />
      <div className="angka-isi">
        <p className="angka-besar">
          <Angka nilai={pasti + belum} tunda={0.4} />
          <small>tamu</small>
        </p>
        <div className="blok-baris">
          <AnimatePresence initial={true}>
            <Blok key="pasti" porsi={pasti} warna="data" tunda={0.55} />
            {belum > 0 && <Blok key="belum" porsi={belum} warna="emas" tunda={0.75} />}
          </AnimatePresence>
        </div>
        <p className="angka-kaki">
          <span><Angka nilai={pasti} tunda={0.5} /> pasti</span>
          <span><Angka nilai={belum} tunda={0.6} /> belum</span>
        </p>
      </div>
    </motion.section>
  )
}

export function KartuBelumPasti({ belumDihubungi, nungguKabar, onMenu }: Buka & { belumDihubungi: number; nungguKabar: number }) {
  const total = belumDihubungi + nungguKabar
  return (
    <motion.section className="kartu kartu-angka" {...naik(2)}>
      <Kepala
        ikon={jam}
        gerak="putar"
        judul="Belum pasti"
        sub={<Gulir>{total ? 'Masih perlu dikabari' : 'Semua sudah pasti'}</Gulir>}
        label="Buka pesanan yang belum pasti"
        onBuka={() => onMenu('Pesanan')}
      />
      <div className="angka-isi">
        <p className="angka-besar">
          <span><Angka nilai={total} tunda={0.5} /> pesanan</span>
        </p>
        <div className="blok-baris renggang">
          <AnimatePresence>
            {belumDihubungi > 0 && <Blok key="belum" porsi={belumDihubungi} warna="emas" tunda={0.65} />}
            {nungguKabar > 0 && (
              <motion.div
                key="skala"
                className="skala"
                initial={{ flexGrow: 0, opacity: 0 }}
                animate={{ flexGrow: nungguKabar, opacity: 1 }}
                exit={{ flexGrow: 0, opacity: 0 }}
                transition={pegasLentur}
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <motion.i
                    key={i}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ ...pegasLentur, delay: 0.85 + i * 0.035 }}
                  >
                    <span style={{ animationDelay: `${i * 45}ms` }} />
                  </motion.i>
                ))}
              </motion.div>
            )}
            {total === 0 && (
              <motion.div key="beres" className="blok blok-data" initial={{ flexGrow: 0 }} animate={{ flexGrow: 1 }} exit={{ flexGrow: 0 }} transition={pegasLentur} />
            )}
          </AnimatePresence>
        </div>
        <p className="angka-kaki">
          <span><Angka nilai={belumDihubungi} tunda={0.6} /> belum dihubungi</span>
          <span className="pudar"><Angka nilai={nungguKabar} tunda={0.7} /> nunggu kabar</span>
        </p>
      </div>
    </motion.section>
  )
}

export function KartuJenis({ onMenu }: Buka) {
  const [pilih, setPilih] = useState(0)
  return (
    <motion.section className="kartu kartu-angka" {...naik(3)}>
      <Kepala ikon={jenis} gerak="putar" judul="Jenis pesanan" sub="Desember 2026" label="Buka analitik jenis pesanan" onBuka={() => onMenu('Analitik')} />
      <div className="angka-isi jenis">
        <p className="angka-besar" aria-live="polite">
          <span>
            <Gulir>{String(jenisPesanan[pilih].jumlah)}</Gulir> dari {TOTAL_PESANAN} <Gulir>{jenisPesanan[pilih].nama.toLowerCase()}</Gulir>
          </span>
        </p>
        <div className="jenis-baris">
          {jenisPesanan.map((j, i) => (
            <button
              key={j.nama}
              aria-pressed={pilih === i}
              aria-label={`${j.nama}, ${j.jumlah} pesanan`}
              onClick={() => setPilih(i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setPilih(i)}
              onFocus={() => setPilih(i)}
            >
              <span className="jenis-dasar">
                <motion.span
                  className="jenis-batang"
                  style={{ borderRadius: j.jumlah > 1 ? 6 : 2 }}
                  initial={{ height: 0 }}
                  whileInView={{ height: Math.ceil((j.jumlah / 4) * 46) }}
                  viewport={{ once: true }}
                  transition={{ ...pegas, damping: 22, delay: 0.75 + i * 0.09 }}
                />
              </span>
              <span className="jenis-label">{j.nama}</span>
            </button>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
