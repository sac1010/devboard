"use client";

import { useState, useTransition } from "react";
import { likePostAction } from "@/lib/actions";

export default function LikeButton({
  slug,
  initialLikes,
}: {
  slug: string;
  initialLikes: number;
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [hasLiked, setHasLiked] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleLike() {
    if (hasLiked) return;
    setLikes((prev) => prev + 1);
    setHasLiked(true);

    startTransition(async () => {
      const newCount = await likePostAction(slug);
      setLikes(newCount);
    });
  }

  return (
    <button
      onClick={handleLike}
      disabled={hasLiked || isPending}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        hasLiked
          ? "border-red-200 bg-red-50 text-red-600 dark:border-red-800 dark:bg-red-950 dark:text-red-400"
          : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
      } disabled:cursor-not-allowed`}
    >
      <span>{hasLiked ? "\u2764\uFE0F" : "\u2661"}</span>
      <span>{likes}</span>
    </button>
  );
}
