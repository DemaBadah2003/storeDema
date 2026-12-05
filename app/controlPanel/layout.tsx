// app/(auth)/register/controlPanel/layout.tsx
import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100" dir="rtl">
      {/* القائمة الجانبية */}
      <aside className="w-full md:w-64 md:min-h-screen bg-[#232f3e] text-white p-4 md:p-6 shrink-0">
        <h2 className="text-xl font-bold mb-4 md:mb-10">متجر ديما</h2>
        <nav className="flex md:flex-col gap-3 md:gap-4 overflow-x-auto">
          <Link href="/register/controlPanel" className="whitespace-nowrap hover:text-orange-400">الرئيسية</Link>
          <Link href="/register/controlPanel/products" className="whitespace-nowrap hover:text-orange-400">المنتجات</Link>
          <Link href="/register/controlPanel/orders" className="whitespace-nowrap hover:text-orange-400">الطلبات</Link>
        </nav>
      </aside>

      {/* المحتوى */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 md:p-8">{children}</main>
    </div>
  );
}