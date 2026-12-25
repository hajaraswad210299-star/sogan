import type { Transition } from 'motion/react'

/** Satu bahasa gerak untuk seluruh Console. */
export const keluar = [0.16, 1, 0.3, 1] as const

export const pegas: Transition = { type: 'spring', stiffness: 420, damping: 34 }
export const pegasLentur: Transition = { type: 'spring', stiffness: 260, damping: 20 }

/** Kartu naik ke tempatnya. `urut` menentukan giliran di koreografi pembuka. */
export const naik = (urut = 0, jarak = 28) => ({
  initial: { opacity: 0, y: jarak },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: keluar, delay: 0.2 + urut * 0.07 },
})
