import Link from "next/link";
import type { Post } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group block rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:shadow-lg hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
    >
      <div className="mb-3 flex items-center gap-2 text-xs text-zinc-500">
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
      <h2 className="mb-2 text-lg font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400">
        {post.title}
      </h2>
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-3">
        {post.content.split("\n")[0]}
      </p>
      <div className="mt-4 flex items-center gap-1 text-xs text-zinc-400">
        <span>{post.likes} likes</span>
      </div>
    </Link>
  );
}
