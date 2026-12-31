// Manifest PWA yang ikut baseUrl build (Vercel: "/", GitHub Pages: "/MOEZAQ").
// Sebelumnya manifest.json statis meng-hardcode "/MOEZAQ/" sehingga ikon PWA 404 di Vercel.
export function GET() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, ""); // "" atau "/MOEZAQ"

  const manifest = {
    name: "MOEZAQ – For Honor",
    short_name: "MOEZAQ",
    description: "For Honor, Villain doesn't born, he made",
    start_url: `${base}/`,
    scope: `${base}/`,
    display: "standalone",
    background_color: "#05070a",
    theme_color: "#05070a",
    icons: [
      {
        src: `${base}/assets/shield_192.png`,
        sizes: "192x192",
        type: "image/png",
        purpose: "any maskable",
      },
      {
        src: `${base}/assets/shield_512.png`,
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2) + "\n", {
    headers: { "Content-Type": "application/manifest+json; charset=utf-8" },
  });
}
