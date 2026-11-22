"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const BOTTOM_TABS = [
  { href: "/app/roadmap", label: "Road", icon: "M4 19c3-3 2-7 4-9s5 0 6-3M4 19h16" },
  { href: "/app/timetable", label: "Feed", icon: "M3 5h18M3 12h18M3 19h12" },
  { href: "/app/mining", label: "Mine", icon: "M3 20l7-7M14 4l6 6M4 4l16 16" },
  { href: "/app/profile", label: "Profile", icon: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0" },
];

export default function BottomNavClient() {
  const pathname = usePathname();
  const [mineDot, setMineDot] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function check() {
      try {
        const raw = localStorage.getItem("physi_profile");
        if (!raw) return;
        const uid = JSON.parse(raw)?.id;
        if (!uid) return;
        if (localStorage.getItem("physi_mine_has_new") === "1") {
          setMineDot(true);
          return;
        }
        const r = await fetch("/api/timetable?limit=200", { cache: "no-store" });
        const j = await r.json().catch(() => ({} as any));
        const mine = (j.events ?? []).filter((e: any) => String(e.created_by) === String(uid));
        if (cancelled) return;
        const totalYes = mine.reduce((s: any, e: any) => s + Number(e.vote_weight_yes || 0), 0);
        const last = Number(localStorage.getItem(`physi_mine_seen_${uid}`) || "0");
        if (last > 0 && totalYes > last) setMineDot(true);
      } catch {}
    }
    check();
    const iv = setInterval(check, 30000);
    const onSeen = () => setMineDot(false);
    window.addEventListener("physi-mine-seen", onSeen as any);
    return () => {
      cancelled = true;
      clearInterval(iv);
      window.removeEventListener("physi-mine-seen", onSeen as any);
    };
  }, []);

  const active = (href: string) => pathname === href || pathname?.startsWith(href + "/");

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-[var(--physi-text)] bg-[var(--physi-bg)] md:hidden">
      <div className="mx-auto flex max-w-[560px] items-stretch justify-between px-1.5 py-1.5">
        {BOTTOM_TABS.map((t) => {
          const isMine = t.href === "/app/mining";
          return (
            <a
              key={t.href}
              href={t.href}
              className={`relative flex flex-1 flex-col items-center gap-0.5 border-2 px-1 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.06em] ${
                active(t.href)
                  ? "border-[var(--physi-text)] bg-[var(--physi-lime)] text-[#0b0b0b]"
                  : "border-transparent text-[var(--physi-muted)]"
              }`}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
                <path d={t.icon} />
              </svg>
              {t.label}
              {isMine && mineDot && (
                <span className="absolute right-1.5 top-1 h-2 w-2 bg-[var(--physi-coral)]" />
              )}
            </a>
          );
        })}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
