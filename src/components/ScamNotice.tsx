import { ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";

/** Reminder shown next to Apply buttons: JobSphere links to employer sites we don't control. */
const ScamNotice = ({ className = "" }: { className?: string }) => (
  <div
    role="note"
    className={`flex items-start gap-3 rounded-xl border border-orange-300/70 bg-orange-50 px-4 py-3 text-left text-sm text-orange-950 ${className}`}
  >
    <ShieldAlert size={18} className="mt-0.5 shrink-0 text-orange-600" aria-hidden />
    <p className="leading-relaxed">
      <strong className="font-semibold">JobSphere is not responsible for payments asked for by third-party sites.</strong> Apply
      links take you to websites we don't own or control. If a site asks you for payment (application, training,
      interview or "processing" fees), be careful, and <Link to="/contact" className="font-semibold underline underline-offset-2">report it to us</Link>.
    </p>
  </div>
);

export default ScamNotice;
