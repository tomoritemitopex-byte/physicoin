"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const LABELS: Record<string, string> = {
  timetable: "Feed",
  verify: "Verify",
  mining: "Mine",
  roadmap: "Road",
  profile: "Profile",
};

const NAV = [
  { href: "/app/roadmap", label: "Road" },
  { href: "/app/timetable", label: "Feed" },
  { href: "/app/mining", label: "Mine" },
  { href: "/app/profile", label: "Profile" },
];

export default function HeaderClient() {
  const pathname = usePathname();
  const [profile, setProfile] = useState<{ id?: string; mining_balance?: string; level?: string; nickname?: string } | null>(null);

  useEffect(() => {
    function read() {
      try {
        const raw = localStorage.getItem("physi_profile");
        if (raw) setProfile(JSON.parse(raw));
      } catch {}
    }
    read();
    window.addEventListener("storage", read);
    return () => window.removeEventListener("storage", read);
  }, []);

  const isProfile = pathname?.startsWith("/app/profile");
  const active = (href: string) => pathname === href || pathname?.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-[var(--physi-text)] bg-[var(--physi-bg)]">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <a href="/" className="flex items-center gap-2.5" aria-label="PHYSI home">
          <span className="grid h-9 w-9 place-items-center border-[3px] border-[var(--physi-text)] bg-[var(--physi-lime)] font-display text-base text-[#0b0b0b] shadow-brutal-sm">
            P
          </span>
          <span className="font-display text-base tracking-tight">PHYSI</span>
          <span className="hidden border-l-2 border-[var(--physi-line)] pl-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--physi-muted)] sm:inline">
            advisory · not official
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((t) => (
            <a
              key={t.href}
              href={t.href}
              className={`border-2 px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition ${
                active(t.href)
                  ? "border-[var(--physi-text)] bg-[var(--physi-lime)] text-[#0b0b0b] shadow-brutal-sm"
                  : "border-transparent hover:border-[var(--physi-text)] hover:bg-[var(--physi-panel)]"
              }`}
            >
              {t.label}
            </a>
          ))}
        </nav>

        <a
          href="/app/profile"
          className={`inline-flex items-center gap-2 border-[3px] px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] shadow-brutal-sm ${
            isProfile
              ? "border-[var(--physi-text)] bg-[var(--physi-lime)] text-[#0b0b0b]"
              : "border-[var(--physi-text)] bg-[var(--physi-panel)]"
          }`}
        >
          <span className="h-2 w-2 bg-[var(--physi-lime)]" />
          <span className="hidden sm:inline">{profile?.nickname ? `@${profile.nickname}` : "Wallet"}</span>
          <span className="text-[var(--physi-muted)]">
            {profile?.mining_balance ? `${Number(profile.mining_balance).toFixed(1)} $PHY` : "connect"}
          </span>
        </a>
      </div>

      <div className="border-t-2 border-[var(--physi-line)] bg-[var(--physi-lime)] text-[#0b0b0b]">
        <p className="mx-auto max-w-[1280px] px-4 py-1 text-center font-mono text-[10px] font-bold uppercase tracking-[0.14em] sm:px-6">
          advisory feed · campus live · <a href="/terms" className="underline">terms</a>
        </p>
      </div>
    </header>
  );
}
