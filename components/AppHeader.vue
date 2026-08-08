<script setup>
const route = useRoute()
const isMenuOpen = ref(false)
const mobileMenuButton = ref(null)

const navItems = [
  { label: 'لیست محصولات', to: '/products', icon: 'grid' },
  { label: 'دریافت مشاوره', to: '/products#consultation', icon: 'cup' },
  { label: 'سوالات متداول', to: '/products#site-guide', icon: 'help' },
  { label: 'تماس با ما', to: '/products#contact', icon: 'phone', accent: true }
]

const closeMenu = (restoreFocus = false) => {
  isMenuOpen.value = false
  if (restoreFocus) nextTick(() => mobileMenuButton.value?.focus())
}

const toggleMenu = async () => {
  if (isMenuOpen.value) {
    closeMenu()
    return
  }

  isMenuOpen.value = true
  await nextTick()
  document.querySelector('#mobile-menu a')?.focus()
}

watch(
  () => route.fullPath,
  () => closeMenu()
)

const onKeydown = (event) => {
  if (event.key === 'Escape' && isMenuOpen.value) closeMenu(true)
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-slate-200/70 bg-white/95 shadow-[0_2px_12px_rgba(16,42,67,0.035)] backdrop-blur">
    <div class="page-container">
      <div class="hidden h-[88px] grid-cols-[1fr_auto_1fr] items-center lg:grid" dir="ltr">
        <a
          href="/products#contact"
          class="focus-ring inline-flex h-11 justify-self-start items-center gap-2 rounded-[12px] bg-brand-500 px-6 text-[14px] font-bold text-white transition hover:bg-brand-600"
          dir="rtl"
        >
          <svg viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M7.6 3.8 10 7.6 7.9 9.7c1.4 2.7 3.7 5 6.4 6.4l2.1-2.1 3.8 2.4c.5.3.7.9.5 1.4-.6 1.7-2 2.7-3.8 2.7C10.1 20.5 3.5 13.9 3.5 7.1c0-1.8 1-3.2 2.7-3.8.5-.2 1.1 0 1.4.5Z" />
          </svg>
          تماس
        </a>

        <nav class="flex items-center gap-7 xl:gap-9" dir="rtl" aria-label="ناوبری اصلی">
          <NuxtLink
            v-for="item in navItems"
            :key="item.label"
            :to="item.to"
            :aria-current="route.path === '/products' && item.to === '/products' ? 'page' : undefined"
            class="group relative inline-flex h-12 items-center gap-2 whitespace-nowrap text-[14px] font-medium transition"
            :class="item.accent ? 'text-brand-500' : 'text-ink-900 hover:text-brand-500'"
          >
            <svg v-if="item.icon === 'grid'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <rect x="4" y="4" width="6" height="6" rx="1.5" />
              <rect x="14" y="4" width="6" height="6" rx="1.5" />
              <rect x="4" y="14" width="6" height="6" rx="1.5" />
              <rect x="14" y="14" width="6" height="6" rx="1.5" />
            </svg>
            <svg v-else-if="item.icon === 'cup'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path d="M6 4h12v4a6 6 0 0 1-12 0V4Z" />
              <path d="M8 18h8M10 14v4m4-4v4M18 6h1.5A2.5 2.5 0 0 1 17 10.5" />
            </svg>
            <svg v-else-if="item.icon === 'help'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path d="M7 4h10a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4h-4l-4 3v-3H7a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z" />
              <path d="M9.7 9a2.4 2.4 0 0 1 4.6.9c0 1.8-2.3 2-2.3 3.4M12 15.4h.01" />
            </svg>
            <svg v-else viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path d="M7.6 3.8 10 7.6 7.9 9.7c1.4 2.7 3.7 5 6.4 6.4l2.1-2.1 3.8 2.4c.5.3.7.9.5 1.4-.6 1.7-2 2.7-3.8 2.7C10.1 20.5 3.5 13.9 3.5 7.1c0-1.8 1-3.2 2.7-3.8.5-.2 1.1 0 1.4.5Z" />
            </svg>
            <span>{{ item.label }}</span>
            <span
              v-if="item.accent"
              class="absolute -bottom-[3px] right-1/2 h-1.5 w-1.5 translate-x-1/2 rounded-full bg-brand-500"
              aria-hidden="true"
            />
          </NuxtLink>
        </nav>

        <div aria-hidden="true" />
      </div>

      <div class="flex h-[72px] items-center justify-between lg:hidden">
        <button
          ref="mobileMenuButton"
          type="button"
          class="focus-ring inline-flex h-11 w-12 items-center justify-center rounded-[11px] border border-brand-500 bg-white text-brand-500"
          :aria-expanded="isMenuOpen"
          aria-controls="mobile-menu"
          :aria-label="isMenuOpen ? 'بستن منوی موبایل' : 'باز کردن منوی موبایل'"
          @click="toggleMenu"
        >
          <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path v-if="!isMenuOpen" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>

        <a
          href="/products#contact"
          class="focus-ring inline-flex h-11 w-12 items-center justify-center rounded-[11px] border border-brand-500 bg-white text-brand-500"
          aria-label="تماس تلفنی"
        >
          <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M7.6 3.8 10 7.6 7.9 9.7c1.4 2.7 3.7 5 6.4 6.4l2.1-2.1 3.8 2.4c.5.3.7.9.5 1.4-.6 1.7-2 2.7-3.8 2.7C10.1 20.5 3.5 13.9 3.5 7.1c0-1.8 1-3.2 2.7-3.8.5-.2 1.1 0 1.4.5Z" />
          </svg>
        </a>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div v-if="isMenuOpen" id="mobile-menu" class="border-t border-slate-100 bg-white px-4 pb-5 pt-3 lg:hidden">
        <nav class="mx-auto flex max-w-[1180px] flex-col gap-1" aria-label="ناوبری موبایل">
          <NuxtLink
            v-for="item in navItems"
            :key="item.label"
            :to="item.to"
            :aria-current="route.path === '/products' && item.to === '/products' ? 'page' : undefined"
            class="focus-ring rounded-xl px-4 py-3 text-[14px] font-semibold text-ink-900 transition hover:bg-brand-50 hover:text-brand-500"
            :class="item.accent ? 'text-brand-500' : ''"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>
