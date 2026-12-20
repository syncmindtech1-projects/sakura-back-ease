import { createContext, useContext, useState, useCallback, useEffect, useRef, ReactNode } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface SavedJobsContextType {
  savedJobs: Set<string>;
  /** Saves or removes a job and shows a toast with Undo. Pass the title to name the job in the toast. */
  toggleSave: (id: string, title?: string) => void;
  isSaved: (id: string) => boolean;
  savedCount: number;
}

const SavedJobsContext = createContext<SavedJobsContextType | undefined>(undefined);

const GUEST_KEY = "savedJobs";

// Earlier versions of the job list saved bare scraped-job ids; give them the `sc-` prefix.
const normalise = (id: string) => (id.startsWith("sc-") || id.startsWith("posted-") ? id : `sc-${id}`);

const readKey = (key: string): Set<string> => {
  try {
    const stored = localStorage.getItem(key);
    return new Set<string>(stored ? (JSON.parse(stored) as string[]).map(normalise) : []);
  } catch { return new Set(); }
};
const writeKey = (key: string, ids: Set<string>) => {
  try { localStorage.setItem(key, JSON.stringify([...ids])); } catch { /* storage unavailable */ }
};

// The saved_jobs table is added by a migration; the generated types may not include it yet.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const savedTable = () => (supabase as any).from("saved_jobs");

export const SavedJobsProvider = ({ children }: { children: ReactNode }) => {
  const { user, loading: authLoading } = useAuth();
  const userId = user?.id ?? null;
  // Signed-in users keep their own list (per account); guests keep a local one.
  const storageKey = userId ? `savedJobs:${userId}` : GUEST_KEY;
  const keyRef = useRef(storageKey);
  keyRef.current = storageKey;
  const userRef = useRef(userId);
  userRef.current = userId;

  const [savedJobs, setSavedJobs] = useState<Set<string>>(() => readKey(GUEST_KEY));

  // Latest set for use inside callbacks without re-creating them on every change.
  const latest = useRef(savedJobs);
  latest.current = savedJobs;

  const setSaved = useCallback((id: string, on: boolean) => {
    setSavedJobs((prev) => {
      if (prev.has(id) === on) return prev;
      const next = new Set(prev);
      if (on) next.add(id); else next.delete(id);
      writeKey(keyRef.current, next);
      return next;
    });
    const uid = userRef.current;
    if (uid) {
      const req = on
        ? savedTable().upsert({ user_id: uid, job_id: id }, { onConflict: "user_id,job_id", ignoreDuplicates: true })
        : savedTable().delete().eq("user_id", uid).eq("job_id", id);
      Promise.resolve(req).catch(() => { /* kept locally if the server is unreachable */ });
    }
  }, []);

  // Switch lists when the user signs in or out; on sign-in, merge guest + device + account saves.
  useEffect(() => {
    if (authLoading) return;
    if (!userId) { setSavedJobs(readKey(GUEST_KEY)); return; }
    let cancelled = false;
    const key = `savedJobs:${userId}`;
    const local = readKey(key);
    const guest = readKey(GUEST_KEY);
    const merged = new Set<string>([...local, ...guest]);
    setSavedJobs(merged);
    writeKey(key, merged);
    if (guest.size) { try { localStorage.removeItem(GUEST_KEY); } catch { /* ignore */ } }
    (async () => {
      try {
        const { data, error } = await savedTable().select("job_id").eq("user_id", userId);
        if (error || cancelled) return;
        const remote = new Set<string>((data as { job_id: string }[]).map((r) => r.job_id));
        const all = new Set<string>([...merged, ...remote]);
        const missing = [...merged].filter((id) => !remote.has(id));
        if (missing.length) await savedTable().upsert(missing.map((job_id) => ({ user_id: userId, job_id })), { onConflict: "user_id,job_id", ignoreDuplicates: true });
        if (cancelled) return;
        writeKey(key, all);
        setSavedJobs(all);
      } catch { /* offline or table not created yet: keep the local list */ }
    })();
    return () => { cancelled = true; };
  }, [userId, authLoading]);

  const toggleSave = useCallback((id: string, title?: string) => {
    const saving = !latest.current.has(id);
    setSaved(id, saving);
    toast(saving ? "Job saved" : "Removed from saved jobs", {
      description: title,
      duration: 4000,
      action: { label: "Undo", onClick: () => setSaved(id, !saving) },
    });
  }, [setSaved]);

  const isSaved = useCallback((id: string) => savedJobs.has(id), [savedJobs]);

  return (
    <SavedJobsContext.Provider value={{ savedJobs, toggleSave, isSaved, savedCount: savedJobs.size }}>
      {children}
    </SavedJobsContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSavedJobs = () => {
  const ctx = useContext(SavedJobsContext);
  if (!ctx) throw new Error("useSavedJobs must be used within SavedJobsProvider");
  return ctx;
};
