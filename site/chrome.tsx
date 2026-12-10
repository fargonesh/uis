import { useEffect, useState, type ReactNode } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import { SYSTEMS } from './systems';
import type { SystemId } from './types';
import { link, type Route } from './router';

export const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ');

export function useDarkMode(): [boolean, () => void] {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('uis-theme', dark ? 'dark' : 'light');
    } catch {
      /* private mode */
    }
  }, [dark]);
  return [dark, () => setDark((d) => !d)];
}

export function Swatch({ colors, size = 10 }: { colors: [string, string, string]; size?: number }) {
  return (
    <span className="inline-flex overflow-hidden rounded-full ring-1 ring-black/10 dark:ring-white/15" aria-hidden>
      {colors.map((c) => (
        <span key={c} style={{ background: c, width: size, height: size * 1.6 }} />
      ))}
    </span>
  );
}

/**
 * Segmented toggle between the three systems (plus an optional "All").
 * Rendered as a radio group so arrow keys work for keyboard users.
 */
export function SystemToggle({
  value,
  onChange,
  includeAll = false,
  size = 'md',
}: {
  value: SystemId | 'all';
  onChange: (v: SystemId | 'all') => void;
  includeAll?: boolean;
  size?: 'sm' | 'md';
}) {
  const options: Array<{ id: SystemId | 'all'; label: string; swatch?: [string, string, string] }> = [
    ...(includeAll ? [{ id: 'all' as const, label: 'All' }] : []),
    ...SYSTEMS.map((s) => ({ id: s.id, label: s.name, swatch: s.swatch })),
  ];
  const idx = options.findIndex((o) => o.id === value);
  return (
    <div
      role="radiogroup"
      aria-label="Design system"
      className="inline-flex rounded-xl bg-zinc-200/70 p-1 dark:bg-zinc-800/80"
      onKeyDown={(e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const next = options[(idx + (e.key === 'ArrowRight' ? 1 : options.length - 1)) % options.length];
        onChange(next.id);
        (e.currentTarget.querySelector(`[data-opt="${next.id}"]`) as HTMLElement | null)?.focus();
      }}
    >
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            data-opt={o.id}
            onClick={() => onChange(o.id)}
            className={cx(
              'inline-flex items-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-white',
              size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-sm',
              on ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-white' : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white',
            )}
          >
            {o.swatch && <Swatch colors={o.swatch} size={6} />}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function CopyButton({ value, className }: { value: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(value).then(() => {
          setDone(true);
          window.setTimeout(() => setDone(false), 1500);
        });
      }}
      className={cx('inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-zinc-400 hover:bg-white/10 hover:text-white', className)}
      aria-label={done ? 'Copied' : 'Copy code'}
    >
      {done ? <Check size={14} /> : <Copy size={14} />}
      {done ? 'Copied' : 'Copy'}
    </button>
  );
}

export function CodeBlock({ code, label = 'tsx', maxHeight }: { code: string; label?: string; maxHeight?: number }) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
        <span className="site-code text-[11px] uppercase tracking-wider text-zinc-500">{label}</span>
        <CopyButton value={code} />
      </div>
      <pre className="site-code overflow-auto p-4 text-[12.5px] leading-6" style={{ maxHeight }}>
        <code>{code}</code>
      </pre>
    </div>
  );
}

const NAV: Array<{ label: string; route: Route; match: Route['kind'][] }> = [
  { label: 'Docs', route: { kind: 'docs', system: 'rite' }, match: ['docs'] },
  { label: 'Showcase', route: { kind: 'showcase' }, match: ['showcase'] },
];

export function Header({ route, dark, onToggleDark, extra }: { route: Route; dark: boolean; onToggleDark: () => void; extra?: ReactNode }) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/85 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/85">
      <div className="flex h-14 items-center gap-4 px-4 sm:px-6">
        <a {...link({ kind: 'home' })} className="flex items-center gap-2 font-semibold tracking-tight">
          <img src="/uis.svg" alt="" width={26} height={26} />
          <span>uis</span>
          <span className="hidden rounded-md bg-zinc-100 px-1.5 py-0.5 text-[11px] font-medium text-zinc-500 sm:inline dark:bg-zinc-800 dark:text-zinc-400">
            Rite · Botanical · Skein
          </span>
        </a>
        <nav className="flex items-center gap-1">
          {NAV.map((n) => {
            const on = n.match.includes(route.kind);
            return (
              <a
                key={n.label}
                {...link(n.route)}
                aria-current={on ? 'page' : undefined}
                className={cx(
                  'rounded-md px-3 py-1.5 text-sm font-medium',
                  on ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800',
                )}
              >
                {n.label}
              </a>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          {extra}
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="grid h-9 w-9 place-items-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
