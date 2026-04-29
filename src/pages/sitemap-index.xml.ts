// src/pages/sitemap-index.xml.ts
export const prerender = true;

export const GET = async () => {
  const site = "https://rentersrente.no";
  const locales = ["en","hi","es","ru","fr","de","it","pt","bn","ja","ko","ms","pl","id","ar","bg","tr","sv"];

  const staticUrls = [
    { url: site + "/", priority: "1.0", changefreq: "weekly" },
    { url: site + "/about-us/", priority: "0.7", changefreq: "monthly" },
    { url: site + "/contact-us/", priority: "0.6", changefreq: "monthly" },
    { url: site + "/terms/", priority: "0.4", changefreq: "yearly" },
    { url: site + "/privacy/", priority: "0.4", changefreq: "yearly" },
    { url: site + "/sitemap/", priority: "0.5", changefreq: "monthly" },
    { url: site + "/blog/", priority: "0.8", changefreq: "weekly" },
  ];

  const localeUrls = locales.map(lc => ({
    url: `${site}/${lc}/`,
    priority: "0.8",
    changefreq: "weekly",
  }));

  const blogSlugs = [
    "renters-rente-forklart",
    "indeksfond-vs-hoyrentekonto",
    "72-regelen",
  ];
  const blogUrls = blogSlugs.map(slug => ({
    url: `${site}/blog/${slug}/`,
    priority: "0.7",
    changefreq: "monthly",
  }));

  const allUrls = [...staticUrls, ...localeUrls, ...blogUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${allUrls.map(u => `  <url>
    <loc>${u.url}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
};
