// Data cadangan: dipakai saat API Laravel belum jalan / gagal diakses.
export interface Project {
  slug: string; title: string; category: string; tagline: string; description: string
  features: string[]; tech: string[]; color: string
  image?:string
  location?: string
}

export const fallbackProjects: Project[] = [
  {
    slug: 'Aplikasi Klinik Kecantikan', title: 'Aplikasi Klinik Kecantikan', category: 'Kesehatan',
    tagline: 'Pendaftaran, rekam medis, dan konsultasi online dalam satu sistem.',
    description: 'Sistem manajemen klinik end-to-end: pasien daftar online, dokter mengisi rekam medis digital, apotek dan kasir terhubung otomatis.',
    features: ['Pendaftaran & antrian online', 'Rekam medis elektronik', 'Konsultasi telemedicine', 'Resep, apotek & kasir', 'Laporan harian otomatis'],
    tech: ['Laravel', 'Nuxt', 'MySQL'], color: '#0ea5e9',
    image: '/projects/klinik.png',
  },
  {
    slug: 'absensi-sekolah', title: 'Absensi Sekolah', category: 'Pendidikan',
    tagline: 'Absensi RFID & face recognition dengan notifikasi WhatsApp ke orang tua.',
    description: 'Siswa cukup tap kartu atau scan wajah. Data kehadiran langsung masuk dashboard dan orang tua menerima notifikasi real-time. Mendukung banyak sekolah (multi-tenant).',
    features: ['RFID & face recognition', 'Notifikasi WhatsApp', 'Multi-sekolah (multi-tenant)', 'Rekap & export laporan'],
    tech: ['Laravel', 'FastAPI', 'Python', 'MySQL'], color: '#8b5cf6',
    image: '/projects/absensi.png',
  },
  {
    slug: 'stok-gudang', title: 'Stok Gudang', category: 'Logistik',
    tagline: 'Pantau stok masuk, keluar, dan opname dengan scan barcode.',
    description: 'Kelola banyak gudang dengan stok real-time. Barang masuk dan keluar dicatat via scan barcode, peringatan otomatis saat stok menipis.',
    features: ['Scan barcode / QR', 'Multi gudang & lokasi rak', 'Stok opname', 'Peringatan stok minimum', 'Laporan mutasi barang'],
    tech: ['Laravel', 'Nuxt', 'PostgreSQL'], color: '#f59e0b',
    image: '/projects/stock-gudang.jpg',
  },
  {
    slug: 'kasir-warung', title: 'Aplikasi Kasir', category: 'Retail / UMKM',
    tagline: 'Aplikasi kasir dan pesan online untuk warung dan toko kecil.',
    description: 'Aplikasi Android untuk kasir (POS) sekaligus katalog pemesanan online. Cocok untuk warung, toko kelontong, dan UMKM.',
    features: ['Kasir cepat & struk digital', 'Katalog pesan online', 'Manajemen stok sederhana', 'Laporan penjualan'],
    tech: ['Android', 'FastAPI', 'Postgree'], color: '#10b981',
    image: '/projects/kasir.jpg',
  },
  {
    slug: 'monitoring-iot', title: 'Monitoring IoT & PLC', category: 'Industri',
    tagline: 'Pantau mesin dan sensor secara real-time dari dashboard web.',
    description: 'Integrasi perangkat ESP32 dan PLC ke dashboard web. Data sensor dikirim ke cloud, divisualisasikan, dan memicu alarm saat melewati batas.',
    features: ['Data sensor real-time', 'Grafik & histori', 'Alarm & notifikasi', 'Integrasi ESP32 / PLC'],
    tech: ['ESP32', 'Laravel', 'MQTT / REST'], color: '#ef4444',
    image: '/projects/IoT.jpg',
  },
  {
    slug: 'monitoring-truk', title: 'Dashboard Monitoring Truk', category: 'Logistik & Fleet',
    tagline: 'Pantau posisi, rute, dan kondisi seluruh armada truk secara real-time dalam satu dashboard.',
    description: 'Dashboard monitoring armada yang menampilkan posisi truk lewat GPS, riwayat perjalanan, dan status kendaraan secara langsung. Admin bisa memantau pengiriman, mendeteksi keterlambatan atau penyimpangan rute, dan mendapat laporan operasional otomatis untuk menekan biaya dan meningkatkan efisiensi.',
    features: ['Pelacakan posisi live di peta', 'Riwayat rute & perjalanan', 'Notifikasi keluar rute & overspeed', 'Status kendaraan & pengemudi', 'Laporan jarak, waktu & BBM otomatis'],
    tech: ['Laravel', 'Nuxt', 'GPS / IoT', 'Python'], color: '#6366f1',
    image: '/projects/gps.jpg',
  },
    {
    slug: 'safety-detection', title: 'Dashboard Monitoring dan Controlling Safety dengan Portal Gate', category: 'Keselamatan & Industri',
    tagline: 'Sistem automation portal gate untuk deteksi safety.',
    description: 'Sistem ini menampilkan kondisi keselamatan di area kerja secara langsung, mulai dari status deteksi karyawan yang tidak memakai safty lengkap seperti vest,helm,dan sepatu. Sistem ini dirancang untuk keselamatan apabila karyawan tidak mengenakan atribut safety yang lengkap maka portal gate tidak akan terbuka dan alarm akan menyala sebaliknya jika karyawan memakai atribut lengkap maka portal gate akan terbuka.',
    features: ['Deteksi safety', 'Kontrol buka dan tutup portal gate Secara otomatis'],
    tech: ['Laravel', 'Nuxt', 'IoT', 'Python'], color: '#6366f1',
    image: '/projects/safety-detection.jpg',
    location: 'Pertamina-gas',
  },
]
