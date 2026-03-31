import Link from "next/link";
import { getPosts } from "@/lib/posts";
import { getSession } from "@/lib/auth";
import DeleteButton from "@/components/DeleteButton";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const session = await getSession();
  const allPosts = await getPosts();
  const posts = allPosts.filter((p) => p.author === session?.username);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Your Posts</h1>
        <Link
          href="/dashboard/create"
          className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-zinc-500 py-10 text-center">
          No posts yet. Create your first post!
        </p>
      ) : (
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          {posts.map((post) => (
            <div key={post.slug} className="flex items-center justify-between p-4">
              <div>
                <Link
                  href={`/posts/${post.slug}`}
                  className="font-medium hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {post.title}
                </Link>
                <p className="text-xs text-zinc-500 mt-1">
                  {new Date(post.createdAt).toLocaleDateString()} · {post.likes} likes
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/dashboard/edit/${post.slug}`}
                  className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
                >
                  Edit
                </Link>
                <DeleteButton slug={post.slug} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
