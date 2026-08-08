<template>
  <footer id="contact" class="mt-16 overflow-hidden rounded-t-[20px] bg-white text-ink-900 shadow-[0_-1px_0_rgba(16,42,67,0.05)]">
    <div class="page-container py-11 lg:py-12">
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.25fr] lg:gap-12" dir="ltr">
        <section dir="rtl">
          <h2 class="mb-5 text-[17px] font-bold leading-7">شبکه‌های اجتماعی</h2>
          <ul class="space-y-3 text-[14px] leading-7 text-ink-700">
            <li class="flex items-center gap-2.5">
              <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#6f8ca8] text-white" aria-hidden="true">
                <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor"><path d="M20.7 3.4 3.8 9.9c-1.2.5-1.2 1.2-.2 1.5l4.3 1.3 1.7 5.2c.2.6.1.9.8.9.5 0 .8-.2 1-.4l2.1-2 4.4 3.2c.8.4 1.4.2 1.6-.8l2.9-13.8c.3-1.2-.5-1.8-1.7-1.6ZM9 12.4l8.4-5.3c.4-.2.8-.1.5.2l-6.9 6.2-.3 3.2L9 12.4Z" /></svg>
              </span>
              <span>تلگرام</span>
            </li>
            <li class="flex items-center gap-2.5">
              <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#6f8ca8] text-white" aria-hidden="true">
                <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </span>
              <span>اینستاگرام</span>
            </li>
            <li class="flex items-center gap-2.5">
              <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#6f8ca8] text-[12px] font-bold text-white" aria-hidden="true">in</span>
              <span>لینکدین</span>
            </li>
          </ul>
        </section>

        <section id="site-guide" dir="rtl">
          <h2 class="mb-5 text-[17px] font-bold leading-7">راهنمای سایت</h2>
          <ul class="space-y-3 text-[14px] leading-7 text-ink-700">
            <li><a class="focus-ring rounded transition hover:text-brand-500" href="#">قوانین و مقررات</a></li>
            <li><a id="consultation" class="focus-ring rounded transition hover:text-brand-500" href="mailto:info@example.com">دریافت مشاوره</a></li>
            <li><a class="focus-ring rounded transition hover:text-brand-500" href="mailto:feedback@example.com">انتقادات و پیشنهادات</a></li>
          </ul>
        </section>

        <section dir="rtl">
          <h2 class="mb-5 text-[17px] font-bold leading-7">دسترسی سریع</h2>
          <ul class="space-y-3 text-[14px] leading-7 text-ink-700">
            <li><a class="focus-ring rounded font-medium text-brand-500 transition hover:text-brand-600" href="#">درباره ما</a></li>
            <li><a class="focus-ring rounded transition hover:text-brand-500" href="#">بلاگ</a></li>
            <li><a class="focus-ring rounded transition hover:text-brand-500" href="#contact">تماس با ما</a></li>
            <li><a class="focus-ring rounded transition hover:text-brand-500" href="#">خدمات پس از فروش</a></li>
          </ul>
        </section>

        <section class="flex items-end lg:justify-start" dir="rtl">
          <p class="max-w-[290px] text-[14px] leading-7 text-ink-700">هفت روز هفته از ۸ صبح تا ۱۲ شب پاسخگو هستیم.</p>
        </section>
      </div>
    </div>

    <div class="bg-soft">
      <div class="page-container grid items-center gap-5 py-7 text-center lg:grid-cols-[auto_1fr_auto] lg:text-right" dir="ltr">
        <div class="flex items-center justify-center gap-3 lg:justify-start" aria-label="نمادهای اعتماد">
          <span class="flex h-[58px] w-[58px] items-center justify-center rounded-[8px] bg-white p-1.5 shadow-sm">
            <img src="/assets/enamad.png" alt="نماد اعتماد" width="46" height="46" class="max-h-full max-w-full object-contain" loading="lazy" decoding="async">
          </span>
          <span class="flex h-[58px] w-[58px] items-center justify-center rounded-[8px] bg-white p-1.5 shadow-sm">
            <img src="/assets/samandehi.png" alt="نشان ساماندهی" width="46" height="46" class="max-h-full max-w-full object-contain" loading="lazy" decoding="async">
          </span>
        </div>

        <div class="mx-auto max-w-[430px]" dir="rtl">
          <p class="text-[13px] leading-7 text-ink-500">تمامی حقوق مادی و معنوی این وبسایت متعلق به مجموعه می‌باشد و هرگونه کپی‌برداری پیگرد قانونی دارد.</p>
          <div class="mt-3 flex items-center justify-center gap-2" aria-label="شبکه‌های اجتماعی">
            <a href="#" class="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-600" aria-label="Telegram">
              <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor"><path d="M20.7 3.4 3.8 9.9c-1.2.5-1.2 1.2-.2 1.5l4.3 1.3 1.7 5.2c.2.6.1.9.8.9.5 0 .8-.2 1-.4l2.1-2 4.4 3.2c.8.4 1.4.2 1.6-.8l2.9-13.8c.3-1.2-.5-1.8-1.7-1.6ZM9 12.4l8.4-5.3c.4-.2.8-.1.5.2l-6.9 6.2-.3 3.2L9 12.4Z" /></svg>
            </a>
            <a href="#" class="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-600" aria-label="Instagram">
              <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="#" class="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-[11px] font-bold text-white" aria-label="Twitter">X</a>
            <a href="#" class="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-600" aria-label="YouTube">
              <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor"><path d="M21 8.2c-.2-1.4-1.1-2.4-2.5-2.6C16.8 5.3 14.3 5.2 12 5.2s-4.8.1-6.5.4C4.1 5.8 3.2 6.8 3 8.2c-.2 1-.3 2.4-.3 3.8s.1 2.8.3 3.8c.2 1.4 1.1 2.4 2.5 2.6 1.7.3 4.2.4 6.5.4s4.8-.1 6.5-.4c1.4-.2 2.3-1.2 2.5-2.6.2-1 .3-2.4.3-3.8s-.1-2.8-.3-3.8ZM10.2 15.3V8.7l5.7 3.3-5.7 3.3Z" /></svg>
            </a>
            <a href="#" class="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-[11px] font-bold text-brand-600" aria-label="LinkedIn">in</a>
          </div>
        </div>

        <div class="hidden min-w-[120px] lg:block" aria-hidden="true" />
      </div>
    </div>
  </footer>
</template>
