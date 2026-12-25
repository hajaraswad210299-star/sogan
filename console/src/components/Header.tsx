import { motion } from 'motion/react'
import { useState } from 'react'
import alert from '../assets/alert.svg'
import avatar from '../assets/avatar-sri-lestari.webp'
import chevron from '../assets/chevron-down.svg'
import gelap from '../assets/gelap.svg'
import search from '../assets/search.svg'
import terang from '../assets/terang.svg'
import { MENU, type Menu } from '../data'
import { keluar, pegas, pegasLentur } from '../motion'
import type { Tema } from '../tema'
import { Gulir, Ikon } from './Dasar'

const turun = (tunda: number) => ({
  initial: { opacity: 0, y: -16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: keluar, delay: tunda },
})

export function Header({ menu, perluDiurus, tema, onTema, onBelumAda }: {
  menu: Menu
  perluDiurus: number
  tema: Tema
  onTema: (tema: Tema, asal: HTMLElement) => void
  onBelumAda: (nama: string, ikon: string) => void
}) {
  const [adaKabar, setAdaKabar] = useState(true)

  return (
    <header className="header">
      <div className="header-kiri">
        <a className="logo" href="#ringkasan" aria-label="Sogan Desa Wisata, ke Ringkasan">
          <span className="logo-nama">
            <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: keluar }}>
              sogan
              <motion.i
                initial={{ y: '-1.1em', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 13, delay: 0.45 }}
              >
                .
              </motion.i>
            </motion.span>
          </span>
          <motion.span
            className="logo-sub"
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 0.8, ease: keluar, delay: 0.25 }}
          >
            Desa Wisata
          </motion.span>
        </a>
      </div>

      <nav className="menu" aria-label="Menu utama">
        {MENU.map((m, i) => (
          <motion.a
            key={m}
            href={`#${m.toLowerCase()}`}
            className="menu-tab"
            aria-current={m === menu ? 'page' : undefined}
            {...turun(0.1 + i * 0.05)}
          >
            {m === menu && <motion.span layoutId="menu-aktif" className="menu-aktif" transition={pegas} />}
            <span className="menu-label">{m}</span>
            {m === 'Pesanan' && perluDiurus > 0 && (
              <motion.span
                className="menu-hitung"
                aria-label={`${perluDiurus} perlu diurus`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ ...pegasLentur, delay: 0.6 }}
              >
                <Gulir>{String(perluDiurus)}</Gulir>
              </motion.span>
            )}
          </motion.a>
        ))}
      </nav>

      <div className="header-akun">
        <motion.div className="tema" role="group" aria-label="Tema" {...turun(0.25)}>
          {([['light', terang, 'Tema terang'], ['dark', gelap, 'Tema gelap']] as const).map(([t, src, label]) => (
            <button key={t} aria-label={label} aria-pressed={tema === t} onClick={(e) => onTema(t, e.currentTarget)}>
              {tema === t && <motion.span layoutId="tema-aktif" className="tema-aktif" transition={pegas} />}
              <Ikon src={src} className={`ikon-${t}`} />
            </button>
          ))}
        </motion.div>
        <motion.button className="petak petak-44 tombol-cari" aria-label="Cari" onClick={() => onBelumAda('Pencarian', search)} {...turun(0.3)}>
          <Ikon src={search} />
        </motion.button>
        <motion.button
          className="petak petak-44 tombol-kabar"
          aria-label={adaKabar ? 'Kabar, ada yang baru' : 'Kabar'}
          onClick={() => {
            setAdaKabar(false)
            onBelumAda('Daftar kabar', alert)
          }}
          {...turun(0.35)}
        >
          <Ikon src={alert} className="lonceng" />
          {adaKabar && (
            <motion.span
              className="titik"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...pegasLentur, delay: 1.1 }}
            />
          )}
        </motion.button>
        <motion.button className="akun" aria-label="Akun Sri Lestari, Admin" onClick={() => onBelumAda('Menu akun', chevron)} {...turun(0.4)}>
          <span className="avatar">
            <img src={avatar} alt="" />
          </span>
          <span className="akun-teks">
            <b>Sri Lestari</b>
            <small>Admin</small>
          </span>
          <Ikon src={chevron} ukuran={14} className="chevron" />
        </motion.button>
      </div>
    </header>
  )
}
