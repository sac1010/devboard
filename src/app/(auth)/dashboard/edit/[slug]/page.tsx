import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/posts";
import PostForm from "@/components/PostForm";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return { title: `Editing: ${post.title}` };
}

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit Post</h1>
      <PostForm mode="edit" post={post} />
    </div>
  );
}
