<template>
  <footer id="contact" class="mt-16 overflow-hidden rounded-t-[28px] bg-white text-ink-900 shadow-[0_-1px_0_rgba(16,42,67,0.05)]">
    <div class="page-container py-12 lg:py-14">
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <section>
          <h2 class="mb-5 text-base font-bold">دسترسی سریع</h2>
          <ul class="space-y-3 text-sm text-ink-700">
            <li><a class="transition hover:text-brand-500" href="#">درباره ما</a></li>
            <li><NuxtLink class="transition hover:text-brand-500" to="/products">فهرست محصولات</NuxtLink></li>
            <li><a class="transition hover:text-brand-500" href="#contact">تماس با ما</a></li>
            <li><a class="transition hover:text-brand-500" href="#">خدمات پس از فروش</a></li>
          </ul>
        </section>

        <section id="site-guide">
          <h2 class="mb-5 text-base font-bold">راهنمای سایت</h2>
          <ul class="space-y-3 text-sm text-ink-700">
            <li><a class="transition hover:text-brand-500" href="#">قوانین و مقررات</a></li>
            <li><a id="consultation" class="transition hover:text-brand-500" href="mailto:info@example.com">دریافت مشاوره</a></li>
            <li><a class="transition hover:text-brand-500" href="mailto:feedback@example.com">انتقادات و پیشنهادات</a></li>
          </ul>
        </section>

        <section>
          <h2 class="mb-5 text-base font-bold">شبکه‌های اجتماعی</h2>
          <ul class="space-y-3 text-sm text-ink-700">
            <li class="flex items-center gap-2"><span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#6f8ca8] text-xs font-bold text-white">T</span><span>تلگرام</span></li>
            <li class="flex items-center gap-2"><span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#6f8ca8] text-xs font-bold text-white">I</span><span>اینستاگرام</span></li>
            <li class="flex items-center gap-2"><span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#6f8ca8] text-xs font-bold text-white">in</span><span>لینکدین</span></li>
          </ul>
        </section>

        <section class="flex items-end lg:justify-end">
          <p class="max-w-[250px] text-sm leading-7 text-ink-700">هفت روز هفته از ۸ صبح تا ۱۲ شب پاسخگو هستیم.</p>
        </section>
      </div>
    </div>

    <div class="bg-soft">
      <div class="page-container flex flex-col items-center justify-between gap-5 py-7 text-center text-xs leading-6 text-ink-500 sm:flex-row sm:text-right">
        <p>تمامی حقوق مادی و معنوی این نمونه رابط کاربری محفوظ است.</p>
        <div class="flex items-center gap-2" aria-label="شبکه‌های اجتماعی">
          <a href="#" class="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-600" aria-label="Telegram">T</a>
          <a href="#" class="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-600" aria-label="Instagram">I</a>
          <a href="#" class="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 font-bold text-white" aria-label="Twitter">X</a>
          <a href="#" class="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-600" aria-label="LinkedIn">in</a>
        </div>
      </div>
    </div>
  </footer>
</template>
