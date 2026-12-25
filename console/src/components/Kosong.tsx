import type { CSSProperties, ReactNode } from 'react'
import rod from '../assets/mancing/bamboo-rod.svg'
import tin from '../assets/mancing/empty-bait-tin.svg'
import hook from '../assets/mancing/empty-hook.svg'
import line from '../assets/mancing/fishing-line.svg'
import leaf from '../assets/mancing/floating-leaf.svg'
import post from '../assets/mancing/jetty-post.svg'
import jetty from '../assets/mancing/jetty.svg'
import reeds from '../assets/mancing/reeds.svg'
import reservoir from '../assets/mancing/reservoir.svg'
import sparkles from '../assets/mancing/sparkles.svg'

/** Tiap lapis: letak di kanvas 400 × 280, lalu kelebihan garis tepinya. */
const Lapis = ({ src, di, tepi = '0', nama }: { src: string; di: string; tepi?: string; nama: string }) => (
  <span className={`lapis lapis-${nama}`} style={{ inset: di } as CSSProperties}>
    <span style={{ inset: tepi }}>
      <img src={src} alt="" />
    </span>
  </span>
)

export function Mancing() {
  return (
    <div className="mancing" aria-hidden>
      <Lapis nama="embung" src={reservoir} di="64.97% 10.51% 11.35% 26.19%" />
      <Lapis nama="alang" src={reeds} di="44.12% 11% 27.5% 79.51%" tepi="-1.07% -2.11% -1.26% -2.11%" />
      <Lapis nama="dermaga" src={jetty} di="75.36% 53.25% 8.21% 12.25%" tepi="-2.17% -0.72%" />
      <Lapis nama="tiang" src={post} di="54.46% 55% 15.18% 38.75%" tepi="-1.18% -4%" />
      <div className="joran">
        <div className="senar">
          <Lapis nama="benang" src={line} di="16.07% 26.31% 42.5% 60.5%" tepi="-0.65% -1.42%" />
          <Lapis nama="kail" src={hook} di="57.57% 25.8% 32.58% 69.75%" tepi="-3.08% -4.77% -3.63% -5.62%" />
        </div>
        <Lapis nama="bambu" src={rod} di="15.43% 39.25% 18.21% 31.75%" tepi="-0.54% -0.86%" />
      </div>
      <Lapis nama="kaleng" src={tin} di="69.55% 67.03% 18.12% 23.08%" tepi="-2.61% 0 0 -2.27%" />
      <Lapis nama="daun" src={leaf} di="65.47% 36.5% 28.57% 55.5%" tepi="-5.09% -2.19% -4.19% -2.19%" />
      <Lapis nama="kilau" src={sparkles} di="39.64% 20.05% 36.79% 51.5%" tepi="-0.98% 0 0 0" />
    </div>
  )
}

export function Kosong({ judul, isi, aksi }: { judul: string; isi: string; aksi?: ReactNode }) {
  return (
    <div className="kosong">
      <Mancing />
      <div className="kosong-teks">
        <h2>{judul}</h2>
        <p>{isi}</p>
      </div>
      {aksi}
    </div>
  )
}
