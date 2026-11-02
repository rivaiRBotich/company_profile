<script setup lang="ts">
const { public: { apiBase } } = useRuntimeConfig()
const form = reactive({ name: '', email: '', phone: '', message: '' })
const status = ref<'idle' | 'loading' | 'ok' | 'error'>('idle')
const errorMsg = ref('')

async function submit() {
  status.value = 'loading'
  errorMsg.value = ''
  try {
    await $fetch(`${apiBase}/contact`, { method: 'POST', body: form, headers: { Accept: 'application/json' } })
    status.value = 'ok'
    Object.assign(form, { name: '', email: '', phone: '', message: '' })
  } catch (e: any) {
    status.value = 'error'
    errorMsg.value = e?.data?.message || 'Gagal mengirim pesan. Silakan coba lagi.'
  }
}
const input = 'w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100'
</script>

<!-- <template>
  <div class="space-y-4">
    <div class="grid gap-4 md:grid-cols-2">
      <input v-model="form.name" :class="input" placeholder="Nama lengkap" required />
      <input v-model="form.email" type="email" :class="input" placeholder="Email" required />
    </div>
    <input v-model="form.phone" :class="input" placeholder="No. WhatsApp (opsional)" />
    <textarea v-model="form.message" rows="5" :class="input" placeholder="Ceritakan aplikasi yang ingin Anda buat…" required />
    <button class="btn btn-primary w-full" :disabled="status === 'loading'" @click="submit">
      {{ status === 'loading' ? 'Mengirim…' : 'Kirim Pesan' }}
    </button>
    <p v-if="status === 'ok'" class="text-sm text-emerald-600">Terima kasih! Pesan Anda sudah kami terima, kami segera menghubungi Anda.</p>
    <p v-if="status === 'error'" class="text-sm text-red-600">{{ errorMsg }}</p>
  </div>
</template> -->
