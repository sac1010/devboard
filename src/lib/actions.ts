"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { verifyCredentials } from "./auth";
import { createPost, updatePost, deletePost, likePost } from "./posts";

export type ActionState = {
  error?: string;
  success?: boolean;
};

export async function loginAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  if (!username || !password) {
    return { error: "Username and password are required." };
  }

  if (!verifyCredentials(username, password)) {
    return { error: "Invalid credentials." };
  }

  const session = btoa(JSON.stringify({ username }));
  const cookieStore = await cookies();
  cookieStore.set("session", session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24, // 1 day
  });

  redirect("/dashboard");
}

export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  redirect("/");
}

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createPostAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const coverImage = (formData.get("coverImage") as string) || "/covers/nextjs.svg";

  if (!title || !content) {
    return { error: "Title and content are required." };
  }

  const slug = slugify(title);

  await createPost({
    slug,
    title,
    content,
    author: "admin",
    coverImage,
    createdAt: new Date().toISOString(),
  });

  revalidatePath("/");
  redirect("/dashboard");
}

export async function updatePostAction(
  slug: string,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const coverImage = formData.get("coverImage") as string;

  if (!title || !content) {
    return { error: "Title and content are required." };
  }

  await updatePost(slug, { title, content, coverImage });

  revalidatePath("/");
  revalidatePath(`/posts/${slug}`);
  redirect("/dashboard");
}

export async function deletePostAction(slug: string): Promise<void> {
  await deletePost(slug);
  revalidatePath("/");
  redirect("/dashboard");
}

export async function likePostAction(slug: string): Promise<number> {
  const newCount = await likePost(slug);
  revalidatePath(`/posts/${slug}`);
  return newCount;
}
