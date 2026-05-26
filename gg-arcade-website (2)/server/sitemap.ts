import * as db from "./db";

export interface SitemapUrl {
  loc: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

export async function generateSitemap(): Promise<string> {
  const baseUrl = "https://ggarcadeai.com";
  const urls: SitemapUrl[] = [];

  // Static pages
  urls.push(
    { loc: `${baseUrl}/`, changefreq: 'weekly', priority: 1.0 },
    { loc: `${baseUrl}/configure`, changefreq: 'monthly', priority: 0.9 },
    { loc: `${baseUrl}/services`, changefreq: 'monthly', priority: 0.8 },
    { loc: `${baseUrl}/gallery`, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/videos`, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/blog`, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/contact`, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/faq`, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/track-order`, changefreq: 'monthly', priority: 0.5 },
    { loc: `${baseUrl}/arcade-assistant`, changefreq: 'monthly', priority: 0.6 },
    { loc: `${baseUrl}/free-guide`, changefreq: 'monthly', priority: 0.7 }
  );

  // Emulation Guides (High SEO Value)
  urls.push(
    { loc: `${baseUrl}/emulation-guides`, changefreq: 'monthly', priority: 0.9 },
    { loc: `${baseUrl}/emulation-guides/mame`, changefreq: 'monthly', priority: 0.8 },
    { loc: `${baseUrl}/emulation-guides/retroarch`, changefreq: 'monthly', priority: 0.8 },
    { loc: `${baseUrl}/emulation-guides/duckstation`, changefreq: 'monthly', priority: 0.8 },
    { loc: `${baseUrl}/emulation-guides/dolphin`, changefreq: 'monthly', priority: 0.8 }
  );

  // Dynamic blog posts
  try {
    const blogPosts = await db.getAllBlogPosts();
    for (const post of blogPosts) {
      if (post.status === 'published') {
        urls.push({
          loc: `${baseUrl}/blog/${post.slug}`,
          lastmod: post.updatedAt ? new Date(post.updatedAt).toISOString().split('T')[0] : undefined,
          changefreq: 'monthly',
          priority: 0.7
        });
      }
    }
  } catch (error) {
    console.error('[Sitemap] Failed to fetch blog posts:', error);
  }

  // Generate XML
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    ${url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : ''}
    ${url.changefreq ? `<changefreq>${url.changefreq}</changefreq>` : ''}
    ${url.priority !== undefined ? `<priority>${url.priority}</priority>` : ''}
  </url>`).join('\n')}
</urlset>`;

  return xml;
}
