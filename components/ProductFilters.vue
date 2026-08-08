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

const isSortOpen = ref(true)
const isCategoryOpen = ref(true)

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
  <aside class="space-y-3" aria-label="فیلترهای محصولات">
    <section class="surface-card p-4 sm:p-[18px]">
      <form role="search" :aria-labelledby="`${idPrefix}-search-heading`" @submit.prevent="emit('submit-search')">
        <div class="mb-3 flex items-center justify-between gap-3">
          <h2 :id="`${idPrefix}-search-heading`" class="ui-heading">فیلتر و جستجو</h2>
          <span class="rounded-full bg-soft px-2.5 py-1 text-[12px] font-semibold text-ink-500" aria-live="polite">{{ total }} محصول</span>
        </div>

        <label :for="`${idPrefix}-product-search`" class="sr-only">جستجوی محصول</label>
        <div class="relative">
          <svg viewBox="0 0 24 24" class="pointer-events-none absolute right-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-brand-500" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          <input
            :id="`${idPrefix}-product-search`"
            :value="search"
            type="search"
            autocomplete="off"
            placeholder="جستجوی محصول"
            class="focus-ring h-[44px] w-full rounded-[11px] border border-brand-500 bg-white pr-10 pl-10 text-[14px] text-ink-900 placeholder:text-slate-400"
            dir="rtl"
            @input="emit('update:search', $event.target.value)"
          >
          <button
            v-if="search"
            type="button"
            class="focus-ring absolute left-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-ink-500 hover:bg-slate-100"
            :aria-label="`پاک کردن عبارت جستجو: ${search}`"
            @click="emit('update:search', '')"
          >
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg>
          </button>
        </div>

        <button type="submit" class="focus-ring mt-3 h-[44px] w-full rounded-[11px] bg-brand-500 text-[14px] font-bold text-white transition hover:bg-brand-600">جستجو</button>
      </form>
    </section>

    <section class="surface-card overflow-hidden">
      <button
        :id="`${idPrefix}-sort-toggle`"
        type="button"
        class="focus-ring flex min-h-[52px] w-full items-center justify-between gap-3 px-4 text-right"
        :aria-expanded="isSortOpen"
        :aria-controls="`${idPrefix}-sort-panel`"
        @click="isSortOpen = !isSortOpen"
      >
        <span class="text-[15px] font-bold text-ink-900">مرتب‌سازی</span>
        <svg
          viewBox="0 0 24 24"
          class="h-[18px] w-[18px] text-ink-500 transition-transform duration-200"
          :class="isSortOpen ? 'rotate-180' : ''"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          aria-hidden="true"
        >
          <path d="m7 10 5 5 5-5" />
        </svg>
      </button>

      <Transition
        enter-active-class="transition-all duration-200 ease-out"
        enter-from-class="-translate-y-1 opacity-0"
        enter-to-class="translate-y-0 opacity-100"
        leave-active-class="transition-all duration-150 ease-in"
        leave-from-class="translate-y-0 opacity-100"
        leave-to-class="-translate-y-1 opacity-0"
      >
        <div
          v-show="isSortOpen"
          :id="`${idPrefix}-sort-panel`"
          role="region"
          :aria-labelledby="`${idPrefix}-sort-toggle`"
          class="border-t border-slate-100 px-4 pb-4 pt-3"
        >
          <fieldset>
            <legend class="sr-only">گزینه‌های مرتب‌سازی</legend>
            <div class="space-y-3">
              <label v-for="option in sortOptions" :key="option.value" class="flex cursor-pointer items-center gap-2.5 text-[13px] leading-6 text-ink-700">
                <input
                  :checked="sort === option.value"
                  type="radio"
                  :name="`${idPrefix}-sort`"
                  :value="option.value"
                 :aria-label="option.label"
                  class="h-4 w-4 shrink-0 accent-brand-500"
                  @change="emit('update:sort', option.value)"
                >
                <span>{{ option.label }}</span>
              </label>
            </div>
          </fieldset>
        </div>
      </Transition>
    </section>

    <section class="surface-card overflow-hidden">
      <button
        :id="`${idPrefix}-category-toggle`"
        type="button"
        class="focus-ring flex min-h-[52px] w-full items-center justify-between gap-3 px-4 text-right"
        :aria-expanded="isCategoryOpen"
        :aria-controls="`${idPrefix}-category-panel`"
        @click="isCategoryOpen = !isCategoryOpen"
      >
        <span class="text-[15px] font-bold text-ink-900">دسته‌بندی</span>
        <svg
          viewBox="0 0 24 24"
          class="h-[18px] w-[18px] text-ink-500 transition-transform duration-200"
          :class="isCategoryOpen ? 'rotate-180' : ''"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          aria-hidden="true"
        >
          <path d="m7 10 5 5 5-5" />
        </svg>
      </button>

      <Transition
        enter-active-class="transition-all duration-200 ease-out"
        enter-from-class="-translate-y-1 opacity-0"
        enter-to-class="translate-y-0 opacity-100"
        leave-active-class="transition-all duration-150 ease-in"
        leave-from-class="translate-y-0 opacity-100"
        leave-to-class="-translate-y-1 opacity-0"
      >
        <div
          v-show="isCategoryOpen"
          :id="`${idPrefix}-category-panel`"
          role="region"
          :aria-labelledby="`${idPrefix}-category-toggle`"
          class="border-t border-slate-100 px-4 pb-4 pt-3"
        >
          <fieldset>
            <legend class="sr-only">دسته‌بندی محصولات</legend>
            <div class="space-y-3">
              <label v-for="category in availableCategories" :key="category" class="flex cursor-pointer items-center justify-between gap-3 text-[13px] leading-6 text-ink-700">
                <span dir="auto" class="min-w-0 flex-1 truncate text-right">{{ category }}</span>
                <input
                  :checked="categories.includes(category)"
                  type="checkbox"
                 :aria-label="`دسته‌بندی ${category}`"
                  class="h-4 w-4 shrink-0 rounded accent-brand-500"
                  @change="toggleCategory(category)"
                >
              </label>
            </div>
          </fieldset>
        </div>
      </Transition>
    </section>

    <button
      v-if="search || categories.length || sort !== 'default'"
      type="button"
      class="focus-ring h-11 w-full rounded-[11px] border border-slate-200 bg-white text-[13px] font-bold text-ink-700 transition hover:border-brand-500 hover:text-brand-500"
      @click="emit('clear')"
    >
      حذف همه فیلترها
    </button>
  </aside>
</template>
