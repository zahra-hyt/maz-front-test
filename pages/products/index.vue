<script setup>
import { filterAndSortProducts, getProductCategories, normalizeProducts } from '~/utils/products'

const route = useRoute()
const router = useRouter()
const config = useRuntimeConfig()

const apiBase = computed(() => String(config.public.apiBase || '').replace(/\/$/, ''))
const siteUrl = computed(() => String(config.public.siteUrl || '').replace(/\/$/, ''))

const { data: products, status, error, refresh } = await useAsyncData(
  'fake-store-products',
  () => $fetch(`${apiBase.value}/products`, { retry: 1, timeout: 12000 }),
  {
    transform: (data) => normalizeProducts(data),
    default: () => []
  }
)

const firstQueryValue = (value) => Array.isArray(value) ? value[0] : value

const querySearch = computed(() => String(firstQueryValue(route.query.q) || '').trim())
const selectedCategories = computed(() => {
  const raw = String(firstQueryValue(route.query.category) || '')
  return raw ? raw.split(',').filter(Boolean) : []
})
const allowedSorts = new Set(['default', 'price-asc', 'price-desc', 'rating-desc', 'count-desc'])
const selectedSort = computed(() => {
  const value = String(firstQueryValue(route.query.sort) || 'default')
  return allowedSorts.has(value) ? value : 'default'
})

const searchInput = ref(querySearch.value)
const isMobileFiltersOpen = ref(false)
let searchTimer

watch(querySearch, (value) => {
  if (value !== searchInput.value) searchInput.value = value
})

const replaceFilterQuery = (patch) => {
  const next = { ...route.query, ...patch }

  Object.keys(next).forEach((key) => {
    if (next[key] === undefined || next[key] === null || next[key] === '') delete next[key]
  })

  return router.replace({ query: next })
}

watch(searchInput, (value) => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    replaceFilterQuery({ q: value.trim() || undefined })
  }, 350)
})

onUnmounted(() => clearTimeout(searchTimer))

const applySearchNow = () => {
  clearTimeout(searchTimer)
  replaceFilterQuery({ q: searchInput.value.trim() || undefined })
}

const updateCategories = (categories) => {
  replaceFilterQuery({ category: categories.length ? categories.join(',') : undefined })
}

const updateSort = (sort) => {
  replaceFilterQuery({ sort: sort === 'default' ? undefined : sort })
}

const clearAllFilters = () => {
  clearTimeout(searchTimer)
  searchInput.value = ''
  router.replace({ query: {} })
}

const clearSearch = () => {
  clearTimeout(searchTimer)
  searchInput.value = ''
  replaceFilterQuery({ q: undefined })
}

const removeCategory = (category) => {
  updateCategories(selectedCategories.value.filter((item) => item !== category))
}

const categories = computed(() => getProductCategories(products.value))

const filteredProducts = computed(() => filterAndSortProducts(products.value, {
  query: querySearch.value,
  categories: selectedCategories.value,
  sort: selectedSort.value
}))

const isLoading = computed(() => status.value === 'pending')
const hasError = computed(() => status.value === 'error' || Boolean(error.value))
const hasActiveFilters = computed(() => Boolean(querySearch.value || selectedCategories.value.length || selectedSort.value !== 'default'))

const seoTitle = 'فهرست محصولات | Front Test'
const seoDescription = 'فهرست محصولات Fake Store API با امکان جستجو، فیلتر دسته‌بندی و مرتب‌سازی.'

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogType: 'website',
  ogUrl: () => siteUrl.value ? `${siteUrl.value}/products` : undefined,
  twitterCard: 'summary',
  robots: 'index, follow'
})

useHead(() => ({
  link: siteUrl.value
    ? [{ rel: 'canonical', href: `${siteUrl.value}/products` }]
    : []
}))
</script>

<template>
  <div class="page-container py-7 sm:py-9 lg:py-10">
    <h1 class="sr-only">فهرست محصولات</h1>

    <div class="mb-5 flex items-center justify-between gap-4 xl:hidden">
      <div>
        <p class="text-[22px] font-black leading-9 sm:text-[24px]" aria-hidden="true">فهرست محصولات</p>
        <p class="mt-1 text-[13px] text-ink-500" role="status" aria-live="polite">{{ filteredProducts.length }} نتیجه</p>
      </div>
      <button
        type="button"
        class="focus-ring inline-flex h-11 items-center gap-2 rounded-[11px] bg-white px-4 text-[14px] font-bold text-brand-500 shadow-card"
        :aria-expanded="isMobileFiltersOpen"
        aria-controls="mobile-filters-panel"
        :aria-label="isMobileFiltersOpen ? 'بستن فیلتر و مرتب‌سازی' : 'باز کردن فیلتر و مرتب‌سازی'"
        @click="isMobileFiltersOpen = !isMobileFiltersOpen"
      >
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M4 6h16M7 12h10m-7 6h4" />
        </svg>
        فیلتر و مرتب‌سازی
      </button>
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div v-if="isMobileFiltersOpen" id="mobile-filters-panel" class="mb-5 xl:hidden">
        <ProductFilters
          id-prefix="mobile"
          :search="searchInput"
          :categories="selectedCategories"
          :sort="selectedSort"
          :available-categories="categories"
          :total="filteredProducts.length"
          @update:search="searchInput = $event"
          @update:categories="updateCategories"
          @update:sort="updateSort"
          @submit-search="applySearchNow"
          @clear="clearAllFilters"
        />
      </div>
    </Transition>

    <div class="grid items-start gap-5 xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-6" dir="rtl">
      <aside class="sticky top-[112px] hidden xl:block" dir="rtl">
        <ProductFilters
          id-prefix="desktop"
          :search="searchInput"
          :categories="selectedCategories"
          :sort="selectedSort"
          :available-categories="categories"
          :total="filteredProducts.length"
          @update:search="searchInput = $event"
          @update:categories="updateCategories"
          @update:sort="updateSort"
          @submit-search="applySearchNow"
          @clear="clearAllFilters"
        />
      </aside>

      <section class="min-w-0" dir="rtl">
        <ActiveFilters
          class="mb-5"
          :search="querySearch"
          :categories="selectedCategories"
          :sort="selectedSort"
          @remove-search="clearSearch"
          @remove-category="removeCategory"
          @remove-sort="updateSort('default')"
          @clear="clearAllFilters"
        />

        <div v-if="isLoading" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-live="polite" aria-busy="true">
          <span class="sr-only">در حال بارگذاری محصولات</span>
          <ProductCardSkeleton v-for="index in 9" :key="index" />
        </div>

        <StatusPanel
          v-else-if="hasError"
          type="error"
          title="دریافت محصولات با خطا مواجه شد"
          message="اتصال به Fake Store API برقرار نشد. دوباره تلاش کنید."
          action-label="تلاش دوباره"
          @action="refresh"
        />

        <StatusPanel
          v-else-if="!filteredProducts.length"
          type="empty"
          title="محصولی پیدا نشد"
          :message="hasActiveFilters ? 'عبارت جستجو یا فیلترها را تغییر دهید، یا همه فیلترها را حذف کنید.' : 'در حال حاضر محصولی برای نمایش وجود ندارد.'"
          :action-label="hasActiveFilters ? 'حذف فیلترها' : 'تلاش دوباره'"
          @action="hasActiveFilters ? clearAllFilters() : refresh()"
        />

        <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product" />
        </div>
      </section>
    </div>
  </div>
</template>
