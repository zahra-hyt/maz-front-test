<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article :aria-labelledby="`product-title-${product.id}`" class="group flex h-full flex-col overflow-hidden rounded-[18px] border border-white bg-white p-2.5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-float">
    <NuxtLink
      :to="`/products/${product.id}`"
      tabindex="-1"
      aria-hidden="true"
      class="relative block overflow-hidden rounded-[14px] bg-soft"
    >
      <div class="flex h-[190px] items-center justify-center p-5 sm:h-[185px]">
        <img
          :src="product.image"
          alt=""
          class="h-full w-full object-contain transition duration-300 group-hover:scale-[1.025]"
          loading="lazy"
          decoding="async"
          fetchpriority="low"
          draggable="false"
        >
      </div>
    </NuxtLink>

    <div class="flex flex-1 flex-col px-2 pb-1 pt-3.5">
      <h2 :id="`product-title-${product.id}`" class="line-clamp-2 min-h-[50px] text-[14px] font-bold leading-7 text-ink-900" dir="auto">{{ product.title }}</h2>

      <NuxtLink
        :to="`/products/${product.id}`"
        :aria-label="`مشاهده جزئیات ${product.title}`"
        class="focus-ring mt-3 inline-flex h-[42px] items-center justify-center gap-2 rounded-[11px] border border-slate-200 text-[14px] font-bold text-brand-500 transition hover:border-brand-500 hover:bg-brand-50"
      >
        مشاهده جزئیات
        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="m14 7-5 5 5 5" />
        </svg>
      </NuxtLink>
    </div>
  </article>
</template>
