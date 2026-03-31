import { getPostBySlug } from "@/lib/posts";
import { notFound } from "next/navigation";
import Modal from "@/components/Modal";
import Link from "next/link";

export default async function PostModal({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <Modal>
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span>{post.author}</span>
          <span>·</span>
          <time dateTime={post.createdAt}>
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </time>
        </div>
        <h2 className="text-2xl font-bold">{post.title}</h2>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-6">
          {post.content.split("\n")[0]}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-sm text-zinc-500">{post.likes} likes</span>
          <Link
            href={`/posts/${post.slug}`}
            className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Read Full Post
          </Link>
        </div>
      </div>
    </Modal>
  );
}
