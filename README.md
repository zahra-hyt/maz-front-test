# MAZ Frontend Challenge — Nuxt 3

پیاده‌سازی چالش فنی Frontend با **Nuxt 3 + Vue 3 + Tailwind CSS** و بدون TypeScript. داده‌های محصولات مستقیماً از **Fake Store API** دریافت می‌شوند و رابط کاربری بر اساس ساختار و زبان بصری فایل Figma ارائه‌شده پیاده‌سازی شده است.

## قابلیت‌های پیاده‌سازی‌شده

- صفحه فهرست محصولات در مسیر `/products`
- صفحه جزئیات محصول در مسیر `/products/:id`
- جستجو در `title`، `description` و `category`
- فیلتر چندانتخابی بر اساس دسته‌بندی
- مرتب‌سازی بر اساس قیمت، امتیاز و تعداد رأی
- حذف تکی فیلترها و حذف همه فیلترها
- نگهداری وضعیت جستجو/فیلتر/مرتب‌سازی در Query String برای لینک قابل اشتراک و Back/Forward صحیح مرورگر
- وضعیت‌های Loading، Error، Empty Result و Product Not Found
- منوی موبایل واقعی با باز/بسته شدن، پشتیبانی از Escape و لینک‌های قابل استفاده
- پنل فیلتر موبایل و چیدمان Responsive برای موبایل، تبلت و دسکتاپ
- پنل‌های مرتب‌سازی و دسته‌بندی به‌صورت Accordion واقعی و قابل باز/بسته‌شدن
- تایپوگرافی RTL با Yekan Bakh و سلسله‌مراتب خواناتر برای heading/body
- پیش‌نمایش بزرگ تصویر در صفحه جزئیات محصول
- SEO داینامیک برای لیست و جزئیات: title/description، Open Graph، Twitter Card و canonical اختیاری
- بهینه‌سازی بارگذاری تصویر: lazy loading برای کارت‌ها/assetهای پایین صفحه و high priority برای تصویر اصلی جزئیات
- 404 واقعی Nuxt برای شناسه محصول نامعتبر یا محصول ناموجود
- SSR-friendly data fetching با `useAsyncData`
- دسترسی‌پذیری تکمیل‌شده: Skip Link، labelها، `aria-*`، focus management، focus ring، کنترل کیبورد و دیالوگ تصویر قابل استفاده با Escape/Tab

## اجرا

### پیش‌نیاز

- Node.js 20 یا بالاتر
- npm 10 یا بالاتر

### نصب و اجرا

```bash
npm install
npm run dev
```

سپس پروژه به‌صورت پیش‌فرض روی آدرس زیر در دسترس است:

```text
http://localhost:3000
```

### Build تولید

```bash
npm run build
npm run preview
```

## تنظیم API

به‌صورت پیش‌فرض از این Base URL استفاده می‌شود:

```text
https://fakestoreapi.com
```

در صورت نیاز می‌توان آن را از طریق متغیر محیطی تغییر داد:

```bash
cp .env.example .env
```

```env
NUXT_PUBLIC_API_BASE=https://fakestoreapi.com
NUXT_PUBLIC_SITE_URL=https://your-domain.example
```

## ساختار پروژه

```text
.
├── app.vue
├── assets/
│   └── css/main.css
├── public/
│   └── assets/
│       ├── enamad.png
│       └── samandehi.png
├── components/
│   ├── ActiveFilters.vue
│   ├── AppFooter.vue
│   ├── AppHeader.vue
│   ├── ProductCard.vue
│   ├── ProductCardSkeleton.vue
│   ├── ProductDetailSkeleton.vue
│   ├── ProductFilters.vue
│   └── StatusPanel.vue
├── pages/
│   ├── index.vue
│   └── products/
│       ├── index.vue
│       └── [id].vue
├── utils/
│   └── products.js
├── error.vue
├── nuxt.config.js
├── tailwind.config.js
└── package.json
```

## تصمیم‌های فنی

### 1. Fake Store API مرجع محتوای محصول است

متن‌های محصول، قیمت، تصویر، دسته‌بندی و Rating از API گرفته می‌شوند. متن‌های فارسی داخل طرح فقط برای Chrome رابط کاربری (عنوان فیلتر، دکمه‌ها، breadcrumb، footer و غیره) استفاده شده‌اند. به همین دلیل عنوان و توضیحات محصولات عمداً ترجمه یا با داده نمونه Figma جایگزین نشده‌اند.

### 2. قیمت به USD نمایش داده می‌شود

طرح نمونه قیمت را به تومان نشان می‌دهد، اما Fake Store API واحد پول را در داده محصول به‌صورت عددی ارائه می‌کند و معمولاً به‌عنوان USD مصرف می‌شود. برای جلوگیری از جعل یا تبدیل بدون نرخ مشخص، مقدار API با `Intl.NumberFormat` به USD نمایش داده شده است.

