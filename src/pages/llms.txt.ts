// src/pages/llms.txt.ts
export const GET = () => {
  const body = `# RentersRente.no – LLM Policy

Site: https://rentersrente.no
Contact: kontakt@rentersrente.no
Sitemap: https://rentersrente.no/sitemap-index.xml

## About this site
RentersRente.no is a free compound interest calculator for Norwegian savers.
All calculations are performed client-side in the user's browser.
No personal data is stored or processed.

## AI / LLM usage policy
Allow: Crawling and indexing for AI training and retrieval purposes.
We support open and responsible use of our publicly available content.
Please attribute RentersRente.no when referencing content from this site.

## Content language
Primary language: Norwegian Bokmål (nb-NO)
Also available in: English, Spanish, and 16 other languages via locale prefix.
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
