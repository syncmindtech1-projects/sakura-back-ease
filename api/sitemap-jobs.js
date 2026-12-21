// Vercel serverless function: /sitemap-jobs.xml (see the rewrite in vercel.json).
// Lists every published job page. It uses the public (anon) Supabase key, so database
// row-level security still applies; the explicit is_published filter is a second guard.
const SITE = "https://www.jobsphere.net";
const PAGE = 1000; // PostgREST returns at most 1000 rows per request
const MAX_URLS = 45000; // sitemap limit is 50,000 URLs per file

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function fetchAll(base, key, table, prefix, dateCol, filter = "is_published=eq.true") {
  const out = [];
  for (let from = 0; out.length < MAX_URLS; from += PAGE) {
    const url = `${base}/rest/v1/${table}?select=id,${dateCol}&${filter}&order=${dateCol}.desc.nullslast`;
    const res = await fetch(url, {
      headers: { apikey: key, Authorization: `Bearer ${key}`, Range: `${from}-${from + PAGE - 1}` },
    });
    if (!res.ok) throw new Error(`${table}: ${res.status}`);
    const rows = await res.json();
    for (const r of rows) out.push({ loc: `${SITE}/jobs/${prefix}${r.id}`, lastmod: r[dateCol] });
    if (rows.length < PAGE) break;
  }
  return out;
}

export default async function handler(req, res) {
  const base = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!base || !key) {
    res.status(500).setHeader("Content-Type", "text/plain").send("Sitemap is not configured: missing Supabase environment variables.");
    return;
  }
  try {
    const [scraped, posted] = await Promise.all([
      fetchAll(base, key, "jobs", "sc-", "first_seen_at", "status=eq.active"),
      fetchAll(base, key, "posted_jobs", "posted-", "created_at"),
    ]);
    const urls = [...posted, ...scraped].slice(0, MAX_URLS);
    const body =
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      urls
        .map((u) => `  <url><loc>${esc(u.loc)}</loc>${u.lastmod ? `<lastmod>${new Date(u.lastmod).toISOString().slice(0, 10)}</lastmod>` : ""}<changefreq>daily</changefreq><priority>0.6</priority></url>`)
        .join("\n") +
      `\n</urlset>\n`;
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).send(body);
  } catch (e) {
    res.status(502).setHeader("Content-Type", "text/plain").send("Could not build the job sitemap right now.");
  }
}
