import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import EmptyState from "@/components/EmptyState";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Bell, CheckCheck } from "lucide-react";
import { motion } from "framer-motion";

interface Notif {
  id: string;
  title: string;
  body: string | null;
  link: string | null;
  read: boolean;
  created_at: string;
  type: string;
}

const Notifications = () => {
  const { user, loading } = useAuth();
  const [items, setItems] = useState<Notif[]>([]);
  const [busy, setBusy] = useState(true);
  const nav = useNavigate();

  useEffect(() => {
    if (!loading && !user) nav("/auth");
  }, [user, loading, nav]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    const load = async () => {
      setBusy(true);
      const { data } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(100);
      if (!cancelled) { setItems((data ?? []) as Notif[]); setBusy(false); }
    };
    load();

    const channel = supabase
      .channel("notifications-page")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications", filter: `user_id=eq.${user.id}` },
        (payload) => setItems((prev) => [payload.new as Notif, ...prev]))
      .subscribe();

    return () => { cancelled = true; supabase.removeChannel(channel); };
  }, [user]);

  const markAllRead = async () => {
    if (!user) return;
    await supabase.from("notifications").update({ read: true }).eq("user_id", user.id).eq("read", false);
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <PageLayout>
      <PageHero
        art={false}
        title={<><Bell className="mr-2 mb-1 inline text-primary" size={28} />Notifications</>}
        subtitle="Latest jobs and updates for you."
      >
        {items.some((n) => !n.read) && (
          <button onClick={markAllRead} className="press inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-primary hover:bg-tint">
            <CheckCheck size={14} /> Mark all read
          </button>
        )}
      </PageHero>

      <section className="py-8 md:py-12 min-h-[40vh]">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          {busy ? (
            <div className="space-y-2" aria-busy="true" aria-label="Loading notifications">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`h-[78px] animate-pulse rounded-xl ${i % 2 ? "bg-cream" : "bg-tint"}`} style={{ animationDelay: `${i * 90}ms` }} />
              ))}
            </div>
          ) : items.length === 0 ? (
            <EmptyState
              icon={Bell}
              title="No notifications yet"
              description="You'll be notified when new jobs are posted."
              action={<Link to="/jobs" className="press rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Browse jobs</Link>}
            />
          ) : (
            <div className="space-y-2">
              {items.map((n, i) => (
                <motion.div key={n.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
                  className={`p-4 rounded-xl border ${n.read ? "bg-card border-border" : "bg-primary/5 border-primary/30"}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">{n.title}</p>
                      {n.body && <p className="text-xs text-muted-foreground mt-1">{n.body}</p>}
                      <p className="text-xs text-muted-foreground mt-2">{new Date(n.created_at).toLocaleString()}</p>
                    </div>
                    {n.link && (
                      <Link to={n.link} className="text-xs font-semibold text-primary hover:underline shrink-0">View →</Link>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default Notifications;
