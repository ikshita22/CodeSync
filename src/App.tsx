import { useMemo, useState } from 'react';
import type { PlatformId, ProfileData, View } from './types';
import { PLATFORMS, PLATFORM_IDS } from './platforms';
import { DEMO } from './lib/demo';
import { useProfiles } from './hooks/useProfiles';
import { PlatformCard } from './components/PlatformCard';
import { ProfileRow } from './components/ProfileRow';
import { RatingChart } from './components/RatingChart';
import { SolvedChart } from './components/SolvedChart';

export default function App() {
  const [view, setView] = useState<View>('overview');
  const [demoMode, setDemoMode] = useState(false);
  const { conns, connect, disconnect } = useProfiles();
  const refreshAll = () => {
    for (const id of PLATFORM_IDS) {
      if (conns[id].status === 'connected' && conns[id].username) void connect(id, conns[id].username);
    }
  };

  const connectedCount = PLATFORM_IDS.filter((id) => conns[id].status === 'connected').length;
  const orderedPlatformIds = useMemo(
    () =>
      [...PLATFORM_IDS].sort(
        (a, b) => Number(conns[b].status === 'connected') - Number(conns[a].status === 'connected'),
      ),
    [conns],
  );

  // Connected data wins; otherwise fall back to labeled demo data when demo mode is on.
  const profiles = useMemo(() => {
    const out: Partial<Record<PlatformId, ProfileData>> = {};
    for (const id of PLATFORM_IDS) {
      const c = conns[id];
      if (c.status === 'connected' && c.data) out[id] = c.data;
      else if (demoMode && c.status !== 'loading' && c.status !== 'error') out[id] = DEMO[id];
    }
    return out;
  }, [conns, demoMode]);

  return (
    <div className="min-h-screen bg-[#090b10] text-white">
      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#0e1016]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-400 font-mono text-sm font-bold text-white">
              {'</>'}
            </div>
            <div>
              <div className="text-base font-semibold tracking-tight text-white">CodeSync</div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">Overview</div>
            </div>
          </div>

          <nav className="flex items-center gap-2 rounded-full border border-white/5 bg-white/[0.03] p-1">
            {(['overview', 'profiles'] as View[]).map((id) => {
              const active = view === id;
              const label = id === 'overview' ? 'Overview' : 'My Profiles';
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setView(id)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${active ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-200">
              {connectedCount} / {PLATFORM_IDS.length} connected
            </div>
            <label className="flex items-center gap-2 rounded-full border border-white/5 bg-white/[0.02] px-2.5 py-1 text-xs text-zinc-300">
              <input type="checkbox" checked={demoMode} onChange={(e) => setDemoMode(e.target.checked)} className="h-3.5 w-3.5 accent-amber-400" />
              Demo
            </label>
            {view === 'overview' && connectedCount > 0 && (
              <button onClick={refreshAll} className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/5">
                Refresh
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-8">
        {view === 'overview' ? (
          <div className="space-y-6">
            <div className="grid gap-6 xl:grid-cols-2">
              <RatingChart profiles={profiles} />
              <SolvedChart profiles={profiles} />
            </div>
            <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {orderedPlatformIds.map((id) => (
                <PlatformCard
                  key={id}
                  meta={PLATFORMS[id]}
                  conn={conns[id]}
                  profile={profiles[id]}
                  onManage={() => setView('profiles')}
                  onRetry={() => connect(id, conns[id].username)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {PLATFORM_IDS.map((id) => (
              <ProfileRow
                key={id}
                meta={PLATFORMS[id]}
                conn={conns[id]}
                onConnect={(u) => connect(id, u)}
                onDisconnect={() => disconnect(id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
