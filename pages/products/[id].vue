<script setup>
import { formatPrice, humanizeCategory, normalizeProduct } from '~/utils/products'

const route = useRoute()
const config = useRuntimeConfig()
const isPreviewOpen = ref(false)
const previewTrigger = ref(null)
const previewCloseButton = ref(null)

const productId = computed(() => Number(route.params.id))
const isValidId = computed(() => Number.isInteger(productId.value) && productId.value > 0)
const apiBase = computed(() => String(config.public.apiBase || '').replace(/\/$/, ''))
const siteUrl = computed(() => String(config.public.siteUrl || '').replace(/\/$/, ''))

const getStatusCode = (requestError) => Number(
  requestError?.statusCode ||
  requestError?.status ||
  requestError?.response?.status ||
  requestError?.data?.statusCode ||
  0
)

const createProductNotFoundError = () => createError({
  statusCode: 404,
  statusMessage: 'محصول پیدا نشد',
  message: 'شناسه این محصول معتبر نیست یا محصولی با این شناسه وجود ندارد.'
})

const fetchProduct = async () => {
  if (!isValidId.value) throw createProductNotFoundError()

  try {
    const data = await $fetch(`${apiBase.value}/products/${productId.value}`, {
      retry: 1,
      timeout: 12000
    })

    if (!data?.id) throw createProductNotFoundError()
    return normalizeProduct(data)
  } catch (requestError) {
    if (getStatusCode(requestError) === 404) throw createProductNotFoundError()
    throw requestError
  }
}

const { data: product, status, error, refresh } = await useAsyncData(
  `fake-store-product-${route.params.id}`,
  fetchProduct,
  {
    default: () => null,
    watch: [() => route.params.id]
  }
)

if (getStatusCode(error.value) === 404) {
  throw createProductNotFoundError()
}

watch(error, (requestError) => {
  if (getStatusCode(requestError) === 404) {
    showError(createProductNotFoundError())
  }
})

const isLoading = computed(() => status.value === 'pending')
const hasError = computed(() => status.value === 'error' && getStatusCode(error.value) !== 404)

const openPreview = async () => {
  isPreviewOpen.value = true
  await nextTick()
  previewCloseButton.value?.focus()
}

const closePreview = (restoreFocus = true) => {
  if (!isPreviewOpen.value) return
  isPreviewOpen.value = false
  if (restoreFocus) nextTick(() => previewTrigger.value?.focus())
}

const onKeydown = (event) => {
  if (event.key === 'Escape' && isPreviewOpen.value) closePreview()
}

const trapPreviewFocus = () => previewCloseButton.value?.focus()

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

const seoTitle = computed(() => product.value ? `${product.value.title} | Front Test` : 'جزئیات محصول | Front Test')
const seoDescription = computed(() => product.value?.description || 'جزئیات محصول از Fake Store API.')
const canonicalUrl = computed(() => siteUrl.value ? `${siteUrl.value}/products/${route.params.id}` : '')

useSeoMeta({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  ogTitle: () => seoTitle.value,
  ogDescription: () => seoDescription.value,
  ogType: 'website',
  ogUrl: () => canonicalUrl.value || undefined,
  ogImage: () => product.value?.image || undefined,
  ogImageAlt: () => product.value?.title || undefined,
  twitterCard: 'summary_large_image',
  twitterTitle: () => seoTitle.value,
  twitterDescription: () => seoDescription.value,
  twitterImage: () => product.value?.image || undefined,
  robots: 'index, follow'
})

useHead(() => ({
  link: canonicalUrl.value
    ? [{ rel: 'canonical', href: canonicalUrl.value }]
    : []
}))
</script>

<template>
  <div class="page-container py-7 sm:py-9 lg:py-11">
    <nav class="mb-5 flex flex-wrap items-center gap-2 text-[13px] font-medium text-ink-500" aria-label="مسیر صفحه">
      <NuxtLink to="/products" class="focus-ring rounded-lg p-1 transition hover:text-brand-500" aria-label="بازگشت به فهرست محصولات">
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="m4 10 8-6 8 6v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-9Z" />
        </svg>
      </NuxtLink>
      <span aria-hidden="true">‹</span>
      <NuxtLink to="/products" class="focus-ring rounded-lg px-1 py-1 transition hover:text-brand-500">لیست محصولات</NuxtLink>
      <template v-if="product">
        <span aria-hidden="true">‹</span>
        <span class="max-w-[220px] truncate" dir="auto" aria-current="page">{{ product.title }}</span>
      </template>
    </nav>

    <ProductDetailSkeleton v-if="isLoading" />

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
          <img
            :src="product.image"
            :alt="product.title"
            class="h-full w-full object-contain"
            loading="eager"
            decoding="async"
            fetchpriority="high"
            draggable="false"
          >
          <button
            ref="previewTrigger"
            type="button"
            class="focus-ring absolute left-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink-900/60 text-white backdrop-blur transition hover:bg-ink-900/75"
            aria-haspopup="dialog"
            aria-controls="product-image-preview"
            aria-label="نمایش تصویر محصول در اندازه بزرگ"
            @click="openPreview"
          >
            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="5.5" />
              <path d="m15 15 5 5M10.5 8v5M8 10.5h5" />
            </svg>
          </button>
        </div>
      </section>

      <section class="surface-card p-4 sm:p-6 lg:p-7" aria-labelledby="technical-specs-title">
        <h2 id="technical-specs-title" class="mb-5 text-[20px] font-black sm:text-[22px]">مشخصات فنی</h2>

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
          id="product-image-preview"
          class="fixed inset-0 z-[70] flex items-center justify-center bg-ink-900/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-preview-title"
          @click.self="closePreview"
          @keydown.tab.prevent="trapPreviewFocus"
        >
          <div class="relative flex max-h-[92vh] w-full max-w-4xl items-center justify-center rounded-[24px] bg-white p-5 shadow-float sm:p-8">
            <h2 id="product-preview-title" class="sr-only">پیش‌نمایش تصویر {{ product.title }}</h2>
            <button
              ref="previewCloseButton"
              type="button"
              class="focus-ring absolute left-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-ink-700 transition hover:bg-slate-200"
              aria-label="بستن پیش‌نمایش تصویر"
              @click="closePreview"
            >
              <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
            <img
              :src="product.image"
              :alt="`نمای بزرگ ${product.title}`"
              class="max-h-[78vh] max-w-full object-contain"
              loading="lazy"
              decoding="async"
              draggable="false"
            >
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
