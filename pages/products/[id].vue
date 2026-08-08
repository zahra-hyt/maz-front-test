<script setup>
import { formatPrice, humanizeCategory, normalizeProduct } from '~/utils/products'

const route = useRoute()
const config = useRuntimeConfig()
const isPreviewOpen = ref(false)

const productId = computed(() => Number(route.params.id))
const isValidId = computed(() => Number.isInteger(productId.value) && productId.value > 0)
const apiBase = computed(() => String(config.public.apiBase || '').replace(/\/$/, ''))

const { data: product, status, error, refresh } = await useAsyncData(
  `fake-store-product-${route.params.id}`,
  async () => {
    if (!isValidId.value) return null
    const data = await $fetch(`${apiBase.value}/products/${productId.value}`, { retry: 1, timeout: 12000 })
    return data?.id ? normalizeProduct(data) : null
  },
  {
    default: () => null,
    watch: [() => route.params.id]
  }
)

const errorStatus = computed(() => Number(error.value?.statusCode || error.value?.status || 0))
const isLoading = computed(() => status.value === 'pending')
const isNotFound = computed(() => {
  if (!isValidId.value) return true
  if (errorStatus.value === 404) return true
  return status.value === 'success' && !product.value
})
const hasError = computed(() => status.value === 'error' && !isNotFound.value)

const closePreview = () => {
  isPreviewOpen.value = false
}

