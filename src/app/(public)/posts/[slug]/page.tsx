import { notFound } from "next/navigation";
import { getPostBySlug, getAllSlugs } from "@/lib/posts";
import LikeButton from "@/components/LikeButton";
import type { Metadata } from "next";

export const revalidate = 120;

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.content.slice(0, 160),
    openGraph: {
      title: post.title,
      description: post.content.slice(0, 160),
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <article className="mx-auto max-w-2xl">
      <header className="mb-8">
        <div className="mb-4 flex items-center gap-2 text-sm text-zinc-500">
          <span>{post.author}</span>
          <span>·</span>
          <time dateTime={post.createdAt}>
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {post.title}
        </h1>
      </header>
      <div className="prose prose-zinc dark:prose-invert max-w-none">
        {post.content.split("\n").map((paragraph, i) =>
          paragraph.trim() ? (
            <p key={i} className="mb-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
              {paragraph}
            </p>
          ) : null
        )}
      </div>
      <div className="mt-10 border-t border-zinc-200 pt-6 dark:border-zinc-800">
        <LikeButton slug={post.slug} initialLikes={post.likes} />
      </div>
    </article>
  );
}
