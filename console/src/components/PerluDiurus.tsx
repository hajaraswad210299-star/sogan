import { AnimatePresence, motion } from 'motion/react'
import { useId, useRef, useState, type FormEvent } from 'react'
import clipboard from '../assets/clipboard.svg'
import buka from '../assets/open.svg'
import { HARI_INI, KEMITRAAN, hari, type Menu, type Pesanan } from '../data'
import { keluar, pegas } from '../motion'
import { Gulir, Ikon, Kepala } from './Dasar'
import { Kosong } from './Kosong'

export type AksiPesanan = {
  onHubungi: (p: Pesanan) => void
  onKonfirmasi: (p: Pesanan) => void
  onIsiJam: (p: Pesanan, jam: string) => void
  onWhatsApp: (p: Pesanan) => void
}

function IsiJam({ onSimpan }: { onSimpan: (jam: string) => void }) {
  const id = useId()
  const [mulai, setMulai] = useState('08:00')
  const [selesai, setSelesai] = useState('12:00')
  const salah = !mulai || !selesai || selesai <= mulai

  const kirim = (e: FormEvent) => {
    e.preventDefault()
    if (!salah) onSimpan(`${mulai}–${selesai}`.replaceAll(':', '.'))
  }

  return (
    <motion.form
      className="isi-jam"
      onSubmit={kirim}
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.45, ease: keluar }}
    >
      <div className="isi-jam-baris">
        <label>
          Mulai
          <input type="time" value={mulai} onChange={(e) => setMulai(e.target.value)} autoFocus />
        </label>
        <label>
          Selesai
          <input type="time" value={selesai} onChange={(e) => setSelesai(e.target.value)} aria-describedby={id} aria-invalid={salah} />
        </label>
        <button className="tombol sekunder" disabled={salah}>Simpan</button>
      </div>
      <p id={id} className="isi-jam-salah" role="alert">{salah ? 'Jam selesai harus setelah jam mulai.' : ''}</p>
    </motion.form>
  )
}

function KartuPesanan({ p, utama, urut, aksi }: { p: Pesanan; utama: boolean; urut: number; aksi: AksiPesanan }) {
  const [isiJam, setIsiJam] = useState(false)
  const baru = p.status === 'Baru'

  // Belum dihubungi: hubungi dulu. Sudah dihubungi: tinggal dipastikan, asal jamnya ada.
  const kiri = baru
    ? { label: 'Hubungi tamu', klik: () => aksi.onHubungi(p) }
    : p.jam
      ? { label: 'Konfirmasi', klik: () => aksi.onKonfirmasi(p) }
      : { label: 'Isi jam', klik: () => setIsiJam((v) => !v) }
  const kanan = !baru
    ? { label: 'WhatsApp', klik: () => aksi.onWhatsApp(p) }
    : p.jam
      ? { label: 'Konfirmasi', klik: () => aksi.onKonfirmasi(p) }
      : { label: 'Isi jam', klik: () => setIsiJam((v) => !v) }

  return (
    <motion.li
      layout="position"
      className="pesanan"
      initial={{ opacity: 0, x: 48 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -90, scale: 0.94, transition: { duration: 0.35, ease: [0.5, 0, 0.75, 0] } }}
      transition={{ duration: 0.8, ease: keluar, delay: urut, layout: { ...pegas, delay: 0 } }}
    >
      <div className="pesanan-atas">
        <span className={`lencana ${baru ? 'baru' : ''}`}>
          <Gulir>{p.status}</Gulir>
        </span>
        <b>{p.tanggal - HARI_INI} hari lagi</b>
      </div>
      <div className="pesanan-teks">
        <h3>{p.nama}</h3>
        <p>{p.kegiatan}, {hari(p.tanggal)} Des</p>
        <p>{p.orang} orang, <Gulir>{p.jam ?? 'jam belum diisi'}</Gulir></p>
      </div>
      <div className="pesanan-kabar">
        <b><Gulir>{p.kabar}</Gulir></b>
        <small>{p.id}</small>
      </div>
      <div>
        <div className="pesanan-aksi">
          <button className={`tombol ${utama ? 'utama' : 'polos'}`} onClick={kiri.klik} aria-expanded={kiri.label === 'Isi jam' ? isiJam : undefined}>
            <Gulir>{kiri.label}</Gulir>
          </button>
          <button className="tombol sekunder" onClick={kanan.klik} aria-expanded={kanan.label === 'Isi jam' ? isiJam : undefined}>
            <Gulir>{kanan.label}</Gulir>
            {!baru && <Ikon src={buka} ukuran={16} />}
          </button>
        </div>
        <AnimatePresence initial={false}>
          {isiJam && !p.jam && (
            <IsiJam
              key="jam"
              onSimpan={(jam) => {
                setIsiJam(false)
                aksi.onIsiJam(p, jam)
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  )
}

export function PerluDiurus({ pesanan, onMenu, ...aksi }: AksiPesanan & { pesanan: Pesanan[]; onMenu: (menu: Menu) => void }) {
  const daftar = useRef<HTMLUListElement>(null)
  const [mulai] = useState(() => performance.now())

  return (
    <motion.section
      className="kartu diurus"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: keluar, delay: 0.45 }}
    >
      <Kepala
        ikon={clipboard}
        gerak="angguk"
        judul="Perlu diurus"
        sub={<Gulir>{pesanan.length ? `${pesanan.length} pesanan, ${KEMITRAAN} kemitraan` : `${KEMITRAAN} kemitraan`}</Gulir>}
        label="Buka semua pesanan"
        onBuka={() => onMenu('Pesanan')}
      />
      <ul ref={daftar} className="pesanan-daftar" tabIndex={-1}>
        <AnimatePresence mode="popLayout">
          {pesanan.map((p, i) => (
            <KartuPesanan
              key={p.id}
              p={p}
              utama={i === 0}
              // Giliran hanya untuk pembuka; kartu yang balik karena diurungkan langsung masuk.
              urut={performance.now() - mulai < 1000 ? 0.65 + i * 0.12 : 0}
              aksi={{
                ...aksi,
                onKonfirmasi: (p) => {
                  daftar.current?.focus({ preventScroll: true })
                  aksi.onKonfirmasi(p)
                },
              }}
            />
          ))}
          {pesanan.length === 0 && (
            <motion.li
              key="kosong"
              className="diurus-kosong"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.8, ease: keluar, delay: 0.25 }}
            >
              <Kosong judul="Semua pesanan beres" isi="Pesanan baru muncul di sini begitu masuk." />
            </motion.li>
          )}
        </AnimatePresence>
      </ul>
    </motion.section>
  )
}
