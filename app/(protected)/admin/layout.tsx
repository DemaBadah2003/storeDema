"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t, i18n } = useTranslation();

  const isRtl = i18n.language === "ar";

  const links = [
    { href: "/admin", label: t("admin_link_stats") },
    { href: "/admin/products", label: t("admin_link_products") },
    { href: "/admin/orders", label: t("admin_link_orders") },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen" dir={isRtl ? "rtl" : "ltr"}>
      {/* Sidebar */}
      <aside
        className={`w-full md:w-56 bg-[#5c3e31] text-white flex flex-row md:flex-col py-3 md:py-8 px-3 md:px-4 gap-2 overflow-x-auto md:overflow-visible shrink-0 md:fixed md:top-0 md:h-screen ${
          isRtl ? "md:right-0" : "md:left-0"
        }`}
      >
        <h2 className="hidden md:block text-xl font-black mb-6 text-center">
          {t("admin_panel_title")}
        </h2>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`py-2 px-3 md:px-4 rounded-xl font-bold text-xs sm:text-sm md:text-base transition whitespace-nowrap shrink-0 ${
              pathname === link.href
                ? "bg-[#b36d39] text-white"
                : "hover:bg-[#7a5241]"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </aside>

      {/* Main Content */}
      <main className={`flex-1 min-w-0 bg-[#fdf8f5] p-3 sm:p-5 md:p-8 ${isRtl ? "md:mr-56" : "md:ml-56"}`}>
        {children}
      </main>
    </div>
  );
}