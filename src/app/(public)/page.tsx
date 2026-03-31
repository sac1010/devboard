import { getPosts } from "@/lib/posts";
import SearchPosts from "@/components/SearchPosts";

export const revalidate = 60;

export const metadata = {
  title: "Home",
};

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Latest Posts</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Explore articles about web development, React, and Next.js.
        </p>
      </div>
      <SearchPosts posts={posts} />
    </div>
  );
}
