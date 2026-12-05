"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";

export default function UserLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const links = [
    { href: "/user/myOrder", label: t("user_home_orders_title"), icon: "📦" },
    { href: "/user/checkout", label: t("user_home_checkout_title"), icon: "🧾" },
  ];

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="flex flex-col md:flex-row min-h-screen bg-[#faf6f2]">
      {/* السايدبار */}
      <aside className="w-full md:w-64 md:min-h-screen bg-[#5c3e31] text-white flex flex-row md:flex-col p-3 sm:p-4 md:p-6 gap-2 overflow-x-auto md:overflow-visible shrink-0">
        <h2 className="hidden md:flex text-lg font-black mb-6 items-center gap-2">
          {t("user_layout_account_title")}
        </h2>

        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-xl font-bold text-xs sm:text-sm transition whitespace-nowrap shrink-0 ${
                isActive
                  ? "bg-[#b36d39] text-white"
                  : "text-[#e8d5c8] hover:bg-[#6e4a3a]"
              }`}
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          );
        })}
      </aside>

      {/* المحتوى */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 md:p-8">{children}</main>
    </div>
  );
}