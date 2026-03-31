"use client";

import { deletePostAction } from "@/lib/actions";

export default function DeleteButton({ slug }: { slug: string }) {
  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this post?")) return;
    await deletePostAction(slug);
  }

  return (
    <button
      onClick={handleDelete}
      className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950"
    >
      Delete
    </button>
  );
}
