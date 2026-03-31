"use client";

export default function PostError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center py-20">
      <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        {error.message || "Failed to load the post."}
      </p>
      <button
        onClick={reset}
        className="rounded-full bg-zinc-900 px-6 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Try Again
      </button>
    </div>
  );
}
