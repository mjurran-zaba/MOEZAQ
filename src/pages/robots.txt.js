// robots.txt dinamis: baris Sitemap ikut host + baseUrl build
// (Vercel: https://moezaq.vercel.app/sitemap.xml, GitHub Pages: https://mjurran-zaba.github.io/MOEZAQ/sitemap.xml).
export function GET({ site }) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, ""); // "" atau "/MOEZAQ"
  // Astro meneruskan `site` sebagai objek URL; fallback ke env SITE lalu hardcode.
  const rawSite = site?.href ?? import.meta.env.SITE ?? "https://moezaq.vercel.app";
  const origin = String(rawSite).replace(/\/$/, "");

  const body = `User-agent: *
Allow: /

Sitemap: ${origin}${base}/sitemap.xml
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
