import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { findRouteSeo, SITE_URL } from "./routes";

/** Per-page title/description/canonical/OG for every static public page. */
export default function RouteSeo() {
  const { pathname } = useLocation();
  const seo = findRouteSeo(pathname);
  if (!seo) return null;
  const url = `${SITE_URL}${seo.path === "/" ? "/" : seo.path}`;
  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
    </Helmet>
  );
}
