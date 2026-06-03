import { Suspense } from "react";
import { getAllArticles } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import CategoryFilter from "@/components/CategoryFilter";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articles",
  description: "Browse all AnTinfoil articles. Myth-busting, fact-checking, and deep dives.",
};

function ArticlesGrid({ category }: { category?: string }) {
  const articles = getAllArticles();
  const filtered = category
    ? articles.filter((a) => a.category === category)
    : articles;

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.length > 0 ? (
        filtered.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))
      ) : (
        <p className="text-gray-400 col-span-full text-center py-12">
          No articles in this category yet.
        </p>
      )}
    </div>
  );
}

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-serif text-3xl sm:text-4xl text-navy mb-2">Articles</h1>
      <p className="text-gray-500 mb-8">
        Explore our myth-busting deep dives and investigations.
      </p>
      <Suspense>
        <CategoryFilter />
      </Suspense>
      <ArticlesGrid category={category} />
    </div>
  );
}
