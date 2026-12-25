import { useState } from 'react'
import { flushSync } from 'react-dom'

export type Tema = 'light' | 'dark'

const pasang = (tema: Tema) => {
  document.documentElement.dataset.theme = tema
  try {
    localStorage.setItem('sogan-admin-tema', tema)
  } catch {
    // Penyimpanan bisa diblokir; tema tetap berlaku sampai halaman ditutup.
  }
}

/** Tema baru menyebar sebagai lingkaran dari tombol yang ditekan. */
export function useTema() {
  const [tema, setTema] = useState<Tema>(() => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'))

  const ganti = (baru: Tema, asal: HTMLElement) => {
    if (baru === tema) return
    const terapkan = () => {
      flushSync(() => setTema(baru))
      pasang(baru)
    }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return terapkan()

    const k = asal.getBoundingClientRect()
    const x = k.left + k.width / 2
    const y = k.top + k.height / 2
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document
      .startViewTransition(terapkan)
      .ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 700, easing: 'cubic-bezier(0.65, 0, 0.15, 1)', pseudoElement: '::view-transition-new(root)' },
        )
      })
      .catch(() => {})
  }

  return { tema, ganti }
}
