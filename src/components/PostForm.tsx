"use client";

import { useActionState } from "react";
import { createPostAction, updatePostAction, type ActionState } from "@/lib/actions";
import SubmitButton from "./SubmitButton";
import type { Post } from "@/lib/posts";

export default function PostForm({
  mode,
  post,
}: {
  mode: "create" | "edit";
  post?: Post;
}) {
  const action =
    mode === "edit" && post
      ? updatePostAction.bind(null, post.slug)
      : createPostAction;

  const [state, formAction] = useActionState<ActionState, FormData>(action, {});

  return (
    <form action={formAction} className="space-y-5 max-w-2xl">
      {state.error && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">
          {state.error}
        </div>
      )}

      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          defaultValue={post?.title}
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800"
          placeholder="My awesome post"
        />
      </div>

      <div>
        <label htmlFor="content" className="mb-1 block text-sm font-medium">
          Content
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={12}
          defaultValue={post?.content}
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800"
          placeholder="Write your post content here..."
        />
      </div>

      <div>
        <label htmlFor="coverImage" className="mb-1 block text-sm font-medium">
          Cover Image Path
        </label>
        <input
          id="coverImage"
          name="coverImage"
          type="text"
          defaultValue={post?.coverImage || "/covers/nextjs.svg"}
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800"
          placeholder="/covers/nextjs.svg"
        />
      </div>

      <SubmitButton pendingText={mode === "create" ? "Creating..." : "Saving..."}>
        {mode === "create" ? "Create Post" : "Save Changes"}
      </SubmitButton>
    </form>
  );
}
