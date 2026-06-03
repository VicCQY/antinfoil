import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { getArticleBySlug, getArticleSlugs } from "@/lib/articles";
import ShareButtons from "@/components/ShareButtons";
import Link from "next/link";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const article = getArticleBySlug(slug);
    return {
      title: article.title,
      description: article.description,
      openGraph: {
        title: article.title,
        description: article.description,
        type: "article",
        publishedTime: article.date,
        authors: [article.author],
        images: article.image ? [article.image] : [],
      },
      twitter: {
        card: "summary_large_image",
        title: article.title,
        description: article.description,
        images: article.image ? [article.image] : [],
      },
    };
  } catch {
    return {};
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;

  let article;
  try {
    article = getArticleBySlug(slug);
  } catch {
    notFound();
  }

  const { content } = await compileMDX({
    source: article.content,
    options: { parseFrontmatter: false },
  });

  return (
    <article className="py-12">
      {/* Article Header */}
      <header className="max-w-3xl mx-auto px-4 sm:px-6 mb-10">
        <Link
          href="/articles"
          className="text-sm text-teal-dark hover:text-teal mb-6 inline-block"
        >
          &larr; Back to Articles
        </Link>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-teal/10 text-teal-dark">
            {article.category}
          </span>
          <span className="text-sm text-gray-400">
            {new Date(article.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span className="text-sm text-gray-400">{article.readingTime}</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-navy leading-tight mb-4">
          {article.title}
        </h1>
        <p className="text-lg text-gray-500 mb-6">{article.description}</p>
        <div className="flex items-center justify-between border-t border-b border-gray-100 py-4">
          <span className="text-sm text-gray-500">By {article.author}</span>
          <ShareButtons title={article.title} slug={slug} />
        </div>
      </header>

      {/* Article Image */}
      {article.image && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-10">
          <img
            src={article.image}
            alt={article.title}
            className="w-full rounded-lg"
          />
        </div>
      )}

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="prose">{content}</div>
      </div>
    </article>
  );
}
