'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, TrainFront } from 'lucide-react';

import { Skeleton } from '@/components/ui/primitives';
import { LanguagePicker } from '@/components/LanguagePicker';
import { useT } from '@/lib/i18n';
import type { Server } from '@/lib/simrail/types';
import { cn } from '@/lib/utils';

/**
 * Full-screen server picker shown before the map.
 *
 * Choosing a server is not optional — every data hook is keyed by it — so it is
 * a gate rather than a control tucked into the header. Selecting a card enters
 * the map immediately; there is no separate confirm step. A region pill row
 * (rather than stacked per-region sections) keeps this a single flat grid, so
 * scanning it stays quick regardless of how many servers exist.
 */

interface ServerGateProps {
  servers: Server[];
  isLoading: boolean;
  onSelect: (code: string) => void;
  /** Current accent hex, e.g. `"#38bdf8"` — used for tinted card badges. */
  accent: string;
}

const ALL_REGIONS = '__all__';

export function ServerGate({ servers, isLoading, onSelect, accent }: ServerGateProps) {
  const t = useT();
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState(ALL_REGIONS);
  const [entering, setEntering] = useState<string | null>(null);

  const regions = useMemo(() => [...new Set(servers.map((s) => s.region))].sort(), [servers]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return servers.filter((s) => {
      if (region !== ALL_REGIONS && s.region !== region) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.region.toLowerCase().includes(q)
      );
    });
  }, [servers, query, region]);

  // Let the press animation land before the map mounts and steals the frame.
  const handleSelect = (code: string) => {
    setEntering(code);
    window.setTimeout(() => onSelect(code), 260);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Enter' && filtered.length === 1 && filtered[0]?.isActive) {
        handleSelect(filtered[0].code);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtered]);

  return (
    <div className="relative flex min-h-dvh flex-col overflow-y-auto bg-background">
      <div className="grid-fade pointer-events-none fixed inset-0 opacity-60" />

      {/* Accent wash behind the hero. */}
      <div
        className="pointer-events-none fixed left-1/2 top-0 h-[36rem] w-[52rem] -translate-x-1/2 opacity-[0.16] blur-[120px]"
        style={{ background: 'var(--accent-color, #38bdf8)' }}
      />

      <div className="relative mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 py-10 sm:py-16">
        <div className="mb-6 flex justify-end">
          <LanguagePicker />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          <span
            className="mb-5 grid h-14 w-14 place-items-center rounded-[1.25rem] shadow-lg"
            style={{
              background: `linear-gradient(155deg, var(--accent-color, #38bdf8), color-mix(in srgb, var(--accent-color, #38bdf8) 60%, black))`,
            }}
          >
            <TrainFront className="h-7 w-7 text-black/80" />
          </span>

          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            {t.gate.title}
          </h1>
          <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
            {t.gate.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-8"
        >
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.gate.search}
            autoFocus
            className="h-11 w-full rounded-xl border border-border bg-card/60 pl-10 pr-4 text-sm outline-none backdrop-blur transition-colors placeholder:text-muted-foreground focus:border-ring/60"
          />
        </motion.div>

        {regions.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto pb-1"
          >
            <RegionPill
              active={region === ALL_REGIONS}
              onClick={() => setRegion(ALL_REGIONS)}
              label={t.gate.allRegions}
            />
            {regions.map((r) => (
              <RegionPill
                key={r}
                active={region === r}
                onClick={() => setRegion(r)}
                label={r.replace(/_/g, ' ')}
              />
            ))}
          </motion.div>
        )}

        <div className="mt-6 pb-10">
          {isLoading && servers.length === 0 && <GateSkeleton label={t.gate.loading} />}

          {!isLoading && filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-muted-foreground">{t.gate.noResults}</p>
          )}

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.map((server, index) => (
                <motion.div
                  key={server.code}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.25,
                    delay: Math.min(index * 0.02, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <ServerCard
                    server={server}
                    isEntering={entering === server.code}
                    onSelect={() => handleSelect(server.code)}
                    onlineLabel={t.gate.online}
                    offlineLabel={t.gate.offline}
                    enterLabel={t.gate.enter}
                    accent={accent}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function RegionPill({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-medium capitalize transition-colors',
        active
          ? 'border-ring/50 bg-white/[0.08] text-foreground'
          : 'border-border text-muted-foreground hover:bg-white/[0.04] hover:text-foreground',
      )}
    >
      {label}
    </button>
  );
}

function ServerCard({
  server,
  isEntering,
  onSelect,
  onlineLabel,
  offlineLabel,
  enterLabel,
  accent,
}: {
  server: Server;
  isEntering: boolean;
  onSelect: () => void;
  onlineLabel: string;
  offlineLabel: string;
  enterLabel: string;
  accent: string;
}) {
  return (
    <motion.button
      type="button"
      disabled={!server.isActive}
      onClick={onSelect}
      whileHover={server.isActive ? { y: -2 } : undefined}
      whileTap={server.isActive ? { scale: 0.985 } : undefined}
      animate={isEntering ? { scale: 1.02, opacity: 0.85 } : { scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      aria-label={`${server.name} — ${server.isActive ? onlineLabel : offlineLabel}`}
      className={cn(
        'group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border border-border bg-card/60 p-3.5 text-left backdrop-blur transition-colors',
        server.isActive
          ? 'hover:border-ring/50 hover:bg-card'
          : 'cursor-not-allowed opacity-45',
      )}
    >
      <span
        className={cn(
          'grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[11px] font-bold uppercase tracking-wide',
          server.isActive ? 'text-foreground' : 'bg-white/[0.04] text-muted-foreground',
        )}
        style={server.isActive ? { background: `${accent}26` } : undefined}
      >
        {server.code}
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{server.name}</span>
        <span className="mt-0.5 flex items-center gap-1.5">
          <span
            className={cn(
              'h-1.5 w-1.5 rounded-full',
              server.isActive
                ? 'animate-pulse bg-emerald-500 shadow-[0_0_6px_theme(colors.emerald.500)]'
                : 'bg-zinc-600',
            )}
          />
          <span className="text-[11px] text-muted-foreground">
            {server.isActive ? onlineLabel : offlineLabel}
          </span>
        </span>
      </span>

      {server.isActive && (
        <span className="flex shrink-0 items-center gap-1 text-[11px] font-medium text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100">
          {enterLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      )}
    </motion.button>
  );
}

function GateSkeleton({ label }: { label: string }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-center text-xs text-muted-foreground">{label}</p>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-[4.3rem] w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
