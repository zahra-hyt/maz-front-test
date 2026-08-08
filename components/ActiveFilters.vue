<script setup>
defineProps({
  search: { type: String, default: '' },
  categories: { type: Array, default: () => [] },
  sort: { type: String, default: 'default' }
})

const emit = defineEmits(['remove-search', 'remove-category', 'remove-sort', 'clear'])

const sortLabels = {
  'price-asc': 'قیمت کم به زیاد',
  'price-desc': 'قیمت زیاد به کم',
  'rating-desc': 'امتیاز زیاد به کم',
  'count-desc': 'تعداد رأی زیاد به کم'
}
</script>

<template>
  <div class="surface-card flex min-h-[72px] flex-wrap items-center gap-2 px-4 py-3 sm:px-5">
    <div class="ml-auto flex items-center gap-2">
      <span class="text-xs font-bold text-ink-700">فیلترهای اعمال‌شده</span>
      <button
        v-if="search || categories.length || sort !== 'default'"
        type="button"
        class="focus-ring rounded-lg px-2 py-1 text-[11px] font-bold text-brand-500 hover:bg-brand-50"
        @click="emit('clear')"
      >
        پاک کردن همه
      </button>
    </div>

    <span v-if="!search && !categories.length && sort === 'default'" class="text-xs text-ink-500">فیلتری فعال نیست.</span>

    <button
      v-if="search"
      type="button"
      class="focus-ring inline-flex max-w-full items-center gap-2 rounded-full bg-brand-50 px-3 py-2 text-[11px] font-bold text-ink-700"
      @click="emit('remove-search')"
    >
      <span class="truncate" dir="auto">جستجو: {{ search }}</span>
      <span aria-hidden="true">×</span>
    </button>

    <button
      v-for="category in categories"
      :key="category"
      type="button"
      class="focus-ring inline-flex max-w-full items-center gap-2 rounded-full bg-brand-50 px-3 py-2 text-[11px] font-bold text-ink-700"
      @click="emit('remove-category', category)"
    >
      <span class="truncate" dir="auto">{{ category }}</span>
      <span aria-hidden="true">×</span>
    </button>

    <button
      v-if="sort !== 'default'"
      type="button"
      class="focus-ring inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-2 text-[11px] font-bold text-ink-700"
      @click="emit('remove-sort')"
    >
      <span>مرتب‌سازی: {{ sortLabels[sort] }}</span>
      <span aria-hidden="true">×</span>
    </button>
  </div>
</template>
