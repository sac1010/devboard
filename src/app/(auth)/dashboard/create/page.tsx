import PostForm from "@/components/PostForm";

export const metadata = {
  title: "Create Post",
};

export default function CreatePostPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Create New Post</h1>
      <PostForm mode="create" />
    </div>
  );
}
