<script setup>
const props = defineProps({
  type: {
    type: String,
    default: 'empty'
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    default: ''
  },
  actionLabel: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['action'])

const iconPath = computed(() => {
  if (props.type === 'error') return 'M12 9v4m0 4h.01M10.3 4.3 2.8 17.2A2 2 0 0 0 4.5 20h15a2 2 0 0 0 1.7-2.8L13.7 4.3a2 2 0 0 0-3.4 0Z'
  if (props.type === 'not-found') return 'M10.5 4.5a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm4.2 10.2L20 20M8.5 9.5l4 4m0-4-4 4'
  return 'M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Zm0 0 8 4.5m8-4.5L12 12m0 9v-9'
})

const liveRole = computed(() => props.type === 'error' ? 'alert' : 'status')
</script>

<template>
  <section
    class="surface-card flex min-h-[300px] flex-col items-center justify-center px-6 py-12 text-center"
    :role="liveRole"
    :aria-live="type === 'error' ? 'assertive' : 'polite'"
  >
    <span class="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
      <svg viewBox="0 0 24 24" class="h-7 w-7" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
        <path :d="iconPath" />
      </svg>
    </span>
    <h2 class="text-lg font-bold text-ink-900">{{ title }}</h2>
    <p v-if="message" class="mt-3 max-w-md text-sm leading-7 text-ink-500">{{ message }}</p>
    <button
      v-if="actionLabel"
      type="button"
      class="focus-ring mt-6 rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-600"
      @click="emit('action')"
    >
      {{ actionLabel }}
    </button>
  </section>
</template>
