<template>
  <div class="min-h-screen bg-canvas text-ink-900">
    <a
      href="#main-content"
      class="focus-ring fixed right-4 top-3 z-[100] -translate-y-20 rounded-xl bg-ink-900 px-4 py-2.5 text-[14px] font-bold text-white shadow-float transition focus:translate-y-0"
    >
      پرش به محتوای اصلی
    </a>

    <AppHeader />
    <main id="main-content" tabindex="-1">
      <NuxtPage />
    </main>
    <AppFooter />
  </div>
</template>
