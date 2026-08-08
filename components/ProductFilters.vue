<script setup>
const props = defineProps({
  search: { type: String, default: '' },
  categories: { type: Array, default: () => [] },
  sort: { type: String, default: 'default' },
  availableCategories: { type: Array, default: () => [] },
  total: { type: Number, default: 0 },
  idPrefix: { type: String, default: 'filters' }
})

const emit = defineEmits(['update:search', 'update:categories', 'update:sort', 'submit-search', 'clear'])

const sortOptions = [
  { value: 'default', label: 'پیش‌فرض' },
  { value: 'price-asc', label: 'قیمت: کم به زیاد' },
  { value: 'price-desc', label: 'قیمت: زیاد به کم' },
  { value: 'rating-desc', label: 'امتیاز: زیاد به کم' },
  { value: 'count-desc', label: 'تعداد رأی: زیاد به کم' }
]

const toggleCategory = (category) => {
  const next = props.categories.includes(category)
    ? props.categories.filter((item) => item !== category)
    : [...props.categories, category]
  emit('update:categories', next)
}
</script>

<template>
  <aside class="surface-card p-4 sm:p-5">
    <form @submit.prevent="emit('submit-search')">
      <div class="mb-3 flex items-center justify-between gap-3">
        <h2 class="text-sm font-bold">فیلتر و جستجو</h2>
        <span class="rounded-full bg-soft px-2.5 py-1 text-[11px] font-bold text-ink-500">{{ total }} محصول</span>
      </div>

      <label :for="`${idPrefix}-product-search`" class="sr-only">جستجوی محصول</label>
      <div class="relative">
        <svg viewBox="0 0 24 24" class="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-500" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
        <input
          :id="`${idPrefix}-product-search`"
          :value="search"
          type="search"
          autocomplete="off"
          placeholder="نام، توضیحات یا دسته‌بندی"
          class="focus-ring h-11 w-full rounded-xl border border-brand-500 bg-white pr-10 pl-10 text-sm text-ink-900 placeholder:text-slate-400"
          dir="auto"
          @input="emit('update:search', $event.target.value)"
        >
        <button
          v-if="search"
          type="button"
          class="focus-ring absolute left-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-ink-500 hover:bg-slate-100"
          aria-label="پاک کردن جستجو"
          @click="emit('update:search', '')"
        >
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg>
        </button>
      </div>
      <button type="submit" class="focus-ring mt-3 h-11 w-full rounded-xl bg-brand-500 text-sm font-bold text-white transition hover:bg-brand-600">جستجو</button>
    </form>

    <div class="my-5 h-px bg-slate-100" />

    <fieldset>
      <legend class="mb-4 text-sm font-bold">مرتب‌سازی</legend>
      <div class="space-y-3">
        <label v-for="option in sortOptions" :key="option.value" class="flex cursor-pointer items-center gap-2.5 text-xs text-ink-700">
          <input
            :checked="sort === option.value"
            type="radio"
            name="sort"
            :value="option.value"
            class="h-4 w-4 accent-brand-500"
            @change="emit('update:sort', option.value)"
          >
          <span>{{ option.label }}</span>
        </label>
      </div>
    </fieldset>

    <div class="my-5 h-px bg-slate-100" />

    <fieldset>
      <legend class="mb-4 text-sm font-bold">دسته‌بندی</legend>
      <div class="space-y-3">
        <label v-for="category in availableCategories" :key="category" class="flex cursor-pointer items-center justify-between gap-3 text-xs text-ink-700">
          <span dir="auto" class="truncate">{{ category }}</span>
          <input
            :checked="categories.includes(category)"
            type="checkbox"
            class="h-4 w-4 shrink-0 rounded accent-brand-500"
            @change="toggleCategory(category)"
          >
        </label>
      </div>
    </fieldset>

    <button
      v-if="search || categories.length || sort !== 'default'"
      type="button"
      class="focus-ring mt-6 h-10 w-full rounded-xl border border-slate-200 text-xs font-bold text-ink-700 transition hover:border-brand-500 hover:text-brand-500"
      @click="emit('clear')"
    >
      حذف همه فیلترها
    </button>
  </aside>
</template>
