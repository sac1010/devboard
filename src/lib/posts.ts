import fs from "fs";
import path from "path";

export type Post = {
  slug: string;
  title: string;
  content: string;
  author: string;
  coverImage: string;
  createdAt: string;
  likes: number;
};

const dataPath = path.join(process.cwd(), "src/data/posts.json");

function readPosts(): Post[] {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw);
}

function writePosts(posts: Post[]) {
  fs.writeFileSync(dataPath, JSON.stringify(posts, null, 2));
}

export async function getPosts(): Promise<Post[]> {
  const posts = readPosts();
  return posts.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const posts = readPosts();
  return posts.find((p) => p.slug === slug);
}

export async function getAllSlugs(): Promise<string[]> {
  const posts = readPosts();
  return posts.map((p) => p.slug);
}

export async function createPost(
  post: Omit<Post, "likes">
): Promise<Post> {
  const posts = readPosts();
  const newPost: Post = { ...post, likes: 0 };
  posts.push(newPost);
  writePosts(posts);
  return newPost;
}

export async function updatePost(
  slug: string,
  data: Partial<Post>
): Promise<Post> {
  const posts = readPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) throw new Error("Post not found");
  posts[index] = { ...posts[index], ...data };
  writePosts(posts);
  return posts[index];
}

export async function deletePost(slug: string): Promise<void> {
  const posts = readPosts();
  const filtered = posts.filter((p) => p.slug !== slug);
  writePosts(filtered);
}

export async function likePost(slug: string): Promise<number> {
  const posts = readPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error("Post not found");
  post.likes += 1;
  writePosts(posts);
  return post.likes;
}
