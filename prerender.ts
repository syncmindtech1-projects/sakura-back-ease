import fs from "fs";
import path from "path";
import type { Plugin } from "vite";
import { ROUTE_SEO, SITE_URL } from "./src/seo/routes";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** After build, writes dist/<route>/index.html with that page's meta tags and real text inside #root (React replaces it on load). */
export default function prerenderRoutes(): Plugin {
  return {
    name: "jobsphere-prerender",
    apply: "build",
    closeBundle() {
      const dist = path.resolve(__dirname, "dist");
      const tpl = fs.readFileSync(path.join(dist, "index.html"), "utf8");
      const nav = ROUTE_SEO.map((r) => `<a href="${r.path}">${esc(r.heading)}</a>`).join(" · ");
      for (const r of ROUTE_SEO) {
        const url = `${SITE_URL}${r.path === "/" ? "/" : r.path}`;
        const t = esc(r.title), d = esc(r.description);
        let html = tpl
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${d}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${t}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${d}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${t}$2`)
          .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${d}$2`);
        const body = `<main><h1>${esc(r.heading)}</h1><p>${esc(r.body)}</p><nav>${nav}</nav></main>`;
        html = html.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${body}</div>`);
        const out = r.path === "/" ? path.join(dist, "index.html") : path.join(dist, r.path.slice(1), "index.html");
        fs.mkdirSync(path.dirname(out), { recursive: true });
        fs.writeFileSync(out, html);
      }
    },
  };
}
