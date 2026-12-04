import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

// Drafts stay visible in dev so they can be previewed, but are never built
// into production pages, listings or feeds.
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection("blog", ({ data }) =>
    import.meta.env.PROD ? data.draft !== true : true,
  );

  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
