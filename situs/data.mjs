// Seluruh isi situs publik. Ubah teks, harga, dan jadwal di sini, lalu rakit ulang.

// Nomor WhatsApp pengelola, format 62 tanpa spasi. Dipakai semua tombol pesan dan formulir.
export const NOMOR_WA = '6282134201523'

export const rp = (n) => 'Rp ' + n.toLocaleString('id-ID')

const NOV_DES_APR = [11, 12, 4]
const PANEN = [2, 3, 7]

export const KEGIATAN = [
  { slug: 'membajak-sawah', nama: 'Membajak sawah', judul: ['Membajak', 'Sawah'], kat: 'Pertanian & Perikanan', grup: 'pertanian sekolah', info: 'Awal musim tanam', harga: 45000, foto: 'bajak', musim: NOV_DES_APR, musimTeks: ['Ikut musim tanam', 'Membajak hanya ada di musim tanam (Nov–Des & Apr). Di bulan lain tanggalnya belum dibuka.'],
    lead: ['Ikut petani Sogan mengolah sawah', 'sebelum musim tanam.'],
    langkah: ['Kenalan dengan petani dan alat bajaknya.', 'Turun ke sawah, ikut membajak bersama warga.', 'Istirahat di pematang, ngobrol soal musim tanam.'],
    termasuk: 'Termasuk pemandu dan alat bajak', jadwal: 'Musim tanam (Nov–Des & Apr), 07.00–08.30', jam: '07.00–08.30', durasi: '1,5 jam', min: 5, maks: 20, lokasi: 'Sawah warga, Desa Sogan, Wates', bawa: 'Pakaian yang boleh kotor', paket: 'a', terkait: ['menanam-padi', 'panen-raya', 'wiwitan'], galeri: ['bajak', 'tanam', 'kelas-sawah', 'panen'] },
  { slug: 'menanam-padi', nama: 'Menanam padi', judul: ['Menanam', 'Padi'], kat: 'Pertanian & Perikanan', grup: 'pertanian sekolah', info: 'Musim tanam', harga: 40000, foto: 'tanam', musim: NOV_DES_APR, musimTeks: ['Ikut musim tanam', 'Menanam padi hanya ada di musim tanam (Nov–Des & Apr). Di bulan lain tanggalnya belum dibuka.'],
    lead: ['Turun ke petak sawah', 'dan menanam bareng warga.'], jadwal: 'Musim tanam (Nov–Des & Apr)', lokasi: 'Sawah warga, Desa Sogan, Wates', bawa: 'Pakaian yang boleh kotor', paket: 'a', terkait: ['membajak-sawah', 'panen-raya', 'wiwitan'], galeri: ['tanam', 'kelas-sawah', 'bajak'] },
  { slug: 'panen-raya', nama: 'Panen raya', judul: ['Panen', 'Raya'], kat: 'Pertanian & Perikanan', grup: 'pertanian', info: 'Musim panen', harga: 45000, foto: 'panen', musim: PANEN, musimTeks: ['Ikut musim panen', 'Panen raya ada di Februari–Maret dan Juli. Di bulan lain tanggalnya belum dibuka.'],
    lead: ['Ikut memanen saat padi menguning,', 'bersama warga satu desa.'], jadwal: 'Musim panen (Feb–Mar & Jul)', lokasi: 'Sawah warga, Desa Sogan, Wates', bawa: 'Pakaian yang boleh kotor', paket: 'a', terkait: ['wiwitan', 'membajak-sawah', 'menanam-padi'], galeri: ['panen', 'wiwitan', 'lanskap'] },
  { slug: 'gogoh-iwak', nama: 'Gogoh iwak', judul: ['Gogoh', 'Iwak'], kat: 'Pertanian & Perikanan', grup: 'pertanian', info: 'Di kolam warga', harga: 35000, foto: 'gogoh',
    lead: ['Menangkap ikan pakai tangan kosong', 'di kolam warga.'], lokasi: 'Kolam warga, Desa Sogan, Wates', bawa: 'Pakaian yang boleh kotor', paket: 'b', terkait: ['egrang', 'dakon', 'outbound'], galeri: ['gogoh', 'egrang', 'dakon'] },
  { slug: 'wiwitan', nama: 'Wiwitan', judul: ['', 'Wiwitan'], kat: 'Budaya & Kesenian', grup: 'budaya', info: 'Menjelang panen', harga: 50000, foto: 'wiwitan', musim: PANEN, musimTeks: ['Menjelang panen', 'Wiwitan digelar di Februari–Maret dan Juli. Di bulan lain tanggalnya belum dibuka.'],
    lead: ['Syukuran warga di tepi sawah,', 'sebelum padi pertama dipanen.'], jadwal: 'Menjelang panen (Feb–Mar & Jul)', lokasi: 'Sawah warga, Desa Sogan, Wates', paket: 'a', terkait: ['panen-raya', 'jamasan-gongso', 'kesenian-tradisional'], galeri: ['wiwitan', 'panen', 'lanskap'] },
  { slug: 'jamasan-gongso', nama: 'Jamasan gongso', judul: ['Jamasan', 'Gongso'], kat: 'Budaya & Kesenian', grup: 'budaya', info: 'Sesuai kalender adat', harga: 35000, foto: 'jamasan',
    lead: ['Merawat gamelan desa', 'dengan tata cara yang masih dijaga.'], jadwal: 'Sesuai kalender adat', lokasi: 'Pendopo Desa Sogan', paket: 'd', terkait: ['kesenian-tradisional', 'wiwitan', 'anyaman-janur'], galeri: ['jamasan', 'kesenian', 'wiwitan'] },
  { slug: 'kesenian-tradisional', nama: 'Kesenian tradisional', judul: ['Kesenian', 'Tradisional'], kat: 'Budaya & Kesenian', grup: 'budaya', info: 'Sesuai jadwal kegiatan', harga: 40000, foto: 'kesenian',
    lead: ['Gamelan dan tari di pendopo,', 'dimainkan warga sendiri.'], jadwal: 'Sesuai jadwal kegiatan', lokasi: 'Pendopo Desa Sogan', paket: 'd', terkait: ['jamasan-gongso', 'wiwitan', 'membatik'], galeri: ['kesenian', 'jamasan', 'wiwitan'] },
  { slug: 'anyaman-janur', nama: 'Anyaman janur', judul: ['Anyaman', 'Janur'], kat: 'Kerajinan', grup: 'kerajinan', info: 'Bisa langsung dicoba', harga: 45000, foto: 'janur',
    lead: ['Belajar melipat daun kelapa muda', 'sampai jadi ketupat hias.'], jadwal: 'Bisa langsung dicoba', lokasi: 'Desa Sogan, Wates', paket: 'd', terkait: ['membatik', 'dakon', 'kesenian-tradisional'], galeri: ['janur', 'batik', 'oleh-oleh'] },
  { slug: 'membatik', nama: 'Membatik', judul: ['', 'Membatik'], kat: 'Kerajinan', grup: 'kerajinan sekolah', info: 'Bisa langsung dicoba', harga: 75000, foto: 'batik',
    lead: ['Mencanting motif daun dan padi', 'bersama ibu-ibu Sogan.'], jadwal: 'Bisa langsung dicoba', lokasi: 'Galeri batik, Desa Sogan', paket: 'd', terkait: ['anyaman-janur', 'kesenian-tradisional', 'dakon'], galeri: ['batik', 'janur', 'oleh-oleh'] },
  { slug: 'egrang', nama: 'Egrang', judul: ['', 'Egrang'], kat: 'Dolanan', grup: 'dolanan', info: 'Dolanan di halaman desa', harga: 35000, foto: 'egrang',
    lead: ['Belajar berjalan di atas bambu,', 'jatuh lalu tertawa bareng.'], lokasi: 'Halaman desa, Sogan, Wates', paket: 'b', terkait: ['dakon', 'gogoh-iwak', 'outbound'], galeri: ['egrang', 'dakon', 'outbound'] },
  { slug: 'dakon', nama: 'Dakon', judul: ['', 'Dakon'], kat: 'Dolanan', grup: 'dolanan', info: 'Dolanan di halaman desa', harga: 35000, foto: 'dakon',
    lead: ['Main dakon di teras,', 'adu hitung dengan warga.'], lokasi: 'Halaman desa, Sogan, Wates', paket: 'b', terkait: ['egrang', 'anyaman-janur', 'gogoh-iwak'], galeri: ['dakon', 'egrang', 'gogoh'] },
  { slug: 'outbound', nama: 'Outbound', judul: ['', 'Outbound'], kat: 'Dolanan', grup: 'dolanan', info: 'Untuk rombongan', harga: 60000, foto: 'outbound',
    lead: ['Permainan tim untuk rombongan', 'di tepi embung.'], lokasi: 'Tepi embung & lapangan desa', bawa: 'Kaus ganti, topi, botol minum', paket: 'g', terkait: ['egrang', 'gogoh-iwak', 'dakon'], galeri: ['outbound', 'embung', 'gazebo'] },
]

