<script setup>
const props = defineProps({
  error: {
    type: Object,
    required: true
  }
})

const isNotFound = computed(() => Number(props.error?.statusCode) === 404)

useSeoMeta({
  title: () => isNotFound.value ? 'صفحه پیدا نشد | Front Test' : 'خطا | Front Test',
  description: () => isNotFound.value ? 'صفحه یا محصول موردنظر پیدا نشد.' : 'خطایی در نمایش صفحه رخ داده است.',
  robots: 'noindex, nofollow'
})

const handleBack = () => clearError({ redirect: '/products' })
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink-900">
    <a
      href="#main-content"
      class="focus-ring fixed right-4 top-3 z-[100] -translate-y-20 rounded-xl bg-ink-900 px-4 py-2.5 text-[14px] font-bold text-white shadow-float transition focus:translate-y-0"
    >
      پرش به محتوای اصلی
    </a>
    <AppHeader />
    <main id="main-content" class="px-4 py-16" tabindex="-1">
      <div class="mx-auto max-w-2xl">
        <p class="mb-3 text-center text-[13px] font-bold text-brand-500" aria-hidden="true">
          {{ isNotFound ? '404' : error?.statusCode || 'Error' }}
        </p>
        <StatusPanel
          :type="isNotFound ? 'not-found' : 'error'"
          :title="isNotFound ? 'صفحه یا محصول پیدا نشد' : 'خطایی رخ داد'"
          :message="isNotFound ? 'آدرس واردشده معتبر نیست یا محتوای موردنظر دیگر در دسترس نیست.' : 'برای ادامه به فهرست محصولات برگردید.'"
          action-label="فهرست محصولات"
          @action="handleBack"
        />
      </div>
    </main>
    <AppFooter />
  </div>
</template>
