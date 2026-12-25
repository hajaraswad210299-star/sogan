export const HARI_INI = 22
export const TOTAL_PESANAN = 8
export const KEMITRAAN = 1

export type Menu = 'Ringkasan' | 'Pesanan' | 'Kalender' | 'Konten' | 'Analitik'
export const MENU: Menu[] = ['Ringkasan', 'Pesanan', 'Kalender', 'Konten', 'Analitik']

export type Pesanan = {
  id: string
  nama: string
  kegiatan: string
  tanggal: number
  orang: number
  jam: string | null
  status: 'Baru' | 'Dihubungi'
  kabar: string
}

export const pesananAwal: Pesanan[] = [
  { id: 'BK-2026-0152', nama: 'Yuliana Tan', kegiatan: 'Dolan Tradisional', tanggal: 24, orang: 18, jam: null, status: 'Baru', kabar: 'Masuk Sen 21 Des, 19.42' },
  { id: 'BK-2026-0150', nama: 'Kevin Halim', kegiatan: 'Singgah dari YIA', tanggal: 27, orang: 2, jam: '08.30–11.30', status: 'Baru', kabar: 'Masuk Sab 19 Des, 20.05' },
  { id: 'BK-2026-0151', nama: 'Maria Kristiani', kegiatan: 'Gathering Sehari Penuh', tanggal: 30, orang: 32, jam: '08.00–15.00', status: 'Dihubungi', kabar: 'Dihubungi Min 20 Des' },
]

/** Tamu yang sudah pasti datang, per tanggal. */
export const pastiAwal: Record<number, number> = { 19: 41, 26: 82 }

export type Acara = {
  nama: string
  tanggal: number
  jam: string
  jumlah: string
  /** Kalau diisi, kartu ikut status pesanan ini: emas selama belum pasti. */
  pesanan?: string
  /** Letak jendela di ilustrasi kawasan, dalam px pada bingkai 175 × 136. */
  bingkai: { x: number; y: number; w: number }
}

export const acaraMinggu: Acara[] = [
  { nama: 'Dolan Tradisional', tanggal: 24, jam: 'Jam belum diisi', jumlah: '18 orang', pesanan: 'BK-2026-0152', bingkai: { x: -358.58, y: -194.4, w: 656 } },
  { nama: 'Omah Sawah', tanggal: 26, jam: 'Check-in 14.00', jumlah: '1 kamar', bingkai: { x: -465.5, y: -132.67, w: 700 } },
  { nama: 'Sewa panggung', tanggal: 26, jam: '15.00–21.00', jumlah: '±80 orang', bingkai: { x: -155.56, y: -13.02, w: 486.11 } },
  { nama: 'Lomba pancing', tanggal: 27, jam: '06.30–10.00', jumlah: 'Agenda desa', bingkai: { x: -103.41, y: -228.97, w: 795.45 } },
  { nama: 'Singgah dari YIA', tanggal: 27, jam: '08.30–11.30', jumlah: '2 orang', pesanan: 'BK-2026-0150', bingkai: { x: -240.63, y: -252.83, w: 729.17 } },
]

export const jenisPesanan = [
  { nama: 'Paket', jumlah: 4 },
  { nama: 'Homestay', jumlah: 2 },
  { nama: 'Panggung', jumlah: 1 },
  { nama: 'Kegiatan', jumlah: 1 },
]

/** 1 Des 2026 jatuh di hari Selasa. */
const namaHari = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
export const hari = (tanggal: number) => `${namaHari[tanggal % 7]} ${tanggal}`
