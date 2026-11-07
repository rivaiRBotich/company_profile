<script setup lang="ts">
const route = useRoute()
const projects = await useProjects()
const project = computed(() => projects.value.find((p) => p.slug === route.params.slug))

if (!project.value) throw createError({ statusCode: 404, statusMessage: 'Project tidak ditemukan', fatal: true })

const p = project.value!
useSeoMeta({
  title: `${p.title} | Binary Tech Nusantara`,
  description: p.description.slice(0, 155),
  ogTitle: p.title,
  ogDescription: p.tagline,
  ogImage: p.image,
})
const others = computed(() => projects.value.filter((p) => p.slug !== route.params.slug).slice(0, 3))
</script>

<template>
  <div v-if="project">
    <section class="container-x section">
      <NuxtLink to="/#project" class="text-sm font-medium text-slate-500 hover:text-slate-900">← Semua project</NuxtLink>
      <p class="mt-8 text-sm font-semibold uppercase tracking-widest" :style="{ color: project.color }">{{ project.category }}</p>
      <h1 class="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">{{ project.title }}</h1>
      <p class="mt-4 max-w-2xl text-lg text-slate-600">{{ project.tagline }}</p>

      <div class="mt-12 grid gap-10 md:grid-cols-3">
        <!-- KIRI: gambar + deskripsi -->
        <div class="md:col-span-2">
          <!-- gambar asli jika ada -->
          <img v-if="project.image" :src="project.image" :alt="project.imageAlt || project.title"
               class="w-full rounded-2xl border border-slate-200 shadow-sm" />

          <!-- mockup cadangan jika project belum punya gambar -->
          <div v-else class="rounded-2xl p-6 md:p-10" :style="{ background: project.color + '14' }">
            <div class="rounded-xl bg-white p-4 shadow-sm">
              <div class="mb-4 flex gap-1.5">
                <i class="h-2.5 w-2.5 rounded-full bg-slate-200" />
                <i class="h-2.5 w-2.5 rounded-full bg-slate-200" />
                <i class="h-2.5 w-2.5 rounded-full bg-slate-200" />
              </div>
              <div class="grid grid-cols-4 gap-3">
                <div class="h-16 rounded-lg" :style="{ background: project.color }" />
                <div class="h-16 rounded-lg" :style="{ background: project.color + '66' }" />
                <div class="h-16 rounded-lg" :style="{ background: project.color + '33' }" />
                <div class="h-16 rounded-lg" :style="{ background: project.color + '1a' }" />
              </div>
              <div class="mt-4 h-28 rounded-lg bg-slate-50" />
            </div>
          </div>

          <h2 class="mt-10 text-xl font-bold text-slate-900">Tentang sistem ini</h2>
          <p class="mt-3 leading-relaxed text-slate-600">{{ project.description }}</p>
        </div>

        <!-- KANAN: fitur, teknologi, tombol -->
        <aside class="space-y-8">
          <div v-if="project.location">
            <h3 class="font-bold text-slate-900">Lokasi project</h3>
            <p class="mt-3 flex items-center gap-2 text-sm text-slate-600">
              <span>📍</span>{{ project.location }}
            </p>
          </div>
          <div>
            <h3 class="font-bold text-slate-900">Fitur utama</h3>
            <ul class="mt-3 space-y-2 text-sm text-slate-600">
              <li v-for="f in project.features" :key="f" class="flex gap-2">
                <span :style="{ color: project.color }">✓</span>{{ f }}
              </li>
            </ul>
          </div>
          <div>
            <h3 class="font-bold text-slate-900">Teknologi</h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <span v-for="t in project.tech" :key="t" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium">{{ t }}</span>
            </div>
          </div>
          <NuxtLink to="/#kontak" class="btn btn-primary w-full">Buat yang serupa</NuxtLink>
        </aside>
      </div>
    </section>

    <!-- PROJECT LAINNYA -->
    <section class="section bg-slate-50">
      <div class="container-x">
        <h2 class="text-2xl font-bold text-slate-900">Project lainnya</h2>
        <div class="mt-8 grid gap-6 md:grid-cols-3">
          <ProjectCard v-for="p in others" :key="p.slug" :project="p" />
        </div>
      </div>
    </section>
  </div>
</template>