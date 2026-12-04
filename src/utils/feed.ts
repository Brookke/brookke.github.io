import rss from "@astrojs/rss";

import { getJekyllUrl } from "./jekyll-urls";
import { getPublishedPosts } from "./posts";

// Served at both /rss.xml and the older /blog/feed.xml, which existing
// subscribers may still use, so both stay identical.
export async function createFeed(site: URL | undefined): Promise<Response> {
  const posts = await getPublishedPosts();

  return rss({
    title: "Brooke Hatton's Blog",
    description:
      "Full Stack Developer writing about engineering, life, and technology.",
    site: site ?? "https://brookehatton.com",
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: getJekyllUrl(post.data.title, post.data.categories),
      categories: post.data.categories,
    })),
    customData: "<language>en-GB</language>",
  });
}
