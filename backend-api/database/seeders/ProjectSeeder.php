<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            ['klinik-pintar', 'Klinik Pintar', 'Kesehatan', 'Pendaftaran, rekam medis, dan konsultasi online dalam satu sistem.',
             'Sistem manajemen klinik end-to-end: pasien daftar online, dokter mengisi rekam medis digital, apotek dan kasir terhubung otomatis.',
             ['Pendaftaran & antrian online', 'Rekam medis elektronik', 'Konsultasi telemedicine', 'Resep, apotek & kasir', 'Laporan harian otomatis'],
             ['Laravel', 'Nuxt', 'MySQL'], '#0ea5e9'],
            ['absensi-sekolah', 'Absensi Sekolah', 'Pendidikan', 'Absensi RFID & face recognition dengan notifikasi WhatsApp ke orang tua.',
             'Siswa cukup tap kartu atau scan wajah. Data kehadiran langsung masuk dashboard dan orang tua menerima notifikasi real-time. Mendukung banyak sekolah (multi-tenant).',
             ['RFID & face recognition', 'Notifikasi WhatsApp', 'Multi-sekolah (multi-tenant)', 'Rekap & export laporan'],
             ['Laravel', 'FastAPI', 'Python', 'MySQL'], '#8b5cf6'],
            ['stok-gudang', 'Stok Gudang', 'Logistik', 'Pantau stok masuk, keluar, dan opname dengan scan barcode.',
             'Kelola banyak gudang dengan stok real-time. Barang masuk dan keluar dicatat via scan barcode, peringatan otomatis saat stok menipis.',
             ['Scan barcode / QR', 'Multi gudang & lokasi rak', 'Stok opname', 'Peringatan stok minimum', 'Laporan mutasi barang'],
             ['Laravel', 'Nuxt', 'PostgreSQL'], '#f59e0b'],
            ['kasir-warung', 'Kasir Warung', 'Retail / UMKM', 'Aplikasi kasir dan pesan online untuk warung dan toko kecil.',
             'Aplikasi Android untuk kasir (POS) sekaligus katalog pemesanan online. Cocok untuk warung, toko kelontong, dan UMKM.',
             ['Kasir cepat & struk digital', 'Katalog pesan online', 'Manajemen stok sederhana', 'Laporan penjualan'],
             ['Android', 'FastAPI', 'SQLite'], '#10b981'],
            ['monitoring-iot', 'Monitoring IoT & PLC', 'Industri', 'Pantau mesin dan sensor secara real-time dari dashboard web.',
             'Integrasi perangkat ESP32 dan PLC ke dashboard web. Data sensor dikirim ke cloud, divisualisasikan, dan memicu alarm saat melewati batas.',
             ['Data sensor real-time', 'Grafik & histori', 'Alarm & notifikasi', 'Integrasi ESP32 / PLC'],
             ['ESP32', 'Laravel', 'MQTT / REST'], '#ef4444'],
            ['analitik-ai', 'Dashboard Analitik & AI', 'Data & AI', 'Ubah data bisnis menjadi insight dan prediksi yang bisa ditindaklanjuti.',
             'Dashboard yang menggabungkan data operasional dengan model machine learning untuk klasifikasi, prediksi, dan rekomendasi.',
             ['Visualisasi interaktif', 'Klasifikasi & prediksi ML', 'Integrasi data multi-sumber', 'Laporan otomatis'],
             ['Python', 'Laravel', 'TensorFlow'], '#6366f1'],
        ];

        foreach ($items as $i => [$slug, $title, $cat, $tag, $desc, $features, $tech, $color]) {
            Project::updateOrCreate(['slug' => $slug], [
                'title' => $title, 'category' => $cat, 'tagline' => $tag, 'description' => $desc,
                'features' => $features, 'tech' => $tech, 'color' => $color, 'sort' => $i, 'is_published' => true,
            ]);
        }
    }
}
