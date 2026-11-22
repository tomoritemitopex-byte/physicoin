import { ArrowUpRight, Check, Clock3, Radio, ShieldCheck, Users } from 'lucide-react';
import SignalRadar from '@/components/road/SignalRadar';
import { getStatsData, getTimetableFeed } from '@/lib/data';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

async function LiveStats() {
  const [stats, timetable] = await Promise.all([getStatsData(), getTimetableFeed()]);
  const events = stats.metrics?.events ?? timetable.events.length;
  const verified = stats.metrics?.events_by_status?.verified ?? 0;
  return (
    <div className="flex flex-wrap gap-2">
      <span className="brutal-tag brutal-tag--lime">
        <Radio className="h-3 w-3" /> live feed
      </span>
      <span className="brutal-tag">
        <Check className="h-3 w-3" /> {verified} verified
      </span>
      <span className="brutal-tag">{events} active slips</span>
      <span className="brutal-tag brutal-tag--coral">advisory</span>
    </div>
  );
}

const steps = [
  ['01', 'Post the signal', 'A venue moves, a lecturer changes the time, or a class rep hears the update. Share it once.'],
  ['02', 'Let students verify', 'People who were there confirm or reject the update. The signal gets stronger with every response.'],
  ['03', 'Move with confidence', 'Green means verified. Advisory means check twice. The feed stays useful because trust is visible.'],
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--physi-bg)] text-[var(--physi-text)]">
      {/* top bar */}
      <header className="border-b-[3px] border-[var(--physi-text)]">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="/" className="flex items-center gap-3" aria-label="PHYSI home">
            <span className="grid h-10 w-10 place-items-center border-[3px] border-[var(--physi-text)] bg-[var(--physi-lime)] font-display text-lg text-[#0b0b0b] shadow-brutal-sm">
              P
            </span>
            <span className="font-display text-lg tracking-tight">PHYSI</span>
            <span className="hidden border-l-2 border-[var(--physi-line)] pl-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--physi-muted)] sm:inline">
              campus signal layer
            </span>
          </a>
          <nav className="hidden items-center gap-5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] md:flex">
            <a href="/app/roadmap" className="hover:text-[var(--physi-lime)]">Road</a>
            <a href="/app/timetable" className="hover:text-[var(--physi-lime)]">Feed</a>
            <a href="/app/mining" className="hover:text-[var(--physi-lime)]">Mine</a>
            <a href="/app/profile" className="hover:text-[var(--physi-lime)]">Profile</a>
          </nav>
          <a href="/app/roadmap" className="brutal-btn brutal-btn--ink text-[11px]">
            Open the road →
          </a>
        </div>
      </header>

      {/* marquee */}
      <div className="brutal-marquee" aria-hidden="true">
        <div className="brutal-marquee__track">
          {[0, 1].map((k) => (
            <span key={k} className="inline-flex items-center gap-10">
              <span>● LIVE CAMPUS SIGNAL</span>
              <span>● VERIFY WHAT YOU SEE</span>
              <span>● TRUST IS VISIBLE</span>
              <span>● ADVISORY — NOT OFFICIAL UNIVERSITY COMMUNICATION</span>
              <span>● BUILT BY STUDENTS</span>
            </span>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-[1180px] px-4 sm:px-6">
        {/* hero */}
        <section className="grid gap-10 py-12 lg:grid-cols-[1.06fr_.94fr] lg:items-center lg:py-16">
          <div>
            <LiveStats />
            <p className="kicker mt-8 text-[var(--physi-coral)]">student-powered · advisory by design</p>
            <h1 className="mt-4 text-[15vw] leading-[0.86] tracking-[-0.05em] sm:text-[82px] lg:text-[90px]">
              KNOW THE
              <br />
              MOVE
              <br />
              <span className="inline-block border-[3px] border-[var(--physi-text)] bg-[var(--physi-lime)] px-2 text-[#0b0b0b] shadow-brutal">
                BEFORE
              </span>
              <br />
              YOU MOVE.
            </h1>
            <p className="mt-6 max-w-[540px] text-[15px] leading-7 text-[var(--physi-muted)] sm:text-base">
              PHYSI turns the small campus updates that usually get lost in group chats into a visible,
              verifiable live feed. Post it, let coursemates confirm it, and move with confidence.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="/app/roadmap" className="brutal-btn">
                Enter the live road <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="/app/profile" className="brutal-btn brutal-btn--paper">
                Create a handle
              </a>
              <span className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--physi-muted)]">
                <Clock3 className="h-3.5 w-3.5" /> updated continuously
              </span>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3">
              <div className="border-[3px] border-[var(--physi-text)] bg-[var(--physi-lime)] px-4 py-3 text-[#0b0b0b]">
                <p className="kicker opacity-60">signal</p>
                <p className="font-display mt-1 text-2xl">LIVE</p>
              </div>
              <div className="border-[3px] border-[var(--physi-text)] bg-[var(--physi-panel)] px-4 py-3">
                <p className="kicker text-[var(--physi-muted)]">verified</p>
                <p className="font-display mt-1 text-2xl">VISIBLE</p>
              </div>
              <div className="border-[3px] border-[var(--physi-text)] bg-[var(--physi-coral)] px-4 py-3 text-[#0b0b0b]">
                <p className="kicker opacity-60">official?</p>
                <p className="font-display mt-1 text-2xl">NEVER</p>
              </div>
            </div>
          </div>

          <div>
            <SignalRadar />
            <p className="mt-3 text-center font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--physi-muted)]">
              green means go · confidence is a live property
            </p>
          </div>
        </section>

        {/* protocol */}
        <section className="border-t-[3px] border-[var(--physi-text)] py-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="kicker text-[var(--physi-coral)]">the protocol</p>
              <h2 className="mt-2 text-3xl sm:text-4xl">FROM RUMOUR TO SIGNAL.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[var(--physi-muted)]">
              No pretending the feed is official. No hiding uncertainty. PHYSI makes the strength of every
              update legible.
            </p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {steps.map(([number, title, copy], i) => (
              <article key={number} className={`brutal-card p-5 ${i === 0 ? 'brutal-card--lime text-[#0b0b0b]' : ''}`}>
                <span className="font-mono text-xs font-bold opacity-60">/{number}</span>
                <h3 className="mt-8 text-xl">{title}</h3>
                <p className={`mt-2 text-sm leading-6 ${i === 0 ? 'text-[#0b0b0b]/70' : 'text-[var(--physi-muted)]'}`}>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        {/* doors */}
        <section className="grid gap-4 border-t-[3px] border-[var(--physi-text)] py-10 lg:grid-cols-[1.1fr_.9fr]">
          <div className="brutal-card p-5">
            <p className="kicker text-[var(--physi-coral)]">for the whole campus</p>
            <h2 className="mt-2 text-2xl sm:text-3xl">ONE CALM PLACE FOR WHAT MATTERS RIGHT NOW.</h2>
            <p className="mt-3 max-w-[520px] text-sm leading-6 text-[var(--physi-muted)]">
              The feed is the timetable. The road is the map. The mine is the engine. Same product, three doors.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="brutal-tag">visible trust</span>
              <span className="brutal-tag">built by students</span>
              <span className="brutal-tag brutal-tag--coral">not official</span>
            </div>
          </div>
          <div className="grid gap-3">
            <a href="/app/roadmap" className="brutal-card brutal-card--lime flex items-center justify-between p-5 text-[#0b0b0b]">
              <div>
                <p className="kicker opacity-60">door one</p>
                <h3 className="mt-1 text-2xl">THE ROAD</h3>
              </div>
              <span className="font-display text-4xl">→</span>
            </a>
            <a href="/app/timetable" className="brutal-card flex items-center justify-between p-5">
              <div>
                <p className="kicker text-[var(--physi-muted)]">door two</p>
                <h3 className="mt-1 text-2xl">THE FEED</h3>
              </div>
              <span className="font-display text-4xl text-[var(--physi-lime)]">→</span>
            </a>
            <a href="/app/mining" className="brutal-card brutal-card--ink flex items-center justify-between p-5">
              <div>
                <p className="kicker text-[var(--physi-lime)]">door three</p>
                <h3 className="mt-1 text-2xl">THE MINE</h3>
              </div>
              <span className="font-display text-4xl text-[var(--physi-lime)]">→</span>
            </a>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t-[3px] border-[var(--physi-text)] py-7 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--physi-muted)]">
          <span className="flex items-center gap-2">
            <Users className="h-3.5 w-3.5" /> PHYSI / campus signal layer
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--physi-lime)]" /> points have no cash value ·{' '}
            <a href="/terms" className="underline">terms</a>
          </span>
        </footer>
      </main>
    </div>
  );
}
