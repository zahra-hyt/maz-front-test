<template>
  <div class="space-y-5" role="status" aria-live="polite" aria-busy="true">
    <span class="sr-only">در حال بارگذاری جزئیات محصول</span>

    <section class="surface-card animate-pulse p-4 sm:p-6 lg:p-7" aria-hidden="true">
      <div class="mb-5 h-7 w-2/5 rounded-lg bg-slate-100" />
      <div class="h-[300px] rounded-[18px] bg-slate-100 sm:h-[380px] lg:h-[430px]" />
    </section>

    <section class="surface-card animate-pulse space-y-3 p-4 sm:p-6 lg:p-7" aria-hidden="true">
      <div class="mb-5 h-8 w-40 rounded-lg bg-slate-100" />
      <div class="grid gap-2 sm:grid-cols-[140px_minmax(0,1fr)]">
        <div class="h-14 rounded-xl bg-slate-100" />
        <div class="h-14 rounded-xl bg-slate-100" />
      </div>
      <div class="grid gap-2 sm:grid-cols-[140px_minmax(0,1fr)]">
        <div class="h-24 rounded-xl bg-slate-100" />
        <div class="h-24 rounded-xl bg-slate-100" />
      </div>
      <div v-for="index in 3" :key="index" class="grid gap-2 sm:grid-cols-[140px_minmax(0,1fr)]">
        <div class="h-14 rounded-xl bg-slate-100" />
        <div class="h-14 rounded-xl bg-slate-100" />
      </div>
    </section>
  </div>
</template>
