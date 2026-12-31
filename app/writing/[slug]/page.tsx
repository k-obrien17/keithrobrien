import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost } from "@/lib/writing";
import { ReadingSurface } from "@/components/reading-surface";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.meta.title,
    description: post.meta.excerpt,
    alternates: { canonical: `/writing/${slug}` },
    openGraph: {
      title: post.meta.title,
      description: post.meta.excerpt,
      type: "article",
      publishedTime: post.meta.date || undefined,
      url: `/writing/${slug}`,
      images: [`/writing/${slug}/opengraph-image`],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post || post.meta.draft) notFound();

  const POST_URL = `https://www.keithrobrien.com/writing/${slug}`;
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${POST_URL}#article`,
    headline: post.meta.title,
    description: post.meta.excerpt,
    url: POST_URL,
    ...(post.meta.date
      ? { datePublished: post.meta.date, dateModified: post.meta.date }
      : {}),
    author: {
      "@type": "Person",
      "@id": "https://www.keithrobrien.com/#person",
      name: "Keith O'Brien",
      url: "https://www.keithrobrien.com/about/keith-obrien",
    },
    publisher: {
      "@type": "Person",
      "@id": "https://www.keithrobrien.com/#person",
      name: "Keith O'Brien",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": POST_URL,
    },
    isPartOf: {
      "@id": "https://www.keithrobrien.com/#website",
    },
    inLanguage: "en-US",
  };

  return (
    <ReadingSurface>
      <article className="max-w-[940px] mx-auto px-8 pt-10 pb-24">
        <script type="application/ld+json">{JSON.stringify(articleLd)}</script>
        <Link
          href="/writing"
          className="inline-flex min-h-[44px] items-center text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--color-muted)] transition-opacity hover:opacity-55"
        >
          &larr; writing
        </Link>
        <h1 className="mt-4 text-[44px] leading-[1.05] font-bold tracking-[-0.035em] text-[var(--color-fg)] max-w-[760px]">
          {post.meta.title}
        </h1>
        <p className="mt-4 text-[14px] text-[var(--color-muted)]">
          {post.meta.date} · {post.meta.readingTime}
        </p>
        <div className="prose mt-10">
          <MDXRemote source={post.content} />
        </div>
      </article>
    </ReadingSurface>
  );
}
