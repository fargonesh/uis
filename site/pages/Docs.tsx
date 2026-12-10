import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { SYSTEMS, getSystem } from '../systems';
import type { DocEntry, SystemDef, SystemId } from '../types';
import { CodeBlock, Swatch, SystemToggle, cx } from '../chrome';
import { link, navigate } from '../router';

/** Same component name in other systems, for the "Also in" switcher. */
function counterparts(name: string, current: SystemId) {
  return SYSTEMS.filter((s) => s.id !== current && s.entries.some((e) => e.name === name));
}

function Sidebar({ system, active, onPick }: { system: SystemDef; active?: string; onPick?: () => void }) {
  const [q, setQ] = useState('');
  const grouped = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const map = new Map<string, DocEntry[]>();
    for (const e of system.entries) {
      if (needle && !`${e.name} ${e.description} ${e.category}`.toLowerCase().includes(needle)) continue;
      map.set(e.category, [...(map.get(e.category) ?? []), e]);
    }
    return [...map.entries()];
  }, [q, system]);

  useEffect(() => setQ(''), [system.id]);

  return (
    <div className="flex h-full flex-col">
      <label className="relative block px-3 pt-3">
        <span className="sr-only">Search {system.name} components</span>
        <Search size={14} className="pointer-events-none absolute top-1/2 left-6 mt-1.5 -translate-y-1/2 text-zinc-400" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Search ${system.entries.length} components…`}
          className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-1.5 pr-3 pl-8 text-sm outline-none placeholder:text-zinc-400 focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900"
        />
      </label>
      <nav className="flex-1 space-y-4 overflow-y-auto px-3 py-4" aria-label={`${system.name} components`}>
        <a
          {...link({ kind: 'docs', system: system.id })}
          onClickCapture={onPick}
          aria-current={!active ? 'page' : undefined}
          className={cx(
            'block rounded-lg px-2 py-1.5 text-sm font-medium',
            !active ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'hover:bg-zinc-100 dark:hover:bg-zinc-800',
          )}
        >
          Overview
        </a>
        {grouped.map(([cat, list]) => (
          <div key={cat}>
            <p className="px-2 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
              {cat} · {list.length}
            </p>
            <ul className="mt-1 space-y-0.5">
              {list.map((e) => {
                const on = e.name === active;
                return (
                  <li key={e.name}>
                    <a
                      {...link({ kind: 'docs', system: system.id, component: e.name })}
                      onClickCapture={onPick}
                      aria-current={on ? 'page' : undefined}
                      className={cx(
                        'block truncate rounded-lg px-2 py-1 text-sm',
                        on ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800',
                      )}
                    >
                      {e.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        {grouped.length === 0 && <p className="px-2 text-sm text-zinc-500">No components match “{q}”.</p>}
      </nav>
    </div>
  );
}

export function Preview({ system, dark, children, className }: { system: SystemDef; dark: boolean; children: React.ReactNode; className?: string }) {
  const Root = system.Root;
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
      <Root dark={dark} className={className}>
        {children}
      </Root>
    </div>
  );
}

function PropsTable({ entry }: { entry: DocEntry }) {
  if (entry.props.length === 0) return <p className="text-sm text-zinc-500">This component takes no props.</p>;
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
      <table className="w-full text-left text-sm">
        <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-900">
          <tr>
            <th className="px-4 py-2 font-medium">Prop</th>
            <th className="px-4 py-2 font-medium">Type</th>
            <th className="px-4 py-2 font-medium">Default</th>
            <th className="px-4 py-2 font-medium">Notes</th>
          </tr>
        </thead>
        <tbody>
          {entry.props.map((p) => (
            <tr key={p.name} className="border-t border-zinc-200 align-top dark:border-zinc-800">
              <td className="site-code px-4 py-2 text-[13px] font-semibold whitespace-nowrap">{p.name}</td>
              <td className="site-code px-4 py-2 text-[12.5px] text-violet-700 dark:text-violet-300">{p.type}</td>
              <td className="site-code px-4 py-2 text-[12.5px] text-zinc-500">{p.default ?? '—'}</td>
              <td className="px-4 py-2 text-zinc-600 dark:text-zinc-400">{p.notes ?? ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ComponentPage({ system, entry, dark }: { system: SystemDef; entry: DocEntry; dark: boolean }) {
  const others = counterparts(entry.name, system.id);
  const Demo = entry.Demo;
  return (
    <article className="mx-auto max-w-5xl space-y-8 p-6 lg:p-10">
      <header className="space-y-3">
        <p className="text-sm text-zinc-500">
          <a {...link({ kind: 'docs', system: system.id })} className="hover:underline">{system.name}</a> / {entry.category}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">{entry.name}</h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">{entry.description}</p>
        {others.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-zinc-500">Also in:</span>
            {others.map((s) => (
              <a
                key={s.id}
                {...link({ kind: 'docs', system: s.id, component: entry.name })}
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-2.5 py-0.5 font-medium hover:border-zinc-400 dark:border-zinc-700"
              >
                <Swatch colors={s.swatch} size={5} />
                {s.name}
              </a>
            ))}
          </div>
        )}
      </header>

      <section aria-label="Preview" className="space-y-2">
        <h2 className="text-sm font-semibold text-zinc-500">Preview</h2>
        <Preview system={system} dark={dark}>
          <div className="flex min-h-48 items-center justify-center p-6 sm:p-10">
            <div className="w-full max-w-3xl">
              {Demo ? <Demo /> : <p className="text-center text-sm opacity-60">No live preview for {entry.name} yet.</p>}
            </div>
          </div>
        </Preview>
      </section>

      <section aria-label="Usage" className="space-y-2">
        <h2 className="text-sm font-semibold text-zinc-500">Usage</h2>
        <CodeBlock code={entry.usage} />
      </section>

      <section aria-label="Props" className="space-y-2">
        <h2 className="text-sm font-semibold text-zinc-500">Props</h2>
        <PropsTable entry={entry} />
      </section>
    </article>
  );
}

function Overview({ system, dark }: { system: SystemDef; dark: boolean }) {
  const cats = useMemo(() => {
    const m = new Map<string, DocEntry[]>();
    for (const e of system.entries) m.set(e.category, [...(m.get(e.category) ?? []), e]);
    return [...m.entries()];
  }, [system]);
  const featured = system.blocks[0];
  return (
    <div className="mx-auto max-w-5xl space-y-10 p-6 lg:p-10">
      <header className="space-y-3">
        <div className="flex items-center gap-3">
          <Swatch colors={system.swatch} size={10} />
          <h1 className="text-3xl font-semibold tracking-tight">{system.name}</h1>
        </div>
        <p className="text-lg text-zinc-700 dark:text-zinc-300">{system.tagline}</p>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">{system.description}</p>
        <div className="flex flex-wrap gap-2 pt-1 text-sm">
          <span className="rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-800">{system.entries.length} components</span>
          <span className="rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-800">{cats.length} categories</span>
          <a {...link({ kind: 'showcase', system: system.id })} className="inline-flex items-center gap-1 rounded-full bg-zinc-900 px-3 py-1 text-white dark:bg-white dark:text-zinc-900">
            {system.blocks.length} prebuilt blocks <ArrowRight size={14} />
          </a>
        </div>
      </header>

      <CodeBlock
        label="install + import"
        code={`npm install @fargone/uis\n\nimport '@fargone/uis/style.css';\nimport { ${system.entries.slice(0, 3).map((e) => e.name).join(', ')} } from '${system.importPath}';`}
      />

      {featured && (
        <section className="space-y-2">
          <h2 className="text-sm font-semibold text-zinc-500">In context: {featured.title}</h2>
          <Preview system={system} dark={dark}>{featured.render()}</Preview>
        </section>
      )}

      <section className="space-y-6">
        {cats.map(([cat, list]) => (
          <div key={cat}>
            <h2 className="mb-2 text-sm font-semibold text-zinc-500">{cat}</h2>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((e) => (
                <a
                  key={e.name}
                  {...link({ kind: 'docs', system: system.id, component: e.name })}
                  className="group rounded-xl border border-zinc-200 bg-white p-3 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
                >
                  <p className="font-medium">{e.name}</p>
                  <p className="mt-0.5 line-clamp-2 text-sm text-zinc-500">{e.description}</p>
                </a>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default function Docs({ systemId, component, dark }: { systemId: string; component?: string; dark: boolean }) {
  const system = getSystem(systemId) ?? SYSTEMS[0];
  const entry = component ? system.entries.find((e) => e.name === component) : undefined;
  const [open, setOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!getSystem(systemId)) navigate({ kind: 'docs', system: 'rite' }, true);
  }, [systemId]);

  useEffect(() => {
    document.title = `${entry ? `${entry.name} · ` : ''}${system.name} docs · uis`;
  }, [system, entry]);

  // Toggling systems keeps you on the same component when the target has one.
  const switchTo = (id: SystemId | 'all') => {
    if (id === 'all') return;
    const target = getSystem(id)!;
    const keep = component && target.entries.some((e) => e.name === component) ? component : undefined;
    navigate({ kind: 'docs', system: id, component: keep });
  };

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col">
      <div className="sticky top-14 z-30 flex flex-wrap items-center gap-3 border-b border-zinc-200 bg-white/90 px-4 py-2.5 backdrop-blur sm:px-6 dark:border-zinc-800 dark:bg-zinc-950/90">
        <button
          type="button"
          className="rounded-md border border-zinc-200 px-2.5 py-1 text-sm lg:hidden dark:border-zinc-700"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="docs-sidebar"
        >
          Menu
        </button>
        <SystemToggle value={system.id} onChange={switchTo} />
        <span className="hidden text-sm text-zinc-500 md:inline">{system.tagline}</span>
        <code className="site-code ml-auto hidden rounded-md bg-zinc-100 px-2 py-1 text-xs text-zinc-600 sm:inline dark:bg-zinc-800 dark:text-zinc-300">
          {system.importPath}
        </code>
      </div>
      <div className="flex min-h-0 flex-1">
        <aside
          id="docs-sidebar"
          className={cx(
            'w-64 shrink-0 border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950',
            'lg:sticky lg:top-[6.6rem] lg:block lg:h-[calc(100vh-6.6rem)]',
            open ? 'fixed inset-y-0 left-0 z-50 block pt-28 shadow-xl' : 'hidden',
          )}
        >
          <Sidebar system={system} active={entry?.name} onPick={() => setOpen(false)} />
        </aside>
        {open && <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setOpen(false)} aria-hidden />}
        <main ref={mainRef} className="min-w-0 flex-1">
          {entry ? (
            <ComponentPage key={`${system.id}/${entry.name}`} system={system} entry={entry} dark={dark} />
          ) : component ? (
            <div className="mx-auto max-w-3xl p-10">
              <h1 className="text-2xl font-semibold">{system.name} has no “{component}”</h1>
              <p className="mt-2 text-zinc-500">
                Try another system, or browse the <a className="underline" {...link({ kind: 'docs', system: system.id })}>{system.name} overview</a>.
              </p>
              <div className="mt-4 flex gap-2">
                {counterparts(component, system.id).map((s) => (
                  <a key={s.id} className="rounded-md border px-3 py-1 text-sm" {...link({ kind: 'docs', system: s.id, component })}>
                    {component} in {s.name}
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <Overview key={system.id} system={system} dark={dark} />
          )}
        </main>
      </div>
    </div>
  );
}
