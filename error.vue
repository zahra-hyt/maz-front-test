<script setup>
defineProps({
  error: {
    type: Object,
    required: true
  }
})

const handleBack = () => clearError({ redirect: '/products' })
</script>

<template>
  <div class="min-h-screen bg-canvas px-4 py-16">
    <div class="mx-auto max-w-2xl">
      <StatusPanel
        :type="error?.statusCode === 404 ? 'not-found' : 'error'"
        :title="error?.statusCode === 404 ? 'صفحه پیدا نشد' : 'خطایی رخ داد'"
        :message="error?.statusCode === 404 ? 'آدرس واردشده وجود ندارد.' : 'برای ادامه به فهرست محصولات برگردید.'"
        action-label="فهرست محصولات"
        @action="handleBack"
      />
    </div>
  </div>
</template>