const onKeydown = (event) => {
  if (event.key === 'Escape') closePreview()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

useSeoMeta({
  title: () => product.value ? `${product.value.title} | Front Test` : 'جزئیات محصول | Front Test',
  description: () => product.value?.description || 'جزئیات محصول از Fake Store API.'
})
</script>

<template>
  <div class="page-container py-7 sm:py-9 lg:py-11">
    <nav class="mb-5 flex flex-wrap items-center gap-2 text-[13px] font-medium text-ink-500" aria-label="مسیر صفحه">
      <NuxtLink to="/products" class="focus-ring rounded-lg p-1 transition hover:text-brand-500" aria-label="خانه">
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="m4 10 8-6 8 6v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-9Z" />
        </svg>
      </NuxtLink>
      <span aria-hidden="true">‹</span>
      <NuxtLink to="/products" class="focus-ring rounded-lg px-1 py-1 transition hover:text-brand-500">لیست محصولات</NuxtLink>
      <template v-if="product">
        <span aria-hidden="true">‹</span>
        <span class="max-w-[220px] truncate" dir="auto">{{ product.title }}</span>
      </template>
    </nav>

    <div v-if="isLoading" class="space-y-5" aria-label="در حال بارگذاری جزئیات محصول">
      <div class="surface-card animate-pulse p-5 sm:p-7">
        <div class="mb-5 mr-auto h-6 w-2/5 rounded bg-slate-100" />
        <div class="h-[340px] rounded-[18px] bg-slate-100" />
      </div>
      <div class="surface-card animate-pulse space-y-3 p-5 sm:p-7">
        <div class="h-7 w-40 rounded bg-slate-100" />
        <div v-for="index in 5" :key="index" class="h-14 rounded-xl bg-slate-100" />
      </div>
    </div>

    <StatusPanel
      v-else-if="isNotFound"
      type="not-found"
      title="محصول پیدا نشد"
      message="شناسه این محصول معتبر نیست یا محصولی با این شناسه در Fake Store API وجود ندارد."
      action-label="بازگشت به فهرست محصولات"
      @action="navigateTo('/products')"
    />

    <StatusPanel
      v-else-if="hasError"
      type="error"
      title="دریافت جزئیات محصول با خطا مواجه شد"
      message="اتصال به Fake Store API برقرار نشد. دوباره تلاش کنید."
      action-label="تلاش دوباره"
      @action="refresh"
    />

    <div v-else-if="product" class="space-y-5">
      <section class="surface-card p-4 sm:p-6 lg:p-7">
        <h1 class="mb-5 text-[20px] font-black leading-9 sm:text-[22px] lg:text-[24px]" dir="auto">{{ product.title }}</h1>

        <div class="relative flex h-[300px] items-center justify-center overflow-hidden rounded-[18px] bg-soft p-7 sm:h-[380px] sm:p-10 lg:h-[430px]">
          <img :src="product.image" :alt="product.title" class="h-full w-full object-contain" decoding="async">
          <button
            type="button"
            class="focus-ring absolute left-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink-900/60 text-white backdrop-blur transition hover:bg-ink-900/75"
            aria-label="نمایش تصویر در اندازه بزرگ"
            @click="isPreviewOpen = true"
          >
            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="5.5" />
              <path d="m15 15 5 5M10.5 8v5M8 10.5h5" />
            </svg>
          </button>
        </div>
      </section>

      <section class="surface-card p-4 sm:p-6 lg:p-7">
        <h2 class="mb-5 text-[20px] font-black sm:text-[22px]">مشخصات فنی</h2>

        <dl class="space-y-2.5">
          <div class="grid gap-2 sm:grid-cols-[140px_minmax(0,1fr)]">
            <dt class="rounded-xl bg-soft px-4 py-4 text-[14px] font-medium text-ink-500">قیمت</dt>
            <dd class="rounded-xl bg-soft px-4 py-4 text-[15px] font-bold text-ink-900" dir="ltr">{{ formatPrice(product.price) }}</dd>
          </div>

          <div class="grid gap-2 sm:grid-cols-[140px_minmax(0,1fr)]">
            <dt class="rounded-xl bg-soft px-4 py-4 text-[14px] font-medium text-ink-500">توضیحات</dt>
            <dd class="rounded-xl bg-soft px-4 py-4 text-[15px] leading-8 text-ink-900" dir="auto">{{ product.description }}</dd>
          </div>

          <div class="grid gap-2 sm:grid-cols-[140px_minmax(0,1fr)]">
            <dt class="rounded-xl bg-soft px-4 py-4 text-[14px] font-medium text-ink-500">دسته‌بندی</dt>
            <dd class="rounded-xl bg-soft px-4 py-4 text-[15px] font-semibold text-ink-900" dir="auto">{{ humanizeCategory(product.category) }}</dd>
          </div>

          <div class="grid gap-2 sm:grid-cols-[140px_minmax(0,1fr)]">
            <dt class="rounded-xl bg-soft px-4 py-4 text-[14px] font-medium text-ink-500">امتیاز</dt>
            <dd class="rounded-xl bg-soft px-4 py-4 text-[15px] font-semibold text-ink-900" dir="ltr">{{ product.rating.rate.toFixed(1) }} / 5</dd>
          </div>

          <div class="grid gap-2 sm:grid-cols-[140px_minmax(0,1fr)]">
            <dt class="rounded-xl bg-soft px-4 py-4 text-[14px] font-medium text-ink-500">تعداد رأی</dt>
            <dd class="rounded-xl bg-soft px-4 py-4 text-[15px] font-semibold text-ink-900" dir="ltr">{{ product.rating.count }}</dd>
          </div>
        </dl>
      </section>
    </div>

    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isPreviewOpen && product"
          class="fixed inset-0 z-[70] flex items-center justify-center bg-ink-900/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="پیش‌نمایش تصویر محصول"
          @click.self="closePreview"
        >
          <div class="relative flex max-h-[92vh] w-full max-w-4xl items-center justify-center rounded-[24px] bg-white p-5 shadow-float sm:p-8">
            <button
              type="button"
              class="focus-ring absolute left-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-ink-700 transition hover:bg-slate-200"
              aria-label="بستن پیش‌نمایش"
              @click="closePreview"
            >
              <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
            <img :src="product.image" :alt="product.title" class="max-h-[78vh] max-w-full object-contain">
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
