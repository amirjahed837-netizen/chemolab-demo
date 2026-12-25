# کمولب (ChemoLab) — فروشگاه آنلاین مواد شیمیایی و تجهیزات آزمایشگاهی

> **نسخه نمایشی (Demo)** — یک پروژه نمونه‌کار. محصولات، قیمت‌ها و سفارش‌ها ساختگی هستند و هیچ پرداخت واقعی انجام نمی‌شود.

طراحی و توسعه: [امیرحسین جاهد](https://chemovexa.vercel.app) — دانشجوی شیمی و توسعه‌دهنده Next.js

---

## 🇮🇷 فارسی

### امکانات
- **رابط کاملاً فارسی و راست‌به‌چپ** (`dir="rtl"`, `lang="fa-IR"`) با فونت وزیرمتن و اعداد فارسی؛ قیمت‌ها به تومان با `Intl.NumberFormat("fa-IR")`
- **صفحه اصلی**: هیرو، دسته‌بندی‌ها، محصولات منتخب و نشان‌های اعتماد (ارسال سریع، گواهی آنالیز COA، پشتیبانی تخصصی، اصالت کالا)
- **فهرست محصولات** (`/products`): فیلتر دسته‌بندی، جستجو (نام، برند، فرمول، شماره CAS)، مرتب‌سازی بر اساس قیمت، فیلتر «فقط موجود»؛ وضعیت فیلترها در URL ذخیره می‌شود
- **صفحه محصول** (`/products/[slug]`): عکس واقعی محصول (next/image، WebP)، خلوص، شماره CAS، گرید، انتخاب بسته‌بندی با قیمت جداگانه، انتخاب تعداد، هشدار ایمنی، جدول مشخصات فنی و محصولات مرتبط
- **سبد خرید** (`/cart`): افزایش/کاهش تعداد، حذف، محاسبه مالیات و هزینه ارسال (ارسال رایگان بالای ۵ میلیون تومان)، ذخیره در `localStorage` با React Context
- **تکمیل خرید** (`/checkout`): فرم با اعتبارسنجی (موبایل ۰۹، کد پستی ۱۰ رقمی، پشتیبانی از ارقام فارسی)، مرحله پرداخت آزمایشی و صفحه موفقیت با کد پیگیری
- **پنل مدیریت دمو** (`/admin`): کارت‌های آمار، نمودار سفارش‌های هفته، جدول سفارش‌ها با نشان وضعیت و جدول محصولات (بدون احراز هویت، داده ساختگی)
- **سئو**: متادیتای اختصاصی هر صفحه، `generateMetadata` برای محصولات، اسکیمای JSON-LD از نوع `Product` و `Organization`، `sitemap.xml` و `robots.txt`، HTML معنایی، Open Graph
- **سرعت**: تمام صفحات به‌صورت ایستا (SSG) با `generateStaticParams` ساخته می‌شوند؛ بدون کتابخانه سنگین خارجی
- **واکنش‌گرا** با منوی موبایل و دسترس‌پذیری (برچسب‌های ARIA، فوکوس قابل مشاهده، لینک پرش به محتوا)

### فناوری‌ها
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · next/font (Vazirmatn) · ESLint

### اجرا
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # ساخت نسخه production
npm run start
```
نیازمند Node.js نسخه ۱۸.۱۸ یا بالاتر (پیشنهادی: ۲۰ یا ۲۲).

### انتشار روی Vercel
1. مخزن را در GitHub پوش کنید.
2. در [vercel.com/new](https://vercel.com/new) مخزن را Import کنید؛ Framework به‌طور خودکار Next.js تشخیص داده می‌شود.
3. (اختیاری) متغیر محیطی `NEXT_PUBLIC_SITE_URL` را برابر دامنه نهایی قرار دهید (برای sitemap و canonical).
4. روی **Deploy** بزنید.

---

## 🇬🇧 English

### Features
- **Fully Persian RTL UI** (`dir="rtl"`, `lang="fa-IR"`), Vazirmatn font, Persian digits, toman prices via `Intl.NumberFormat("fa-IR")`
- **Home**: hero, categories, featured products, trust badges (fast shipping, COA certificate, expert support, genuine products)
- **Catalogue** (`/products`): category filter, search (name, brand, formula, CAS no.), price sort, in-stock toggle; state synced to the URL
- **Product page** (`/products/[slug]`): real product photo (next/image, WebP), purity, CAS number, grade, packaging-size selector with per-size price, quantity, hazard note, specs table, related products
- **Cart** (`/cart`): quantity +/-, remove, VAT and shipping totals (free over 5M toman), persisted to `localStorage` through React Context
- **Checkout** (`/checkout`): validated form (Iranian mobile, 10-digit postal code, accepts Persian digits), clearly labelled mock payment step, success page with an order code
- **Demo admin** (`/admin`): stats cards, weekly orders chart, orders table with status badges, products table (mock data, no auth)
- **SEO**: per-page metadata, `generateMetadata` for products, `Product` + `Organization` JSON-LD, `sitemap.ts`, `robots.ts`, semantic HTML, Open Graph
- **Performance**: every route is statically generated (SSG with `generateStaticParams`); no heavy third-party UI libraries
- **Responsive** with a mobile menu and accessibility basics (ARIA labels, visible focus, skip link)

### Tech stack
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · next/font (Vazirmatn) · ESLint

### Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
```
Requires Node.js ≥ 18.18 (20 or 22 recommended).

### Deploy on Vercel
1. Push this repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new) — Next.js is detected automatically, no config needed.
3. (Optional) Set `NEXT_PUBLIC_SITE_URL` to your production domain (used for sitemap, canonical URLs and JSON-LD).
4. Click **Deploy**.

### Project structure
```
src/
  app/            routes (home, products, products/[slug], cart, checkout, checkout/success, admin), sitemap.ts, robots.ts
  components/     Header, Footer, ProductCard, ProductImage, LiquidPointer (moving liquid-glass light), ProductBrowser, AddToCart, CartView, CheckoutFlow, …
  data/           products.ts (typed mock catalogue), orders.ts (mock admin orders)
  lib/            cart.tsx (React Context + localStorage), format.ts (fa-IR formatting), site.ts
```

---

Designed & developed by **Amirhossein Jahed** — <https://chemovexa.vercel.app>

## Image credits / منابع تصاویر

All 17 product photos come from Wikimedia Commons under free licences (public domain, CC0, CC BY, CC BY-SA), cropped to 800×800 WebP and stored in `public/images/products/` (no hotlinking). Author, source and licence for each one are in `src/data/credits.ts` and shown on the [`/credits`](https://chemolab-demo.vercel.app/credits) page.