const FAS_UMUM = [
  ['p3k', 'Kotak P3K & petugas siaga', 'Di setiap sesi kegiatan.'],
  ['pemandu', 'Pemandu warga', 'Mendampingi dari datang sampai pulang.'],
  ['tetes', 'Toilet & mushola', 'Di balai desa, dekat parkir bus.'],
  ['bus', 'Parkir bus & mobil', 'Muat bus besar, gratis untuk rombongan.'],
  ['kamera', 'Dokumentasi foto', 'Dikirim lewat WhatsApp setelah kunjungan.'],
  ['perisai', 'Kegiatan diawasi', 'Area sawah dan kolam dicek pemandu sebelum mulai.'],
]
export const FAS_KEGIATAN = [
  ['p3k', 'Kotak P3K & petugas siaga', 'Selama kegiatan berlangsung.'],
  ['pemandu', 'Pemandu warga', 'Mendampingi dan memberi contoh dulu.'],
  ['tetes', 'Tempat bilas', 'Bilas lumpur di balai desa setelah selesai.'],
  ['topi', 'Alat disiapkan', 'Tinggal datang dengan baju yang nyaman.'],
  ['bus', 'Parkir bus & mobil', 'Gratis untuk rombongan.'],
  ['kamera', 'Dokumentasi foto', 'Dikirim lewat WhatsApp setelah kegiatan.'],
]
const DP = 'DP 50% via transfer/QRIS, sisa di lokasi'
const k = (slug) => ({ jenis: 'kegiatan', slug })

