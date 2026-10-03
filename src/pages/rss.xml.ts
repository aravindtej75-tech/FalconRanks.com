import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { siteConfig } from "../config/site";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
 const posts = (await getCollection("blog", ({ data }) => !data.draft)).sort(
 (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
 );

 return rss({
 title: `${siteConfig.name} — Local SEO & Web Development Blog for Nagpur Businesses`,
 description: `Expert tips on Local SEO, Google Maps ranking, and web development for businesses in Nagpur, Maharashtra. Published by Falcon Ranks.`,
 site: context.site ?? siteConfig.url,
 items: posts.map((post) => ({
 title: post.data.title,
 description: post.data.description,
 pubDate: post.data.pubDate,
 link: `/blog/${post.id}/`,
 categories: [post.data.category, ...post.data.tags],
 author: `${siteConfig.email} (${post.data.author})`,
 })),
 customData: `<language>en-in</language><managingEditor>${siteConfig.email} (Falcon Ranks)</managingEditor><webMaster>${siteConfig.email} (Falcon Ranks)</webMaster><ttl>60</ttl>`,
 });
}
