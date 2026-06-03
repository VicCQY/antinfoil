"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/lib/categories";

export default function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "All";
  const categories = ["All", ...CATEGORIES];

  function handleClick(category: string) {
    if (category === "All") {
      router.push("/articles");
    } else {
      router.push(`/articles?category=${encodeURIComponent(category)}`);
    }
  }

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => handleClick(cat)}
          className={`text-sm px-4 py-2 rounded-full transition-colors ${
            activeCategory === cat
              ? "bg-navy text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