export const PAKET = [
  { k: 'a', slug: 'sehari-menjadi-petani', nama: 'Sehari Menjadi Petani', judul: ['Sehari Menjadi', 'Petani'], foto: 'tanam', hero: 'panen', desc: 'Membajak sawah, menanam padi, mengenal proses panen, dan tradisi wiwitan.', singkat: 'Membajak, menanam padi, mengenal panen, dan tradisi wiwitan.', cocok: 'Sekolah · keluarga · rombongan', cocokSingkat: 'Sekolah & rombongan', grup: 'sekolah keluarga rombongan', harga: 95000, min: 10, maks: 40, musim: NOV_DES_APR, musimTeks: ['Ikut musim tanam', 'Paket ini mengikuti musim tanam (Nov–Des & Apr). Di bulan lain tanggalnya belum dibuka.'],
    lead: ['Sehari ikut ritme petani Sogan,', 'dari sawah sampai wiwitan.'], isiJudul: 'Isi paket ini · 4 kegiatan', isi: [k('membajak-sawah'), k('menanam-padi'), k('panen-raya'), k('wiwitan')], fas: FAS_UMUM,
    termasuk: 'Termasuk pemandu, caping, alat, wedang & jajan pasar tradisional khas.', info: [['Jadwal', 'Musim tanam (Nov–Des & Apr), 08.00–12.00'], ['Durasi', '4 jam'], ['Kapasitas', '10–40 orang'], ['Lokasi', 'Sawah warga, Desa Sogan, Wates'], ['Narahubung', 'Pokdarwis Sogan via WhatsApp'], ['Bawa', 'Pakaian yang boleh kotor, topi'], ['Pembayaran', DP]], jam: '08.00–12.00', proposal: true, terkait: ['b', 'c', 'd'], galeri: ['panen', 'bajak', 'tanam', 'wiwitan'] },
  { k: 'b', slug: 'dolan-tradisional', nama: 'Dolan Tradisional', judul: ['Dolan', 'Tradisional'], foto: 'dakon', hero: 'egrang', desc: 'Egrang, dakon, dan dolanan lain yang tersedia; bisa ditambah gogoh iwak atau outbound.', singkat: 'Egrang, dakon, dan dolanan lain bersama warga.', cocok: 'Sekolah · keluarga · rombongan', cocokSingkat: 'Keluarga & sekolah', grup: 'sekolah keluarga rombongan', harga: 65000, min: 10, maks: 60,
    lead: ['Egrang, dakon, dan dolanan desa,', 'dipandu warga yang masih memainkannya.'], isiJudul: 'Isi paket ini · 2 kegiatan, 2 pilihan', isi: [k('egrang'), k('dakon'), { ...k('gogoh-iwak'), catatan: 'Pilihan, gratis' }, { ...k('outbound'), catatan: 'Pilihan · + Rp 60.000 per orang' }], fas: FAS_UMUM, tambah: [{ nama: 'Gogoh iwak', harga: 0 }, { nama: 'Outbound', harga: 60000 }],
    termasuk: 'Termasuk pemandu dan alat dolanan.', info: [['Jadwal', 'Setiap hari, jam menyesuaikan'], ['Kapasitas', '10–60 orang'], ['Lokasi', 'Halaman desa, Sogan, Wates'], ['Narahubung', 'Pokdarwis Sogan via WhatsApp'], ['Pembayaran', DP]], terkait: ['a', 'd', 'g'], galeri: ['egrang', 'dakon', 'gogoh', 'outbound'] },
  { k: 'c', slug: 'jelajah-rasa-sogan', nama: 'Jelajah Rasa Sogan', judul: ['Jelajah Rasa', 'Sogan'], foto: 'empon', hero: 'gudeg', desc: 'Kuliner tradisional, jajanan pasar, dan meracik minuman empon-empon.', singkat: 'Kuliner tradisional, jajanan pasar, dan meracik empon-empon.', cocok: 'Pengunjung umum · rombongan', cocokSingkat: 'Umum & rombongan', grup: 'keluarga rombongan', harga: 85000, min: 5, maks: 40,
    lead: ['Mencicipi dapur warga Sogan,', 'lalu meracik minumanmu sendiri.'], isiJudul: 'Yang kamu cicipi dan coba', isi: [{ jenis: 'kuliner', slug: 'gudeg-sogan' }, { jenis: 'kuliner', slug: 'cenil' }, { jenis: 'kuliner', slug: 'klepon' }, { jenis: 'kuliner', slug: 'racikan-empon-empon' }], fas: FAS_UMUM,
    termasuk: 'Termasuk pemandu dan sajian dari dapur warga.', info: [['Jadwal', 'Mengikuti dapur warga, 07.00–14.00'], ['Lokasi', 'Dapur warga, Desa Sogan, Wates'], ['Narahubung', 'Pokdarwis Sogan via WhatsApp'], ['Pembayaran', DP]], terkait: ['a', 'b', 'd'], galeri: ['gudeg', 'empon', 'cenil', 'klepon'] },
  { k: 'd', slug: 'belajar-budaya-kerajinan', nama: 'Belajar Budaya & Kerajinan', judul: ['Belajar Budaya', '& Kerajinan'], foto: 'batik', hero: 'batik', desc: 'Anyaman janur, batik, tradisi wiwitan, dan kesenian tradisional.', singkat: 'Anyaman janur, batik, tradisi wiwitan, dan kesenian.', cocok: 'Sekolah · komunitas · peminat budaya', cocokSingkat: 'Sekolah & komunitas', grup: 'sekolah komunitas', harga: 110000, min: 5, maks: 40,
    lead: ['Menganyam, membatik, dan mendengar gamelan', 'langsung dari yang menjaganya.'], isiJudul: 'Isi paket ini · 4 kegiatan', isi: [k('anyaman-janur'), k('membatik'), k('wiwitan'), k('kesenian-tradisional')], fas: FAS_UMUM,
    termasuk: 'Termasuk pemandu, bahan, dan alat.', info: [['Jadwal', 'Tradisi dan kesenian mengikuti jadwal desa'], ['Lokasi', 'Pendopo & galeri batik, Desa Sogan'], ['Narahubung', 'Pokdarwis Sogan via WhatsApp'], ['Pembayaran', DP]], terkait: ['a', 'b', 'c'], galeri: ['batik', 'janur', 'wiwitan', 'kesenian'] },
  { k: 'e', slug: 'menginap-menyatu-dengan-desa', nama: 'Menginap & Menyatu dengan Desa', judul: ['Menginap & Menyatu', 'dengan Desa'], foto: 'omah-sawah', hero: 'joglo', desc: 'Homestay warga plus aktivitas pertanian, tradisi, atau minuman tradisional sesuai jadwal.', singkat: 'Homestay warga plus kegiatan desa sesuai jadwal.', cocok: 'Keluarga · rombongan', cocokSingkat: 'Keluarga & rombongan', grup: 'keluarga rombongan', harga: 350000, min: 1, maks: 21,
    lead: ['Tidur di rumah warga,', 'bangun, lalu ikut hari mereka.'], isiJudul: 'Yang bisa kamu jalani', isi: [{ jenis: 'homestay', slug: 'omah-joglo' }, k('menanam-padi'), k('kesenian-tradisional'), { jenis: 'kuliner', slug: 'racikan-empon-empon' }], fas: FAS_UMUM,
    termasuk: 'Termasuk homestay, 3× makan, dan pemandu.', info: [['Jadwal', 'Kegiatan mengikuti jadwal desa'], ['Check-in', '14.00 · check-out 11.00'], ['Lokasi', 'Homestay warga, Desa Sogan, Wates'], ['Narahubung', 'Pokdarwis Sogan via WhatsApp'], ['Pembayaran', DP]], terkait: ['a', 'c', 'd'], galeri: ['joglo', 'omah-sawah', 'tanam', 'kesenian'] },
  { k: 'f', slug: 'singgah-dari-yia', nama: 'Singgah dari YIA', judul: ['Singgah dari', 'YIA'], foto: 'embung', hero: 'gazebo', desc: 'Kopi di gazebo, jalan dipandu, mancing 1 jam, titip koper.', singkat: 'Kopi di gazebo, jalan dipandu, mancing 1 jam, titip koper.', cocok: 'Transit YIA · 1–6 orang · 3 jam', cocokSingkat: 'Transit YIA', grup: 'keluarga', embung: true, harga: 145000, min: 1, maks: 6,
    lead: ['Mampir sebelum terbang: ngopi di tepi embung,', 'jalan pelan keliling sawah, lalu mancing satu jam.'], isiJudul: 'Isi paket ini · 4 kegiatan', isi: [{ foto: 'gazebo', kat: 'Tepi embung', nama: 'Ngopi di gazebo', info: 'Kopi & jajan pasar · 30 menit' }, { foto: 'jogging', kat: 'Tepi embung', nama: 'Jalan dipandu', info: 'Keliling embung & sawah · 45 menit' }, { foto: 'mancing', kat: 'Tepi embung', nama: 'Mancing 1 jam', info: 'Alat & umpan disiapkan · mulai 10.00' }, { foto: 'angkringan', kat: 'Layanan', nama: 'Titip koper', info: 'Di posko, dijaga warga' }],
    fas: [['p3k', 'Pelampung & P3K', 'Petugas siaga di area mancing.'], ['pemandu', 'Pemandu warga', 'Mendampingi dari datang sampai berangkat.'], ['tetes', 'Toilet & mushola', 'Di posko embung.'], ['mobil', 'Parkir mobil', 'Lapangan desa atau dekat embung.'], ['kamera', 'Dokumentasi foto', 'Dikirim lewat WhatsApp sebelum kamu terbang.'], ['pesawat', 'Jam pesawat dipantau', 'Pemandu mengingatkan jam berangkat ke YIA.']],
    termasuk: 'Termasuk kopi, pemandu, alat pancing, dan titip koper.', info: [['Jadwal', 'Setiap hari, 08.30–11.30'], ['Durasi', '3 jam'], ['Kapasitas', '1–6 orang'], ['Lokasi', 'Tepi embung · 10 menit dari YIA'], ['Narahubung', 'Pokdarwis Sogan via WhatsApp'], ['Bawa', 'Cukup koper, sisanya kami siapkan'], ['Pembayaran', DP]], jam: '08.30–11.30', terkait: ['g', 'h', 'a'], galeri: ['gazebo', 'jogging', 'mancing', 'angkringan'] },
  { k: 'g', slug: 'gathering-sehari-penuh', nama: 'Gathering Sehari Penuh', judul: ['Gathering Sehari', 'Penuh'], foto: 'outbound', hero: 'outbound', desc: 'Outbound, dolanan tradisional, makan siang ndeso, 2× coffee break.', singkat: 'Outbound, dolanan, makan siang ndeso, 2× coffee break.', cocok: 'Kantor · komunitas · 20–150 orang', cocokSingkat: 'Kantor & komunitas', grup: 'rombongan komunitas', embung: true, harga: 132500, min: 20, maks: 150,
    lead: ['Sehari penuh untuk kantor atau komunitas:', 'outbound, dolanan, dan makan siang ndeso di tepi embung.'], isiJudul: 'Isi paket ini · 4 kegiatan', isi: [{ foto: 'outbound', kat: 'Tepi embung', nama: 'Outbound tepi embung', info: 'Tim kecil, dipandu warga · 2 jam' }, { foto: 'egrang', kat: 'Dolanan', nama: 'Lomba dolanan', info: 'Egrang, dakon, bakiak · 1 jam' }, { foto: 'gudeg', kat: 'Kuliner', nama: 'Makan siang ndeso', info: 'Masakan dapur warga' }, { foto: 'uwuh', kat: 'Kuliner', nama: '2× coffee break', info: 'Wedang uwuh & jajan pasar' }],
    fas: [FAS_UMUM[0], ['pemandu', 'Pemandu warga', 'Satu pemandu untuk tiap 15 orang.'], FAS_UMUM[2], FAS_UMUM[3], ['kamera', 'Dokumentasi foto', 'Dikirim lewat WhatsApp setelah acara.'], ['perisai', 'Kegiatan diawasi', 'Area outbound dicek sebelum mulai.']],
    termasuk: 'Termasuk pemandu, alat outbound, makan siang, dan 2× coffee break.', info: [['Jadwal', 'Setiap hari, 08.00–15.00'], ['Durasi', '7 jam'], ['Kapasitas', '20–150 orang'], ['Lokasi', 'Tepi embung & lapangan desa'], ['Narahubung', 'Pokdarwis Sogan via WhatsApp'], ['Bawa', 'Kaus ganti, topi, botol minum'], ['Pembayaran', DP]], jam: '08.00–15.00', proposal: true, terkait: ['f', 'h', 'd'], galeri: ['outbound', 'egrang', 'gudeg', 'uwuh'] },
  { k: 'h', slug: 'sewa-panggung-gazebo', nama: 'Sewa Panggung & Gazebo', judul: ['Sewa Panggung', '& Gazebo'], foto: 'gazebo', hero: 'embung', desc: 'Panggung atau gazebo utama, sound system, dan listrik.', singkat: 'Panggung atau gazebo utama, sound system, dan listrik.', cocok: 'Acara komunitas · maks. 120 orang', cocokSingkat: 'Acara komunitas', grup: 'komunitas', embung: true, harga: 750000, satuan: '½ hari', min: 1, maks: 120, sesi: ['Pagi 07.00–12.00', 'Sore 15.00–21.00'],
    lead: ['Panggung dan gazebo utama di tepi embung untuk acara komunitas,', 'lengkap dengan sound system dan listrik.'], isiJudul: 'Yang kamu dapat · 4 fasilitas', isi: [{ foto: 'kesenian', kat: 'Tempat', nama: 'Panggung utama', info: '6 × 4 m, menghadap embung' }, { foto: 'gazebo', kat: 'Tempat', nama: 'Gazebo utama', info: 'Muat 40 orang duduk' }, { foto: 'jamasan', kat: 'Peralatan', nama: 'Sound system', info: '2 speaker, 2 mic, operator warga' }, { foto: 'angkringan', kat: 'Peralatan', nama: 'Listrik & lampu', info: 'Menyala sampai 21.00' }],
    fas: [['p3k', 'Kotak P3K & petugas siaga', 'Selama acara berlangsung.'], ['pemandu', 'Petugas lapangan', 'Membantu tata kursi dan parkir.'], ['tetes', 'Toilet & mushola', 'Di posko embung.'], ['bus', 'Parkir bus & mobil', 'Lapangan desa, dijaga warga.'], ['kamera', 'Dokumentasi foto', 'Bisa ditambah, tanya pengelola.'], ['jam', 'Selesai sebelum 21.00', 'Menghormati jam tenang warga sekitar.']],
    termasuk: 'Termasuk panggung atau gazebo, sound system, listrik, dan petugas.', info: [['Sesi', 'Pagi 07.00–12.00 · sore 15.00–21.00'], ['Durasi', '½ hari per sesi'], ['Kapasitas', 'Maks. 120 orang'], ['Lokasi', 'Tepi embung, Desa Sogan'], ['Narahubung', 'Pokdarwis Sogan via WhatsApp'], ['Konsumsi', 'Pesan dari dapur warga, min. H-1'], ['Pembayaran', 'DP 50% via transfer/QRIS, sisa di hari acara']], terkait: ['f', 'g', 'c'], galeri: ['embung', 'gazebo', 'kesenian', 'angkringan'] },
]

