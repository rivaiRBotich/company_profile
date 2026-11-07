<script setup lang="ts">
useSeoMeta({
  title: 'Jasa Pembuatan Aplikasi Medan | Binary Tech Nusantara',
  description: 'Software house di Medan sejak 2019. Jasa pembuatan aplikasi web, mobile, IoT, dan AI: sistem klinik, absensi, stok gudang, kasir, dan monitoring industri.',
  ogTitle: 'Binary Tech Nusantara — Jasa Pembuatan Aplikasi',
  ogImage: '/logo.png',
})

const projects = await useProjects()
const years = new Date().getFullYear() - 2019

// Ubah angka berikut sesuai data asli perusahaan
const stats = [
  { value: `${years}+`, label: 'Tahun berpengalaman' },
  { value: '50+', label: 'Project selesai' },
  { value: '30+', label: 'Klien terlayani' },
  { value: '24/7', label: 'Dukungan teknis' },
]

const services = [
  { icon: '🌐', title: 'Aplikasi Web', desc: 'Sistem informasi, dashboard, dan portal berbasis web yang cepat, aman, dan mudah dikembangkan.' },
  { icon: '📱', title: 'Aplikasi Mobile', desc: 'Aplikasi Android untuk kasir, pemesanan, dan operasional lapangan dengan pengalaman yang mulus.' },
  { icon: '📡', title: 'IoT & Otomasi', desc: 'Integrasi ESP32, sensor, dan PLC ke dashboard monitoring real-time.' },
  { icon: '🤖', title: 'AI & Data', desc: 'Face recognition, klasifikasi, dan analitik prediktif untuk keputusan bisnis yang lebih cerdas.' },
]

const steps = [
  { n: '01', title: 'Discovery', desc: 'Memahami masalah dan tujuan bisnis Anda.' },
  { n: '02', title: 'Desain', desc: 'Alur dan tampilan dirancang, disetujui sebelum coding.' },
  { n: '03', title: 'Development', desc: 'Pengembangan bertahap dengan demo berkala.' },
  { n: '04', title: 'Rilis & Support', desc: 'Deploy, pelatihan, dan pemeliharaan berkelanjutan.' },
]
</script>

<template>
  <div>
    <!-- HERO -->
    <section class="relative overflow-hidden">
      <div class="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-brand-100/70 blur-3xl" />
      <div class="container-x section relative text-center">
        <span class="inline-block rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600">
          Software house · Sejak 2019
        </span>
        <h1 class="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
          Kami membangun aplikasi yang membuat bisnis Anda <span class="text-brand-600">bergerak lebih cepat.</span>
        </h1>
        <p class="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          Binary Tech Nusantara membantu bisnis dan institusi di Indonesia mengubah proses manual menjadi aplikasi yang rapi, aman, dan siap tumbuh.
        </p>
        <div class="mt-9 flex flex-wrap justify-center gap-3">
          <NuxtLink to="/#kontak" class="btn btn-primary">Mulai Konsultasi</NuxtLink>
          <NuxtLink to="/#project" class="btn btn-ghost">Lihat Project</NuxtLink>
        </div>

        <div class="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-6 md:grid-cols-4">
          <div v-for="s in stats" :key="s.label">
            <p class="text-3xl font-extrabold text-slate-900">{{ s.value }}</p>
            <p class="mt-1 text-sm text-slate-500">{{ s.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- LAYANAN -->
    <section id="layanan" class="section bg-slate-50">
      <div class="container-x">
        <p class="eyebrow">Layanan</p>
        <h2 class="h2 max-w-xl">Dari ide sampai aplikasi yang dibangun</h2>
        <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="s in services" :key="s.title" class="rounded-2xl border border-slate-200 bg-white p-6">
            <div class="text-3xl">{{ s.icon }}</div>
            <h3 class="mt-4 font-bold text-slate-900">{{ s.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ s.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- PROJECT -->
    <section id="project" class="section">
      <div class="container-x">
        <p class="eyebrow">Contoh Project</p>
        <h2 class="h2 max-w-xl">Solusi untuk industri</h2>
        <p class="mt-4 max-w-xl text-slate-600">Beberapa contoh aplikasi yang kami bangun. Setiap sistem bisa disesuaikan dengan kebutuhan Anda.</p>
        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ProjectCard v-for="p in projects" :key="p.slug" :project="p" />
        </div>
      </div>
    </section>

    <!-- PROSES -->
    <section id="proses" class="section bg-slate-900 text-white">
      <div class="container-x">
        <!-- <p class="eyebrow !text-brand-100">Cara Kerja</p> -->
        <h2 class="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Alur Pengerjaan</h2>
        <div class="mt-12 grid gap-8 md:grid-cols-4">
          <div v-for="s in steps" :key="s.n">
            <p class="font-mono text-sm text-brand-100">{{ s.n }}</p>
            <h3 class="mt-2 text-lg font-bold">{{ s.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-300">{{ s.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- KONTAK -->
    <section id="kontak" class="section">
      <div class="container-x grid gap-12 md:grid-cols-2">
        <div>
          <p class="eyebrow">Kontak</p>
          <h2 class="h2">Punya ide untuk merancang aplikasi? Mari Diskusikan.</h2>
          <p class="mt-4 text-slate-600">Ceritakan kebutuhan Anda, Konsultasi awal gratis dan tanpa biaya.</p>
          <ul class="mt-8 space-y-3 text-sm text-slate-600">
            <li>
              <a href="https://maps.app.goo.gl/8h31pBSkdXN8oXE1A"
                target="_blank" rel="noopener noreferrer"
                class="flex items-center gap-2 hover:text-brand-600">
                📍 <span>Medan, Sumatera Utara</span>
              </a>
            </li>
            <li>
              <a href="mailto:syahputrogalih@gmail.com?subject=Konsultasi%20Aplikasi"
                class="flex items-center gap-2 hover:text-brand-600">
                ✉️ <span>syahputrogalih@gmail.com</span>
              </a>
            </li>
            <li>
              <a href="https://wa.me/6283134212897?text=Halo%20Binary%20Tech%20Nusantara%2C%20saya%20ingin%20konsultasi%20pembuatan%20aplikasi."
                target="_blank" rel="noopener noreferrer"
                class="flex items-center gap-2 hover:text-brand-600">
                💬 <span>WhatsApp Galih: +62 831-3421-2897</span>
              </a>
            </li>
            <li><a href="https://wa.me/6285111225297?text=Halo%20Binary%20Tech%20Nusantara%2C%20saya%20ingin%20konsultasi%20pembuatan%20aplikasi."
                target="_blank" rel="noopener noreferrer"
                class="flex items-center gap-2 hover:text-brand-600">
                💬 <span>WhatsApp Filza: +62 851-1122-5297</span>
              </a>
            </li>  
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  </div>
</template>
