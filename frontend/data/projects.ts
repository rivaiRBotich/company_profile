// Data cadangan: dipakai saat API Laravel belum jalan / gagal diakses.
export interface Project {
  slug: string; title: string; category: string; tagline: string; description: string
  features: string[]; tech: string[]; color: string
  image?:string
  location?: string
  imageAlt?: string
}

export const fallbackProjects: Project[] = [
  {
    slug: 'klinik-kecantikan', title: 'Aplikasi Klinik Kecantikan', category: 'Kesehatan',
    tagline: 'Pendaftaran pasien, rekam medis, dan konsultasi online untuk klinik kecantikan dalam satu sistem.',
    description: 'Sistem informasi klinik kecantikan yang mengelola pendaftaran online, rekam medis digital, konsultasi dokter, apotek, dan kasir dalam satu aplikasi. Laporan harian tersusun otomatis.',
    features: ['Pendaftaran & antrian online', 'Rekam medis elektronik', 'Konsultasi telemedicine', 'Resep, apotek & kasir', 'Laporan harian otomatis'],
    tech: ['Laravel', 'Nuxt', 'MySQL'], color: '#0ea5e9',
    image: '/projects/klinik.png', imageAlt: 'Tampilan aplikasi klinik kecantikan',
  },
  {
    slug: 'absensi-sekolah', title: 'Sistem Absensi Sekolah RFID & Face Recognition', category: 'Pendidikan',
    tagline: 'Absensi siswa dengan kartu RFID atau scan wajah, notifikasi WhatsApp langsung ke orang tua.',
    description: 'Siswa cukup tap kartu RFID atau scan wajah. Data kehadiran langsung masuk ke dashboard dan orang tua menerima notifikasi WhatsApp secara real-time. Mendukung banyak sekolah (multi-tenant).',
    features: ['RFID & face recognition', 'Notifikasi WhatsApp', 'Multi-sekolah (multi-tenant)', 'Rekap & export laporan'],
    tech: ['Laravel', 'FastAPI', 'Python', 'MySQL'], color: '#8b5cf6',
    image: '/projects/absensi.png', imageAlt: 'Dashboard sistem absensi sekolah RFID dan face recognition',
  },
  {
    slug: 'stok-gudang', title: 'Aplikasi Stok Gudang dengan Scan Barcode', category: 'Logistik',
    tagline: 'Pantau stok masuk, keluar, dan stok opname di banyak gudang menggunakan scan barcode.',
    description: 'Kelola banyak gudang dengan stok real-time. Barang masuk dan keluar dicatat lewat scan barcode, dan peringatan otomatis muncul saat stok menipis.',
    features: ['Scan barcode / QR', 'Multi gudang & lokasi rak', 'Stok opname', 'Peringatan stok minimum', 'Laporan mutasi barang'],
    tech: ['Laravel', 'Nuxt', 'PostgreSQL'], color: '#f59e0b',
    image: '/projects/stock-gudang.jpg', imageAlt: 'Dashboard aplikasi stok gudang',
  },
  {
    slug: 'kasir-warung', title: 'Aplikasi Kasir (POS) untuk UMKM', category: 'Retail / UMKM',
    tagline: 'Aplikasi kasir dan pemesanan online untuk warung, toko kelontong, dan UMKM.',
    description: 'Aplikasi kasir (POS) Android sekaligus katalog pemesanan online. Cocok untuk warung, toko kelontong, dan UMKM yang ingin mencatat penjualan dan stok dengan rapi.',
    features: ['Kasir cepat & struk digital', 'Katalog pesan online', 'Manajemen stok sederhana', 'Laporan penjualan'],
    tech: ['Android', 'FastAPI', 'PostgreSQL'], color: '#10b981',
    image: '/projects/kasir.jpg', imageAlt: 'Tampilan aplikasi kasir untuk UMKM',
  },
  {
    slug: 'monitoring-iot', title: 'Monitoring IoT & PLC Berbasis Web', category: 'Industri',
    tagline: 'Pantau mesin dan sensor industri secara real-time dari dashboard web.',
    description: 'Integrasi perangkat ESP32 dan PLC ke dashboard web. Data sensor dikirim ke cloud, ditampilkan dalam grafik, dan memicu alarm saat melewati batas.',
    features: ['Data sensor real-time', 'Grafik & histori', 'Alarm & notifikasi', 'Integrasi ESP32 / PLC'],
    tech: ['ESP32', 'Laravel', 'MQTT / REST'], color: '#ef4444',
    image: '/projects/IoT.jpg', imageAlt: 'Dashboard monitoring IoT dan PLC',
  },
  {
    slug: 'monitoring-truk', title: 'Dashboard Monitoring Armada Truk dengan GPS', category: 'Logistik & Fleet',
    tagline: 'Pantau posisi, rute, dan kondisi seluruh armada truk secara real-time dalam satu dashboard.',
    description: 'Dashboard monitoring armada yang menampilkan posisi truk lewat GPS, riwayat perjalanan, dan status kendaraan secara langsung. Admin bisa memantau pengiriman, mendeteksi keterlambatan atau penyimpangan rute, dan mendapat laporan operasional otomatis.',
    features: ['Pelacakan posisi live di peta', 'Riwayat rute & perjalanan', 'Notifikasi keluar rute & overspeed', 'Status kendaraan & pengemudi', 'Laporan jarak, waktu & BBM otomatis'],
    tech: ['Laravel', 'Nuxt', 'GPS / IoT', 'Python'], color: '#6366f1',
    image: '/projects/gps.jpg', imageAlt: 'Dashboard monitoring armada truk dengan GPS',
  },
  {
    slug: 'deteksi-apd-portal-gate', title: 'Sistem Deteksi APD & Portal Gate Otomatis', category: 'Keselamatan & Industri',
    tagline: 'Deteksi APD (helm, vest, sepatu safety) berbasis AI, portal gate hanya terbuka jika APD lengkap.',
    description: 'Dashboard monitoring dan kontrol keselamatan kerja. Kamera mendeteksi apakah karyawan memakai vest, helm, dan sepatu safety. Jika APD tidak lengkap, portal gate tetap tertutup dan alarm menyala; jika lengkap, portal gate terbuka otomatis.',
    features: ['Deteksi APD (vest, helm, sepatu)', 'Kontrol portal gate otomatis', 'Alarm saat APD tidak lengkap'],
    tech: ['Laravel', 'Nuxt', 'IoT', 'Python', 'YOLO'], color: '#6366f1',
    image: '/projects/deteksi-apd-portal-gate.jpg', imageAlt: 'Dashboard sistem deteksi APD dan portal gate otomatis',
    location: 'Industri migas',
  },
  {
    slug: 'jasa-3d-printing-desain-3d-custom',
    title: 'Jasa 3D Printing & Desain 3D Custom',
    category: '3D Printing & Desain Produk',
    tagline: 'Layanan cetak 3D printing dan desain produk custom untuk membuat prototipe, komponen mekanik, miniatur, dan berbagai produk sesuai kebutuhan.',
    description: 'Layanan jasa 3D printing dan desain 3D custom untuk kebutuhan industri, bisnis, pendidikan, maupun personal. Proses dimulai dari pembuatan desain dan pemodelan 3D hingga pencetakan menjadi produk fisik menggunakan teknologi 3D printer. Kami melayani pembuatan prototipe produk, komponen mekanik, spare part custom, miniatur, serta berbagai produk dengan bentuk dan spesifikasi sesuai permintaan.',
    features: [ 'Jasa cetak 3D printing custom','Desain dan pemodelan objek 3D','Pembuatan prototipe produk','Cetak spare part dan komponen mekanik','Pembuatan miniatur dan produk dekoratif','Penyesuaian ukuran, bentuk, dan desain produk'],
    tech: ['3D Printing', '3D Modeling', 'CAD', 'FDM', 'STL'],
    color: '#6366f1',
    image: '/projects/3D-Printing.jpeg',
    imageAlt: 'Jasa 3D printing custom dan desain produk 3D untuk prototipe dan komponen mekanik',
    location: 'Layanan 3D Printing'
  }
]
