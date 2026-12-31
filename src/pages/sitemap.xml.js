// Sitemap yang ikut baseUrl build (Vercel: "/", GitHub Pages: "/MOEZAQ").
// Sebelumnya tidak ada sitemap sama sekali.
export function GET({ site }) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, ""); // "" atau "/MOEZAQ"
  // Astro meneruskan `site` sebagai objek URL; fallback ke env SITE lalu hardcode.
  const rawSite = site?.href ?? import.meta.env.SITE ?? "https://moezaq.vercel.app";
  const origin = String(rawSite).replace(/\/$/, "");
  const pageUrl = `${origin}${base}/`;
  const lastmod = new Date().toISOString().slice(0, 10);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${pageUrl}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
