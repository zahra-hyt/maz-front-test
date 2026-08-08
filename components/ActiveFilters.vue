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
  <div class="surface-card flex min-h-[68px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
    <div class="flex items-center gap-2">
      <span class="text-[14px] font-bold text-ink-900">فیلترهای اعمال‌شده</span>
      <button
        v-if="search || categories.length || sort !== 'default'"
        type="button"
        class="focus-ring rounded-lg px-2 py-1 text-[12px] font-bold text-brand-500 hover:bg-brand-50"
        aria-label="پاک کردن همه فیلترهای اعمال‌شده"
        @click="emit('clear')"
      >
        پاک کردن همه
      </button>
    </div>

    <div class="flex min-w-0 flex-wrap items-center justify-end gap-2">
      <span v-if="!search && !categories.length && sort === 'default'" class="text-[13px] text-ink-500">فیلتری فعال نیست.</span>

      <button
        v-if="search"
        type="button"
        class="focus-ring inline-flex max-w-full items-center gap-2 rounded-full bg-brand-50 px-3 py-2 text-[12px] font-semibold text-ink-700"
        :aria-label="`حذف فیلتر جستجو: ${search}`"
        @click="emit('remove-search')"
      >
        <span class="truncate" dir="auto">{{ search }}</span>
        <span aria-hidden="true">×</span>
      </button>

      <button
        v-for="category in categories"
        :key="category"
        type="button"
        class="focus-ring inline-flex max-w-full items-center gap-2 rounded-full bg-brand-50 px-3 py-2 text-[12px] font-semibold text-ink-700"
        :aria-label="`حذف فیلتر دسته‌بندی: ${category}`"
        @click="emit('remove-category', category)"
      >
        <span class="truncate" dir="auto">{{ category }}</span>
        <span aria-hidden="true">×</span>
      </button>

      <button
        v-if="sort !== 'default'"
        type="button"
        class="focus-ring inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-2 text-[12px] font-semibold text-ink-700"
        :aria-label="`حذف مرتب‌سازی: ${sortLabels[sort]}`"
        @click="emit('remove-sort')"
      >
        <span>{{ sortLabels[sort] }}</span>
        <span aria-hidden="true">×</span>
      </button>
    </div>
  </div>
</template>