export const KULINER = [
  { slug: 'gudeg-sogan', nama: 'Gudeg Sogan', judul: ['Gudeg', 'Sogan'], grup: 'makanan', kat: 'Makanan', harga: 25000, satuan: 'per porsi', oleh: 'Dapur Bu Sri', foto: 'gudeg', galeri: ['gudeg', 'empon', 'benguk', 'uwuh'],
    lead: ['Nangka muda dimasak semalam dengan gula jawa dan santan,', 'disajikan pagi hari.'], langkah: ['Nasi, gudeg, krecek, dan telur pindang.', 'Dimasak di dapur warga sejak subuh.', 'Makan di tempat atau dibawa pulang dalam besek.'], porsi: '1 porsi lengkap', masak: 'Bu Sri Lestari', bawa: 'Bisa, dikemas besek', terkait: ['tempe-benguk', 'cenil', 'wedang-uwuh'] },
  { slug: 'geblek', nama: 'Geblek', judul: ['', 'Geblek'], grup: 'makanan', kat: 'Makanan', harga: 10000, satuan: '5 buah', oleh: 'Geblek Bu Painem', foto: 'geblek', galeri: ['geblek', 'benguk', 'gudeg'], lead: ['Camilan kenyal khas Kulon Progo,', 'digoreng hangat oleh Bu Painem.'], porsi: '5 buah', terkait: ['tempe-benguk', 'gudeg-sogan', 'beras-kencur'] },
  { slug: 'tempe-benguk', nama: 'Tempe benguk', judul: ['Tempe', 'Benguk'], grup: 'makanan', kat: 'Makanan', harga: 12000, satuan: 'per porsi', oleh: 'Benguk Pak Slamet', foto: 'benguk', galeri: ['benguk', 'geblek', 'gudeg'], lead: ['Tempe dari koro benguk,', 'teman setia geblek hangat.'], porsi: '1 porsi', terkait: ['geblek', 'gudeg-sogan', 'wedang-uwuh'] },
  { slug: 'cenil', nama: 'Cenil', judul: ['', 'Cenil'], grup: 'jajanan', kat: 'Jajanan pasar', harga: 8000, satuan: 'per pincuk', oleh: 'Jajan Bu Tumini', foto: 'cenil', galeri: ['cenil', 'klepon', 'getuk'], lead: ['Kenyal, warna-warni, dan berbalut kelapa,', 'disajikan dalam pincuk daun.'], porsi: '1 pincuk', terkait: ['klepon', 'getuk', 'beras-kencur'] },
  { slug: 'klepon', nama: 'Klepon', judul: ['', 'Klepon'], grup: 'jajanan', kat: 'Jajanan pasar', harga: 8000, satuan: '5 buah', oleh: 'Jajan Bu Tumini', foto: 'klepon', galeri: ['klepon', 'cenil', 'getuk'], lead: ['Bola hijau berisi gula jawa cair,', 'dimakan sekali suap.'], porsi: '5 buah', terkait: ['cenil', 'getuk', 'wedang-uwuh'] },
  { slug: 'getuk', nama: 'Getuk', judul: ['', 'Getuk'], grup: 'jajanan', kat: 'Jajanan pasar', harga: 8000, satuan: 'per porsi', oleh: 'Jajan Bu Tumini', foto: 'getuk', galeri: ['getuk', 'klepon', 'cenil'], lead: ['Singkong tumbuk manis', 'dengan taburan kelapa parut.'], porsi: '1 porsi', terkait: ['klepon', 'cenil', 'beras-kencur'] },
  { slug: 'wedang-uwuh', nama: 'Wedang uwuh', judul: ['Wedang', 'Uwuh'], grup: 'minuman', kat: 'Minuman', harga: 10000, satuan: 'per gelas', oleh: 'UMKM Rempah Sogan', foto: 'uwuh', galeri: ['uwuh', 'empon', 'beras-kencur'], lead: ['Minuman rempah berwarna merah,', 'paling pas diminum selagi hangat.'], porsi: '1 gelas', terkait: ['beras-kencur', 'racikan-empon-empon', 'klepon'] },
  { slug: 'beras-kencur', nama: 'Beras kencur', judul: ['Beras', 'Kencur'], grup: 'minuman', kat: 'Minuman', harga: 8000, satuan: 'per botol', oleh: 'Jamu Mbok Sarni', foto: 'beras-kencur', galeri: ['beras-kencur', 'uwuh', 'empon'], lead: ['Jamu manis segar', 'dari dapur Mbok Sarni.'], porsi: '1 botol', terkait: ['wedang-uwuh', 'racikan-empon-empon', 'getuk'] },
  { slug: 'racikan-empon-empon', nama: 'Racikan empon-empon', judul: ['Racikan', 'Empon-empon'], grup: 'minuman', kat: 'Minuman', harga: 15000, satuan: 'per gelas', oleh: 'UMKM Rempah Sogan', foto: 'empon', galeri: ['empon', 'uwuh', 'beras-kencur'], lead: ['Kunyit, jahe, kencur, dan serai dari kebun warga,', 'diracik bersama di dapur desa.'], porsi: '1 gelas', terkait: ['wedang-uwuh', 'beras-kencur', 'cenil'] },
]

