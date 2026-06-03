import Link from "next/link";
import type { Article } from "@/lib/articles";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group block bg-white rounded-lg overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow"
    >
      <div className="aspect-[16/9] bg-gray-100 relative overflow-hidden">
        {article.image ? (
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-navy-light/5">
            <span className="text-4xl opacity-30">📰</span>
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-teal/10 text-teal-dark">
            {article.category}
          </span>
          <span className="text-xs text-gray-400">
            {new Date(article.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span className="text-xs text-gray-400">{article.readingTime}</span>
        </div>
        <h3 className="font-serif text-lg font-bold text-navy group-hover:text-teal-dark transition-colors mb-2">
          {article.title}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2">{article.description}</p>
      </div>
    </Link>
  );
}
