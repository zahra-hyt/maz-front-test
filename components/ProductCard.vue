<script setup>
import { formatPrice, humanizeCategory } from '~/utils/products'

defineProps({
  product: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="group flex h-full flex-col overflow-hidden rounded-[20px] border border-white bg-white p-2 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-float">
    <NuxtLink :to="`/products/${product.id}`" class="focus-ring relative block overflow-hidden rounded-[16px] bg-soft" :aria-label="`مشاهده ${product.title}`">
      <div class="flex h-56 items-center justify-center p-5 sm:h-52">
        <img
          :src="product.image"
          :alt="product.title"
          class="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
          loading="lazy"
          decoding="async"
        >
      </div>
      <span class="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-ink-700 shadow-sm" dir="ltr">
        {{ formatPrice(product.price) }}
      </span>
    </NuxtLink>

    <div class="flex flex-1 flex-col px-2 pb-2 pt-4">
      <p class="mb-2 text-[11px] font-medium text-ink-500" dir="auto">{{ humanizeCategory(product.category) }}</p>
      <h2 class="line-clamp-2 min-h-[44px] text-sm font-bold leading-6 text-ink-900" dir="auto">{{ product.title }}</h2>
      <div class="mt-3 flex items-center justify-between gap-3 text-xs text-ink-500" dir="ltr">
        <span class="inline-flex items-center gap-1" :aria-label="`rating ${product.rating.rate} out of 5`">
          <svg viewBox="0 0 24 24" class="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true">
            <path d="m12 3 2.75 5.57 6.15.9-4.45 4.33 1.05 6.12L12 17.03l-5.5 2.89 1.05-6.12L3.1 9.47l6.15-.9L12 3Z" />
          </svg>
          {{ product.rating.rate.toFixed(1) }}
        </span>
        <span>{{ product.rating.count }} reviews</span>
      </div>

      <NuxtLink
        :to="`/products/${product.id}`"
        class="focus-ring mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 text-sm font-bold text-brand-500 transition hover:border-brand-500 hover:bg-brand-50"
      >
        مشاهده جزئیات
        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="m14 7-5 5 5 5" />
        </svg>
      </NuxtLink>
    </div>
  </article>
</template>