export const HOMESTAY = [
  { slug: 'omah-joglo', nama: 'Omah Joglo Pak Darmo', judul: ['Omah Joglo', 'Pak Darmo'], kamar: 2, maks: 6, grup: 'berdua keluarga rombongan', harga: 250000, foto: 'joglo', galeri: ['joglo', 'limasan', 'kebun', 'lanskap'], tuan: 'Pak Darmo & Bu Sumi',
    lead: ['Joglo kayu milik keluarga Pak Darmo,', 'dua menit jalan ke pematang.'], langkah: ['Dua kamar, masing-masing kasur double dan kipas angin.', 'Kamar mandi dalam dengan air panas.', 'Sarapan nasi, sayur, dan teh hangat di pendopo.'], termasuk: 'Termasuk sarapan untuk 2 orang', kamarTeks: '2 kamar, kasur double', lokasi: 'Desa Sogan, 2 menit ke sawah', siaga: 'Pak Darmo & Bu Sumi tinggal satu rumah.' },
  { slug: 'omah-sawah', nama: 'Omah Sawah Bu Ratmi', judul: ['Omah Sawah', 'Bu Ratmi'], kamar: 3, maks: 8, grup: 'berdua keluarga rombongan', harga: 225000, foto: 'omah-sawah', galeri: ['omah-sawah', 'tanam', 'lanskap'], tuan: 'Bu Ratmi', lead: ['Tiga kamar dengan jendela', 'yang langsung menghadap sawah.'] },
  { slug: 'omah-limasan', nama: 'Omah Limasan Pak Harjo', judul: ['Omah Limasan', 'Pak Harjo'], kamar: 2, maks: 4, grup: 'berdua keluarga', harga: 200000, foto: 'limasan', galeri: ['limasan', 'kebun', 'lanskap'], tuan: 'Pak Harjo', lead: ['Rumah limasan berdinding kayu,', 'tenang untuk keluarga kecil.'] },
  { slug: 'omah-kebun', nama: 'Omah Kebun Bu Wartini', judul: ['Omah Kebun', 'Bu Wartini'], kamar: 1, maks: 3, grup: 'berdua', harga: 175000, foto: 'kebun', galeri: ['kebun', 'joglo', 'lanskap'], tuan: 'Bu Wartini', lead: ['Satu kamar dengan teras lebar', 'di tengah kebun.'] },
]