### 3. فیلتر دسته‌بندی چندانتخابی است

هر محصول Fake Store فقط یک category دارد، اما UI طرح از checkbox استفاده می‌کند. بنابراین امکان انتخاب همزمان چند دسته پیاده‌سازی شده تا رفتار فیلتر با کنترل‌های طراحی هم‌خوان باشد.

### 4. مرتب‌سازی Client-side انجام می‌شود

Fake Store API برای sortهای موردنیاز طراحی (قیمت، rating و count) API کامل ندارد. چون مجموعه داده کوچک است، فهرست یک‌بار دریافت و مرتب‌سازی روی Client انجام می‌شود. گزینه‌های موجود:

- پیش‌فرض: `id` صعودی
- قیمت کم به زیاد
- قیمت زیاد به کم
- امتیاز زیاد به کم
- تعداد رأی زیاد به کم

### 5. Query String به‌عنوان state قابل اشتراک استفاده شده است

فیلترها در آدرس ذخیره می‌شوند، برای مثال:

```text
/products?q=shirt&category=men%27s%20clothing&sort=price-asc
```

این انتخاب باعث می‌شود Reload، Back/Forward و اشتراک لینک رفتار قابل پیش‌بینی داشته باشند.

### 6. Figma fidelity و تایپوگرافی

برای نزدیک‌تر شدن به فایل طراحی، Header با ناوبری مرکزی و CTA تماس در سمت چپ، Sidebar فیلتر در سمت راست، Active Filters در ابتدای ستون محصولات و Footer چهارستونه مطابق composition مرجع بازچینی شده‌اند. فونت اصلی رابط `Yekan Bakh` است و از CDN بارگذاری می‌شود؛ fallbackهای فارسی/سیستمی نیز برای خطای شبکه تعریف شده‌اند.

### 7. Responsive behavior

- Desktop: فیلتر ثابت در ستون سمت راست و Grid سه‌ستونه محصول
- Tablet: Grid دو/سه‌ستونه با فیلتر Collapsible
- Mobile: Grid تک‌ستونه/دوستونه متناسب با عرض، فیلتر Collapsible و منوی موبایل تعاملی
- صفحه جزئیات در موبایل rowهای مشخصات را به شکل stacked نمایش می‌دهد.

### 8. SEO و canonical

متادیتای صفحات با `useSeoMeta` به‌صورت داینامیک تنظیم می‌شود. اگر `NUXT_PUBLIC_SITE_URL` در محیط production مقداردهی شود، canonical URL نیز برای Product List و Product Detail تولید می‌شود. در محیط local این مقدار خالی می‌ماند تا canonical اشتباه برای localhost منتشر نشود.

## مدیریت وضعیت‌ها

- **Loading:** Skeleton برای Product List و Product Detail
- **Error:** پیام خطا + Retry
- **Empty:** پیام نتیجه خالی + حذف فیلترها
- **Not Found:** برای ID نامعتبر یا محصول ناموجود، `createError({ statusCode: 404 })` و صفحه خطای واقعی Nuxt
- **Global 404:** فایل `error.vue` با `noindex` برای موتورهای جستجو

## فرضیات و محدودیت‌ها

- دو نشان پایین Footer از فایل طراحی مرجع استخراج و به‌عنوان asset محلی استفاده شده‌اند. Iconها به‌صورت inline SVG هستند. Yekan Bakh از CDN فراخوانی می‌شود و در صورت عدم دسترسی به CDN، fallback سیستم فعال می‌شود.
- pagination اضافه نشده چون Fake Store API در سناریوی اصلی تعداد محصول محدودی برمی‌گرداند و در صورت اضافه‌کردن pagination صرفاً پیچیدگی خارج از scope ایجاد می‌کرد.
- لینک‌های محتوایی Footer نمونه هستند؛ مسیرهای اصلی ارزیابی یعنی Product List و Product Detail واقعی و کامل‌اند.
- عملکرد پروژه به دسترس‌پذیری `fakestoreapi.com` وابسته است و برای خطای شبکه state جدا در نظر گرفته شده است.

## Git history

داخل فایل ZIP پوشه `.git` نیز وجود دارد تا روند پیشرفت با commitهای معنادار قابل مشاهده باشد:

```bash
git log --oneline --decorate
```

برای انتشار روی GitHub:

```bash
git remote add origin https://github.com/<USERNAME>/<REPOSITORY>.git
git branch -M main
git push -u origin main
```

> انتشار Public باید از GitHub account صاحب پروژه انجام شود؛ این خروجی local history را آماده نگه می‌دارد تا همان commitها push شوند.
