import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

declare global {
  interface Window { adsbygoogle?: unknown[] }
}

/** Responsive AdSense unit; re-requests an ad on each route change. */
export default function AdSenseSlot({ slot, className }: { slot: string; className?: string }) {
  const { pathname } = useLocation();
  const ref = useRef<HTMLModElement>(null);
  useEffect(() => {
    if (ref.current?.getAttribute("data-adsbygoogle-status")) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blocked or not ready */
    }
  }, [pathname]);
  return (
    <div className={className} style={{ minHeight: 280 }}>
      <ins
        key={pathname}
        ref={ref}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-4419312922428541"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