export const PRODUK = [
  { slug: 'ketupat-janur-hias', nama: 'Ketupat janur hias', judul: ['Ketupat', 'Janur Hias'], oleh: 'Kelompok Janur Sogan', harga: 15000, satuan: 'per set', kat: 'Kerajinan', grup: 'kerajinan', foto: 'janur', lead: ['Dianyam tangan dari janur segar', 'oleh Kelompok Janur Sogan.'], coba: 'anyaman-janur' },
  { slug: 'batik-tulis-motif-sogan', nama: 'Batik tulis motif Sogan', judul: ['Batik Tulis', 'Motif Sogan'], oleh: 'Batik Sekar Sogan', harga: 350000, satuan: 'kain 2 m', kat: 'Batik', grup: 'batik', foto: 'batik', galeri: ['batik', 'janur', 'oleh-oleh'], per: 'kain', coba: 'membatik',
    lead: ['Dibatik tangan oleh ibu-ibu Sogan,', 'motifnya diambil dari daun dan bulir padi.'], langkah: ['Pola digambar dengan pensil di atas kain.', 'Dicanting malam panas, garis demi garis.', 'Dicelup warna alam, lalu dilorod dan dijemur.'], info: [['Ukuran', '2 × 1,15 m, katun primisima'], ['Pengerjaan', '± 10 hari per kain'], ['Ambil di', 'Galeri batik, Desa Sogan'], ['Pembuat', 'Batik Sekar Sogan · Bu Wahyuni']] },
  { slug: 'paket-oleh-oleh-sogan', nama: 'Paket oleh-oleh Sogan', judul: ['Paket Oleh-oleh', 'Sogan'], oleh: 'Koperasi Pokdarwis Sogan', harga: 75000, satuan: 'per paket', kat: 'Suvenir', grup: 'suvenir', foto: 'oleh-oleh', lead: ['Rasa dan kerajinan warga', 'dalam satu paket bawa pulang.'] },
  { slug: 'wedang-uwuh-siap-seduh', nama: 'Wedang uwuh siap seduh', judul: ['Wedang Uwuh', 'Siap Seduh'], oleh: 'UMKM Rempah Sogan', harga: 25000, satuan: '5 sachet', kat: 'Olahan pangan', grup: 'olahan', foto: 'uwuh', lead: ['Rempah kering dari kebun warga,', 'tinggal seduh air panas.'] },
  { slug: 'beras-kencur-botol', nama: 'Beras kencur botol', judul: ['Beras Kencur', 'Botol'], oleh: 'Jamu Mbok Sarni', harga: 12000, satuan: '250 ml', kat: 'Olahan pangan', grup: 'olahan', foto: 'beras-kencur', lead: ['Jamu Mbok Sarni', 'dalam botol siap bawa.'] },
  { slug: 'empon-empon-kering', nama: 'Empon-empon kering', judul: ['Empon-empon', 'Kering'], oleh: 'UMKM Rempah Sogan', harga: 30000, satuan: '200 g', kat: 'Olahan pangan', grup: 'olahan', foto: 'empon', lead: ['Bekal meracik wedang', 'di dapur rumahmu.'] },
  { slug: 'geblek-beku', nama: 'Geblek beku', judul: ['Geblek', 'Beku'], oleh: 'Geblek Bu Painem', harga: 20000, satuan: 'isi 10', kat: 'Olahan pangan', grup: 'olahan', foto: 'geblek', lead: ['Geblek Bu Painem,', 'tinggal goreng di rumah.'] },
  { slug: 'keripik-tempe-benguk', nama: 'Keripik tempe benguk', judul: ['Keripik', 'Tempe Benguk'], oleh: 'Benguk Pak Slamet', harga: 18000, satuan: '150 g', kat: 'Olahan pangan', grup: 'olahan', foto: 'benguk', lead: ['Tempe benguk diiris tipis', 'dan digoreng renyah.'] },
]
export const UMKM = [['Batik Sekar Sogan', 'Batik tulis & cap · Bu Wahyuni'], ['Kelompok Janur Sogan', 'Anyaman janur · Bu Tinah'], ['UMKM Rempah Sogan', 'Wedang uwuh, empon-empon kering'], ['Jamu Mbok Sarni', 'Beras kencur, kunyit asam'], ['Geblek Bu Painem', 'Geblek beku & matang'], ['Benguk Pak Slamet', 'Keripik & tempe benguk']]

