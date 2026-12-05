"use client";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function SearchBarInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(
    searchParams.get("category") || "الكل",
  );

  // ✅ دالة موحّدة لبناء الرابط وتنفيذ الفلترة، تستقبل category كـ parameter
  // عشان نتجنب مشكلة الـ state القديم (stale state) لما نستدعيها من onChange مباشرة
  const applyFilters = (newCategory: string, newQuery: string) => {
    const params = new URLSearchParams();

    if (newQuery.trim()) params.set("search", newQuery.trim());
    if (newCategory && newCategory !== "الكل")
      params.set("category", newCategory);

    router.push(`/products?${params.toString()}`);
  };

  // ✅ فلترة فورية بمجرد اختيار فئة من القائمة
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCategory = e.target.value;
    setCategory(newCategory);
    applyFilters(newCategory, query);
  };

  const handleSearchSubmit = () => {
    applyFilters(category, query);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearchSubmit();
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSearchSubmit();
      }}
      className="flex w-full min-w-0 flex-1 max-w-xl rounded-xl border border-[#dfc4b5] bg-white overflow-hidden h-10 sm:h-11 shadow-inner focus-within:border-[#b36d39] transition-all duration-300"
    >
      <select
        value={category}
        onChange={handleCategoryChange}
        className="bg-[#fbf5f1] border-l border-[#dfc4b5] outline-none px-2 sm:px-4 text-[10px] sm:text-xs font-bold text-[#5c3e31] cursor-pointer shrink-0"
      >
        <option value="الكل">الكل</option>
        <option value="shoes">أحذية</option>
        <option value="electronics">إلكترونيات</option>
        <option value="beauty">جمال</option>
        <option value="clothes">ملابس</option>
        <option value="bags">حقائب</option>
        <option value="watches">ساعات</option>
        <option value="sports">رياضة</option>
        <option value="home">المنزل</option>
        <option value="office">أدوات مكتبية</option>
      </select>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="ابحث عن منتجات، ماركات وأكثر..."
        className="min-w-0 flex-1 px-2 sm:px-4 text-xs sm:text-sm outline-none bg-white text-right text-gray-800"
      />
      <button
        type="submit"
        className="bg-gradient-to-r from-[#d48c56] to-[#b36d39] w-11 sm:w-14 shrink-0 flex items-center justify-center"
      >
        <svg
          className="w-5 h-5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </button>
    </form>
  );
}

// ✅ هذا هو المكوّن الذي يُصدَّر: يلفّ الأصلي بـ Suspense
// فيصير آمناً للاستخدام في أي مكان (Navbar وغيره) أثناء الـ build
export default function SearchBar() {
  return (
    <Suspense fallback={<div className="flex-1 max-w-xl h-11" />}>
      <SearchBarInner />
    </Suspense>
  );
}
