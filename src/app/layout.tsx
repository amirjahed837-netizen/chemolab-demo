import type { Metadata, Viewport } from "next";
import { Vazirmatn } from "next/font/google";
import Backdrop from "@/components/Backdrop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LiquidPointer from "@/components/LiquidPointer";
import { CartProvider } from "@/lib/cart";
import { site } from "@/lib/site";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-vazirmatn",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author, url: site.authorUrl }],
  creator: site.author,
  keywords: ["مواد شیمیایی", "تجهیزات آزمایشگاهی", "شیشه‌آلات آزمایشگاهی", "خرید مواد شیمیایی", "کمولب", "ChemoLab"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: site.url,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f6f8f9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa-IR" dir="rtl" className={vazirmatn.variable}>
      <body className="relative isolate flex min-h-screen flex-col font-sans">
        <CartProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded-xl focus:bg-white focus:p-3 focus:shadow-glass">
            رفتن به محتوای اصلی
          </a>
          <Backdrop />
          <LiquidPointer />
          <div className="border-b border-white/60 bg-white/30 px-4 py-1.5 text-center text-[11px] leading-6 text-slate-600 backdrop-blur-md">
            <span className="me-1.5 inline-block h-1.5 w-1.5 rounded-full bg-amber-400 align-middle" aria-hidden />
            این وب‌سایت یک نسخه نمایشی (Demo) برای نمونه‌کار است — هیچ پرداخت یا سفارش واقعی انجام نمی‌شود.
          </div>
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