// ulang: hari dalam minggu (0 = Minggu) untuk agenda rutin; tanggalnya digeser otomatis di peramban
export const AGENDA = [
  { slug: 'lomba-pancing-mingguan', nama: 'Lomba pancing mingguan', judul: ['Lomba Pancing', 'Mingguan'], tgl: '2026-12-27', ulang: 0, sub: 'Tepi embung · 06.30–10.00 · setiap Minggu', jam: '06.30–10.00', tempat: 'Tepi embung', harga: 25000, per: 'peserta', aksi: 'Daftar', foto: 'mancing', lead: ['Tiap Minggu pagi di tepi embung,', 'terbuka untuk umum dan pemancing lokal.'], panitia: 'Pokdarwis Sogan Sumringah', catatan: 'Daftar paling lambat Sabtu 17.00' },
  { slug: 'gogoh-iwak-bareng-warga', nama: 'Gogoh iwak bareng warga', judul: ['Gogoh Iwak', 'Bareng Warga'], tgl: '2026-12-27', sub: 'Kolam warga · 08.00–10.00', jam: '08.00–10.00', tempat: 'Kolam warga', harga: 35000, per: 'orang', aksi: 'Ikut', foto: 'gogoh', lead: ['Turun ke kolam, tangkap ikan pakai tangan,', 'lalu bilas bareng-bareng.'], bawa: 'Pakaian yang boleh kotor' },
  { slug: 'latihan-gamelan-terbuka', nama: 'Latihan gamelan terbuka', judul: ['Latihan Gamelan', 'Terbuka'], tgl: '2027-01-07', ulang: 4, sub: 'Pendopo Desa Sogan · 19.30–21.30 · setiap Kamis', jam: '19.30–21.30', tempat: 'Pendopo Desa Sogan', harga: 0, aksi: 'Lihat', foto: 'kesenian', lead: ['Kamis malam di pendopo,', 'siapa saja boleh duduk dan mendengar.'] },
  { slug: 'festival-dolanan-tradisional', nama: 'Festival Dolanan Tradisional', judul: ['Festival Dolanan', 'Tradisional'], tgl: '2027-01-09', sub: 'Lapangan Desa Sogan · 08.00–12.00', jam: '08.00–12.00', tempat: 'Lapangan Desa Sogan', harga: 0, aksi: 'Daftar', foto: 'egrang', fotoCatatan: 'Foto tahun lalu', lead: ['Setengah hari egrang, dakon, dan bakiak di lapangan desa,', 'dipandu anak muda Sogan.'], langkah: ['08.00 · Pembukaan dan pembagian kelompok.', '08.30 · Lomba egrang, dakon, dan bakiak.', '11.30 · Pengumuman pemenang dan makan bersama.'], panitia: 'Karang Taruna Sogan', untuk: 'Anak 7–15 tahun & keluarga', bawa: 'Topi dan botol minum', catatan: 'Daftar dulu, kuota 120 peserta', kuota: 120 },
  { slug: 'pasar-senja-festival-budaya', nama: 'Pasar Senja & Festival Budaya', judul: ['Pasar Senja &', 'Festival Budaya'], tgl: '2027-02-13', akhir: '2027-02-14', sub: 'Tepi embung · 15.00–21.00 · UMKM, kesenian, kuliner', jam: '15.00–21.00', tempat: 'Tepi embung', harga: 5000, per: 'orang', aksi: 'Lihat', foto: 'angkringan', lead: ['Dua sore di tepi embung', 'dengan UMKM, kesenian, dan kuliner warga.'] },
  { slug: 'wiwitan-massal', nama: 'Wiwitan massal', judul: ['Wiwitan', 'Massal'], tgl: '2027-02-14', sub: 'Sawah warga · 07.00–09.00', jam: '07.00–09.00', tempat: 'Sawah warga', harga: 0, aksi: 'Ikut', foto: 'wiwitan', lead: ['Syukuran bersama sebelum panen,', 'duduk melingkar di tepi sawah.'] },
  { slug: 'panen-raya-bersama', nama: 'Panen raya bersama', judul: ['Panen Raya', 'Bersama'], tgl: '2027-03-06', sub: 'Sawah warga · 07.00–11.00', jam: '07.00–11.00', tempat: 'Sawah warga', harga: 45000, per: 'orang', aksi: 'Ikut', foto: 'panen', lead: ['Memotong padi bareng warga', 'saat sawah sudah menguning.'], bawa: 'Pakaian yang boleh kotor, topi' },
  { slug: 'jamasan-gongso', nama: 'Jamasan gongso', judul: ['Jamasan', 'Gongso'], tgl: '2027-04-10', sub: 'Pendopo desa · 19.00–21.00', jam: '19.00–21.00', tempat: 'Pendopo desa', harga: 0, aksi: 'Ikut', foto: 'jamasan', lead: ['Malam membersihkan gamelan desa,', 'pelan dan penuh hormat.'] },
]
// Kabar tanpa artikel lengkap di desain diarahkan ke halaman yang dibicarakannya.
export const KABAR = [
  { topik: 'Pertanian', tgl: '15 Des 2026', judul: 'Tanam serentak dimulai, warga membajak bersama', foto: 'bajak', href: '/informasi/tanam-serentak-dimulai', meta: '3 menit baca', kutip: 'Puluhan warga turun ke sawah sejak subuh. Tamu yang datang minggu ini bisa ikut membajak bersama kerbau.' },
  { topik: 'Pengumuman', tgl: '10 Des 2026', judul: 'Pendaftaran Festival Dolanan Tradisional 9 Januari dibuka', foto: 'egrang', href: '/informasi/festival-dolanan-tradisional', meta: 'Lihat acaranya' },
  { topik: 'Kuliner', tgl: '5 Des 2026', judul: 'Dapur warga kini menerima pesanan rombongan H-1', foto: 'gudeg', href: '/kuliner', meta: 'Lihat menu dapur warga' },
  { topik: 'Homestay', tgl: '28 Nov 2026', judul: 'Omah Kebun Bu Wartini mulai menerima tamu', foto: 'kebun', href: '/homestay/omah-kebun', meta: 'Lihat rumahnya' },
  { topik: 'Budaya', tgl: '20 Nov 2026', judul: 'Gamelan pendopo kembali latihan tiap Kamis malam', foto: 'kesenian', href: '/informasi/latihan-gamelan-terbuka', meta: 'Lihat jadwalnya' },
  { topik: 'Budaya', tgl: '12 Nov 2026', judul: 'Batik Sekar Sogan rampungkan motif padi baru', foto: 'batik', href: '/produk/batik-tulis-motif-sogan', meta: 'Lihat batiknya' },
  { topik: 'Pertanian', tgl: '2 Nov 2026', judul: 'Kelas sawah untuk sekolah kembali dibuka', foto: 'kelas-sawah', href: '/wisata/kegiatan?untuk=sekolah', meta: 'Lihat kegiatannya' },
]

export const GALERI = [
  [
    { foto: 'bajak', judul: 'Membajak di awal musim', kat: 'Pertanian', tgl: 'Nov 2026', t: 420, oleh: 'Pak Darmo', link: ['Ikut membajak · Rp 45.000', '/wisata/kegiatan/membajak-sawah'] },
    { foto: 'gudeg', judul: 'Gudeg pagi dapur warga', kat: 'Kuliner', tgl: 'Des 2026', t: 300, link: ['Gudeg Sogan · Rp 25.000', '/kuliner/gudeg-sogan'] },
    { foto: 'janur', judul: 'Ketupat janur untuk wiwitan', kat: 'Kerajinan', tgl: 'Feb 2026', t: 380, link: ['Ikut menganyam · Rp 45.000', '/wisata/kegiatan/anyaman-janur'] },
    { foto: 'omah-sawah', judul: 'Pagi di Omah Sawah', kat: 'Homestay', tgl: 'Okt 2026', t: 300, link: ['Lihat Omah Sawah', '/homestay/omah-sawah'] },
  ],
  [
    { foto: 'wiwitan', judul: 'Wiwitan massal 2026', kat: 'Budaya', tgl: 'Feb 2026', t: 300, video: '2:10', oleh: 'Karang Taruna Sogan', link: ['Ikut wiwitan · 14 Feb 2027', '/informasi/wiwitan-massal'] },
    { foto: 'egrang', judul: 'Lomba egrang anak', kat: 'Dolanan', tgl: 'Jan 2026', t: 440, link: ['Festival Dolanan · 9 Jan 2027', '/informasi/festival-dolanan-tradisional'] },
    { foto: 'empon', judul: 'Meracik empon-empon', kat: 'Kuliner', tgl: 'Sep 2026', t: 300, link: ['Lihat Paket C', '/wisata/jelajah-rasa-sogan'] },
    { foto: 'jamasan', judul: 'Jamasan gongso', kat: 'Budaya', tgl: 'Jul 2026', t: 360, link: ['Ikut jamasan', '/informasi/jamasan-gongso'] },
  ],
  [
    { foto: 'panen', judul: 'Panen raya musim pertama', kat: 'Pertanian', tgl: 'Mar 2026', t: 360, link: ['Ikut panen raya · Rp 45.000', '/wisata/kegiatan/panen-raya'] },
    { foto: 'batik', judul: 'Mencanting motif padi', kat: 'Kerajinan', tgl: 'Agu 2026', t: 420, link: ['Ikut membatik · Rp 75.000', '/wisata/kegiatan/membatik'] },
    { foto: 'kesenian', judul: 'Gamelan di pendopo', kat: 'Budaya', tgl: '2026', t: 300, video: '1:24', link: ['Latihan gamelan terbuka', '/informasi/latihan-gamelan-terbuka'] },
    { foto: 'kelas-sawah', judul: 'Kelas sawah SD Wates', kat: 'Pertanian', tgl: 'Mei 2026', t: 320, link: ['Edukasi sekolah', '/wisata/kegiatan?untuk=sekolah'] },
  ],
]

