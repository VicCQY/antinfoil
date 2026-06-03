import Link from "next/link";
import { getAllArticles } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";

export default function HomePage() {
  const articles = getAllArticles();
  const featured = articles[0];
  const recent = articles.slice(1, 7);

  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl mb-6">
            Myth is overrated,
            <br />
            truth is overhated.
          </h1>
          <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-8">
            We dig into the stories behind the headlines, bust myths, and
            uncover the facts that matter.
          </p>
          <Link
            href="/articles"
            className="inline-block bg-teal hover:bg-teal-dark text-white font-medium px-8 py-3 rounded-full transition-colors"
          >
            Read Articles
          </Link>
        </div>
      </section>

      {/* Featured Article */}
      {featured && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-12">
          <Link
            href={`/articles/${featured.slug}`}
            className="group block bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="grid md:grid-cols-2">
              <div className="aspect-[16/10] md:aspect-auto bg-gray-100 relative overflow-hidden">
                {featured.image ? (
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center min-h-[250px]">
                    <span className="text-6xl opacity-20">📰</span>
                  </div>
                )}
              </div>
              <div className="p-8 sm:p-10 flex flex-col justify-center">
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-teal/10 text-teal-dark w-fit mb-4">
                  {featured.category}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-navy group-hover:text-teal-dark transition-colors mb-3">
                  {featured.title}
                </h2>
                <p className="text-gray-500 mb-4 line-clamp-3">
                  {featured.description}
                </p>
                <div className="text-sm text-gray-400 flex items-center gap-3">
                  <span>
                    {new Date(featured.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span>&middot;</span>
                  <span>{featured.readingTime}</span>
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Recent Articles */}
      {recent.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl text-navy">Recent Articles</h2>
            <Link
              href="/articles"
              className="text-sm text-teal-dark hover:text-teal font-medium"
            >
              View all &rarr;
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recent.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
