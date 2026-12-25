import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import centang from './assets/check.svg'
import buka from './assets/open.svg'
import { Dok, type IsiDok } from './components/Dok'
import { Header } from './components/Header'
import { Kosong } from './components/Kosong'
import { Ringkasan } from './components/Ringkasan'
import { MENU, pastiAwal, pesananAwal, type Menu, type Pesanan } from './data'
import { keluar } from './motion'
import { useTema } from './tema'

const menuDariHash = (): Menu => MENU.find((m) => `#${m.toLowerCase()}` === location.hash) ?? 'Ringkasan'

export default function App() {
  const { tema, ganti } = useTema()
  const [menu, setMenu] = useState(menuDariHash)
  const [data, setData] = useState({ pesanan: pesananAwal, pasti: pastiAwal, jam: {} as Record<string, string> })
  const [dok, setDok] = useState<IsiDok | null>(null)

  useEffect(() => {
    const ikut = () => setMenu(menuDariHash())
    addEventListener('hashchange', ikut)
    return () => removeEventListener('hashchange', ikut)
  }, [])

  useEffect(() => {
    document.title = `${menu} · Sogan Desa Wisata`
  }, [menu])

  const keMenu = useCallback((m: Menu) => {
    location.hash = m.toLowerCase()
  }, [])
  const tutupDok = useCallback(() => setDok(null), [])
  const kabari = (isi: Omit<IsiDok, 'kunci'>) => setDok({ ...isi, kunci: Date.now() })

  /** Ubah data, lalu tawarkan jalan balik. */
  const ubah = (baru: typeof data, judul: string, rincian: string) => {
    const sebelum = data
    setData(baru)
    kabari({
      ikon: centang,
      judul,
      rincian,
      urungkan: () => {
        setData(sebelum)
        setDok(null)
      },
    })
  }
  const perbarui = (id: string, isi: Partial<Pesanan>) => ({
    ...data,
    pesanan: data.pesanan.map((p) => (p.id === id ? { ...p, ...isi } : p)),
  })

  return (
    <MotionConfig reducedMotion="user">
      <div className="layar">
        <Header
          menu={menu}
          perluDiurus={data.pesanan.length}
          tema={tema}
          onTema={ganti}
          onBelumAda={(nama, ikon) => kabari({ ikon, judul: `${nama} belum dibuat`, rincian: 'Baru halaman Ringkasan yang jadi.' })}
        />
        {/* Balik ke atas setelah halaman lama keluar, supaya pil menu di header tidak ikut melompat. */}
        <AnimatePresence mode="wait" onExitComplete={() => scrollTo({ top: 0 })}>
          <motion.main
            key={menu === 'Ringkasan' ? 'ringkasan' : menu}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
          >
            {menu === 'Ringkasan' ? (
              <Ringkasan
                pesanan={data.pesanan}
                pasti={data.pasti}
                jam={data.jam}
                onMenu={keMenu}
                onHubungi={(p) =>
                  ubah(perbarui(p.id, { status: 'Dihubungi', kabar: 'Dihubungi Sel 22 Des' }), `${p.nama} ditandai dihubungi`, 'Tinggal nunggu kabar dari tamunya')
                }
                onIsiJam={(p, jam) => ubah({ ...perbarui(p.id, { jam }), jam: { ...data.jam, [p.id]: jam } }, `Jam ${p.nama} tersimpan`, `${p.kegiatan}, ${jam}`)}
                onKonfirmasi={(p) =>
                  ubah(
                    {
                      ...data,
                      pesanan: data.pesanan.filter((x) => x.id !== p.id),
                      pasti: { ...data.pasti, [p.tanggal]: (data.pasti[p.tanggal] ?? 0) + p.orang },
                    },
                    `Pesanan ${p.nama} pasti`,
                    `${p.orang} tamu masuk ke hitungan Desember`,
                  )
                }
                onWhatsApp={(p) => kabari({ ikon: buka, judul: 'WhatsApp belum tersambung', rincian: `Nomor ${p.nama} belum ada di data.` })}
              />
            ) : (
              <motion.section
                className="kartu halaman-kosong"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: keluar }}
              >
                <Kosong
                  judul={`Halaman ${menu} belum dibuat`}
                  isi="Baru halaman Ringkasan yang jadi di versi ini."
                  aksi={
                    <a className="tombol kanvas" href="#ringkasan">
                      Balik ke Ringkasan
                    </a>
                  }
                />
              </motion.section>
            )}
          </motion.main>
        </AnimatePresence>
        <Dok isi={dok} onTutup={tutupDok} />
      </div>
    </MotionConfig>
  )
}
