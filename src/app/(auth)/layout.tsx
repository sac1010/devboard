import Link from "next/link";
import Header from "@/components/Header";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <div className="mx-auto flex w-full max-w-5xl flex-1 gap-8 px-6 py-10">
        <aside className="hidden w-48 shrink-0 sm:block">
          <nav className="sticky top-10 space-y-2">
            <Link
              href="/dashboard"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              All Posts
            </Link>
            <Link
              href="/dashboard/create"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Create Post
            </Link>
          </nav>
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </>
  );
}