export const PRIVASI = {
  slug: 'kebijakan-privasi', label: 'Kebijakan privasi', judul: ['Data Kamu,', 'Kami Jaga.'], foto: 'joglo', strip: 'Mau melihat, mengubah, atau menghapus data kamu?',
  ringkas: ['Kami cuma minta data yang perlu untuk membalas dan mengatur kunjunganmu.', 'Data kamu tidak dijual dan hanya dibagikan ke warga yang melayani pesananmu.', 'Kamu bisa minta data dilihat, diubah, atau dihapus kapan saja lewat WhatsApp.'],
  isi: [
    ['Data yang kami kumpulkan', ['Nama, nomor WhatsApp, tanggal kunjungan, jumlah orang, dan pesan yang kamu kirim lewat formulir atau WhatsApp.', 'Nomor WhatsApp yang kamu daftarkan untuk kabar musim.', 'Data teknis dasar seperti jenis perangkat dan halaman yang dibuka, untuk memperbaiki situs.']],
    ['Untuk apa data dipakai', ['Membalas pertanyaan dan memproses reservasi.', 'Mengatur jadwal kegiatan, pemandu, dan pembagian homestay.', 'Mengirim kabar musim tanam, panen, dan agenda, hanya kalau kamu berlangganan.']],
    ['Dengan siapa data dibagikan', ['Tuan rumah homestay, pemandu, atau penjual kuliner yang melayani pesananmu, sebatas yang mereka perlukan.', 'Kami tidak menjual atau menyewakan data kamu ke pihak mana pun.']],
    ['Berapa lama data disimpan', ['Data reservasi disimpan 1 tahun setelah kunjungan, lalu dihapus.', 'Nomor untuk kabar musim disimpan sampai kamu berhenti berlangganan.']],
    ['Hak kamu', ['Melihat, membetulkan, atau meminta data kamu dihapus.', 'Berhenti berlangganan kabar musim kapan saja dengan membalas “BERHENTI”.', 'Hak ini mengikuti UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.']],
    ['Keamanan data', ['Data hanya bisa dibuka pengurus Pokdarwis yang bertugas.', 'Kalau terjadi kebocoran, kami akan memberi tahu kamu lewat WhatsApp paling lambat 3 hari.']],
    ['Perubahan kebijakan', ['Kalau kebijakan ini berubah, tanggal di atas ikut diperbarui dan perubahan penting kami umumkan di Kabar desa.']],
  ],
}
export const SYARAT = {
  slug: 'syarat-ketentuan', label: 'Syarat & ketentuan', judul: ['Supaya Kunjungan', 'Sama-sama Enak.'], foto: 'kebun', strip: 'Ada yang belum jelas soal reservasi atau pembatalan?',
  ringkas: ['Reservasi pasti setelah DP 50% diterima, paling lambat H-3.', 'Pembatalan gratis sampai H-3; setelahnya DP hangus.', 'Kegiatan sawah ikut musim; kalau cuaca buruk, dijadwalkan ulang tanpa biaya.'],
  isi: [
    ['Tentang layanan', ['Situs ini dikelola Pokdarwis Sogan Sumringah, Desa Sogan, Wates, Kulon Progo. Semua kegiatan dijalankan oleh warga.', 'Reservasi dan pertanyaan dilayani lewat WhatsApp Pokdarwis Sogan setiap hari, 08.00–16.00.']],
    ['Reservasi & pembayaran', ['Reservasi dianggap pasti setelah DP 50% diterima lewat transfer bank atau QRIS, paling lambat H-3.', 'Sisa pembayaran dilunasi di lokasi, atau saat check-in untuk homestay.', 'Kuliner dibayar tunai atau QRIS; pesanan rombongan min. 10 porsi dengan DP 50%, pesan H-1.']],
    ['Pembatalan & perubahan jadwal', ['Pembatalan gratis sampai H-3. Setelah itu DP tidak dikembalikan.', 'Pesanan kuliner rombongan bisa dibatalkan gratis sampai pukul 17.00 H-1.', 'Pindah tanggal bisa sekali tanpa biaya, selama kuota di tanggal baru masih ada.']],
    ['Musim & cuaca', ['Membajak dan menanam padi hanya ada di musim tanam (Nov–Des & Apr); panen raya dan wiwitan di Feb–Mar & Jul.', 'Kalau hujan deras atau banjir, kegiatan dijadwalkan ulang tanpa biaya atau DP dikembalikan penuh.']],
    ['Keselamatan & aturan desa', ['Ikuti arahan pemandu selama kegiatan, terutama di sawah dan kolam.', 'Anak di bawah 12 tahun wajib didampingi orang dewasa.', 'Jaga kebersihan, hormati upacara adat, dan patuhi jam tenang homestay 21.00–05.00.']],
    ['Produk lokal', ['Produk bisa ditukar kalau cacat, paling lambat 3 hari setelah diterima.', 'Ongkos kirim ditanggung pembeli; kerusakan saat pengiriman diurus bersama ekspedisi.']],
    ['Foto & konten', ['Foto yang kamu kirim ke Pokdarwis boleh kami tampilkan di Galeri dengan mencantumkan namamu.', 'Kalau ingin fotomu diturunkan, cukup kabari kami lewat WhatsApp.']],
    ['Perubahan syarat', ['Syarat ini bisa diperbarui sewaktu-waktu. Yang berlaku adalah versi pada tanggal reservasi kamu dibuat.']],
  ],
}
