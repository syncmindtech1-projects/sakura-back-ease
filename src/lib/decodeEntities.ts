const named: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”",
  hellip: "…", bull: "•", middot: "·", copy: "©", reg: "®", trade: "™", euro: "€", pound: "£",
};

const decodeOnce = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi, (m, body: string) => {
    if (body[0] === "#") {
      const code = body[1].toLowerCase() === "x" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : m;
    }
    return named[body.toLowerCase()] ?? m;
  });

/**
 * Turns HTML entities in scraped text into real characters (e.g. "R&amp;D" -> "R&D").
 * Runs twice because some sources double-encode ("&amp;amp;").
 */
export const decodeEntities = (s?: string | null): string => {
  if (!s) return "";
  const once = decodeOnce(s);
  return once.includes("&") ? decodeOnce(once) : once;
};
