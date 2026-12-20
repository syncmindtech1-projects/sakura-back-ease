import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { renderRouteHtml } from "../../prerender";
import { ROUTE_SEO } from "../seo/routes";

describe("prerendered page fallback", () => {
  it("keeps every route's fallback text in HTML without displaying it before React renders", () => {
    const template = readFileSync("index.html", "utf8");

    for (const route of ROUTE_SEO) {
      const html = renderRouteHtml(template, route, `<a href="/">Home</a>`);
      const document = new DOMParser().parseFromString(html, "text/html");
      const fallback = document.querySelector<HTMLElement>("#root > main");

      expect(fallback, route.path).not.toBeNull();
      expect(fallback?.hidden, route.path).toBe(true);
      expect(fallback?.querySelector("h1")?.textContent, route.path).toBe(route.heading);
      expect(fallback?.querySelector("p")?.textContent, route.path).toBe(route.body);
      expect(document.title, route.path).toBe(route.title);
    }
  });
});
