import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x flex flex-col items-center py-24 text-center">
      <p className="text-6xl font-black text-brand-600">۴۰۴</p>
      <h1 className="mt-4 text-xl font-bold text-slate-900">صفحه مورد نظر پیدا نشد</h1>
      <p className="mt-2 text-sm text-slate-500">ممکن است نشانی اشتباه باشد یا محصول حذف شده باشد.</p>
      <Link href="/products" className="btn-primary mt-6">مشاهده محصولات</Link>
    </div>
  );
}
