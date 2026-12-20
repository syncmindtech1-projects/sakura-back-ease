import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

/**
 * On every page change: scroll to top and show a thin progress bar along the top edge.
 * It never covers or blurs the page, so content stays readable and clickable.
 */
const RouteTransition = () => {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [runKey, setRunKey] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    if (first.current) { first.current = false; return; }
    setRunKey((k) => k + 1);
    setActive(true);
    const t = setTimeout(() => setActive(false), 450);
    return () => clearTimeout(t);
  }, [pathname]);

  if (!active) return null;
  return (
    <div className="fixed inset-x-0 top-0 z-[9999] h-0.5 pointer-events-none" aria-hidden>
      <div key={runKey} className="h-full bg-primary origin-left" style={{ animation: "route-bar 450ms ease-out forwards" }} />
      <style>{`@keyframes route-bar{from{transform:scaleX(0);opacity:1}80%{opacity:1}to{transform:scaleX(1);opacity:0}}`}</style>
    </div>
  );
};
export default RouteTransition;
