<script setup lang="ts">
import type { Project } from '~/data/projects'
defineProps<{ project: Project }>()
</script>

<template>
  <NuxtLink :to="`/projects/${project.slug}`"
    class="group block overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
    <!-- <div class="p-5" :style="{ background: project.color + '14' }">
      <div class="rounded-xl bg-white p-3 shadow-sm">
        <div class="mb-3 flex gap-1.5">
          <i class="h-2 w-2 rounded-full bg-slate-200" /><i class="h-2 w-2 rounded-full bg-slate-200" /><i class="h-2 w-2 rounded-full bg-slate-200" />
        </div>
        <div class="grid grid-cols-3 gap-2">
          <div class="h-10 rounded-md" :style="{ background: project.color }" />
          <div class="h-10 rounded-md" :style="{ background: project.color + '55' }" />
          <div class="h-10 rounded-md" :style="{ background: project.color + '22' }" />
        </div>
        <div class="mt-2 h-2 w-3/4 rounded bg-slate-100" />
        <div class="mt-1.5 h-2 w-1/2 rounded bg-slate-100" />
      </div>
    </div> -->
    <div class="aspect-[16/10] overflow-hidden" :style="{ background: project.color + '14' }">
      <img v-if="project.image" :src="project.image" :alt="project.title"
          class="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" loading="lazy" />
      <div v-else class="p-5">
        <!-- mockup lama dipertahankan sebagai cadangan jika belum ada gambar -->
        <div class="rounded-xl bg-white p-3 shadow-sm">
          <div class="mb-3 flex gap-1.5">
            <i class="h-2 w-2 rounded-full bg-slate-200" /><i class="h-2 w-2 rounded-full bg-slate-200" /><i class="h-2 w-2 rounded-full bg-slate-200" />
          </div>
          <div class="grid grid-cols-3 gap-2">
            <div class="h-10 rounded-md" :style="{ background: project.color }" />
            <div class="h-10 rounded-md" :style="{ background: project.color + '55' }" />
            <div class="h-10 rounded-md" :style="{ background: project.color + '22' }" />
          </div>
        </div>
      </div>
    </div>
    <div class="p-6">
      <span class="text-xs font-semibold uppercase tracking-wider" :style="{ color: project.color }">{{ project.category }}</span>
      <h3 class="mt-1 text-lg font-bold text-slate-900">{{ project.title }}</h3>
      <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ project.tagline }}</p>
      <span class="mt-4 inline-block text-sm font-semibold text-slate-900 group-hover:text-brand-600">Lihat detail →</span>
    </div>
  </NuxtLink>
</template>
