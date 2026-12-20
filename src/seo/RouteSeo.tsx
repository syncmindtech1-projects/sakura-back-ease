import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { findRouteSeo, SITE_URL } from "./routes";

/** Pages that belong to a signed-in visitor or the admin: never indexed. */
const PRIVATE_PREFIXES = ["/auth", "/saved-jobs", "/notifications", "/admin"];

const titleCase = (s: string) => s.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

/** Per-page title/description/canonical/OG for every public page. */
export default function RouteSeo() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";

  if (PRIVATE_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`))) {
    return (
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={`${SITE_URL}${path}`} />
      </Helmet>
    );
  }

  let seo = findRouteSeo(path);

  // Category pages (/categories/technology) get their own title and canonical instead of the homepage's.
  const cat = path.match(/^\/categories\/([^/]+)$/);
  if (!seo && cat) {
    const name = titleCase(decodeURIComponent(cat[1]));
    seo = {
      path,
      title: `${name} Jobs in East Africa | JobSphere`,
      description: `Browse current ${name.toLowerCase()} job vacancies in Uganda, Kenya, Tanzania, Rwanda, South Sudan, Ethiopia and Ghana. Apply free.`,
      heading: `${name} jobs`,
      body: "",
    };
  }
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
