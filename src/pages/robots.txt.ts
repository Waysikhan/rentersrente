// src/pages/robots.txt.ts
export const GET = () => {
  const body = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: https://rentersrente.no/sitemap-index.xml
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
