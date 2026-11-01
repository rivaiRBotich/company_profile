<script setup lang="ts">
const open = ref(false)
const links = [
  { label: 'Layanan', to: '/#layanan' },
  { label: 'Project', to: '/#project' },
  { label: 'Proses', to: '/#proses' },
  { label: 'Kontak', to: '/#kontak' },
]
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur">
    <div class="container-x flex h-16 items-center justify-between">
      <NuxtLink to="/" class="flex items-center gap-2 font-bold text-slate-900">
        <img src="/logo.png" alt="Binary Tech Nusantara" class="h-11 w-11 object-contain" />
        Binary Tech Nusantara
      </NuxtLink>

      <nav class="hidden items-center gap-8 text-sm font-medium md:flex">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="hover:text-brand-600">{{ l.label }}</NuxtLink>
        <NuxtLink to="/#kontak" class="btn btn-primary !py-2">Konsultasi Gratis</NuxtLink>
      </nav>

      <button class="md:hidden" aria-label="Menu" @click="open = !open">
        <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      </button>
    </div>
    <nav v-if="open" class="container-x flex flex-col gap-4 pb-5 text-sm font-medium md:hidden">
      <NuxtLink v-for="l in links" :key="l.to" :to="l.to" @click="open = false">{{ l.label }}</NuxtLink>
    </nav>
  </header>
</template>
