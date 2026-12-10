import { useEffect, useMemo, useState } from 'react';
import { Code2, ExternalLink } from 'lucide-react';
import { SYSTEMS, getSystem } from '../systems';
import type { Block, SystemDef, SystemId } from '../types';
import { CodeBlock, CopyButton, Swatch, SystemToggle, cx } from '../chrome';
import { link, navigate } from '../router';
import { Preview } from './Docs';

function BlockCard({ system, block, dark, index }: { system: SystemDef; block: Block; dark: boolean; index: number }) {
  const [code, setCode] = useState(false);
  return (
    <article id={`block-${block.id}`} className="scroll-mt-32 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <header className="flex flex-wrap items-start justify-between gap-3 px-5 py-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span className="site-code">{String(index + 1).padStart(2, '0')}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-2 py-0.5 font-medium dark:border-zinc-700">
              <Swatch colors={system.swatch} size={5} />
              {system.name}
            </span>
            {block.group && <span>{block.group}</span>}
          </div>
          <h3 className="mt-1.5 text-lg font-semibold tracking-tight">{block.title}</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{block.blurb}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCode((c) => !c)}
            aria-expanded={code}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            <Code2 size={15} />
            {code ? 'Hide code' : 'View code'}
          </button>
          <CopyButton value={block.code} className="border border-zinc-200 text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800" />
        </div>
      </header>
      <div className="px-5 pb-5">
        <Preview system={system} dark={dark}>{block.render()}</Preview>
        {code && (
          <div className="mt-4">
            <CodeBlock code={block.code} maxHeight={420} />
          </div>
        )}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {block.components.map((c) => {
            const known = system.entries.some((e) => e.name === c);
            return known ? (
              <a key={c} {...link({ kind: 'docs', system: system.id, component: c })} className="site-code rounded-md bg-zinc-100 px-1.5 py-0.5 text-[11px] text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700">
                {c}
              </a>
            ) : (
              <span key={c} className="site-code rounded-md bg-zinc-100 px-1.5 py-0.5 text-[11px] text-zinc-500 dark:bg-zinc-800">{c}</span>
            );
          })}
        </div>
      </div>
    </article>
  );
}

export default function Showcase({ systemId, dark }: { systemId?: string; dark: boolean }) {
  const selected: SystemId | 'all' = getSystem(systemId)?.id ?? 'all';
  const systems = selected === 'all' ? SYSTEMS : [getSystem(selected)!];
  const [group, setGroup] = useState<string>('All');

  const groups = useMemo(() => {
    const set = new Set<string>();
    systems.forEach((s) => s.blocks.forEach((b) => b.group && set.add(b.group)));
    return ['All', ...[...set].sort()];
  }, [systems]);

  useEffect(() => {
    if (!groups.includes(group)) setGroup('All');
  }, [groups, group]);

  useEffect(() => {
    document.title = `Showcase${selected === 'all' ? '' : ` · ${getSystem(selected)!.name}`} · uis`;
  }, [selected]);

  const rows = systems.flatMap((s) => s.blocks.filter((b) => group === 'All' || b.group === group).map((b) => ({ s, b })));
  const templates = systems.flatMap((s) => s.templates.map((t) => ({ s, t })));
  const total = SYSTEMS.reduce((n, s) => n + s.blocks.length, 0);

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-6 lg:p-10">
      <header className="space-y-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Showcase</h1>
          <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
            {total} prebuilt blocks assembled only from library components. Preview them live in each system, then copy the code into your app.
          </p>
        </div>
        <div className="sticky top-14 z-30 -mx-6 flex flex-wrap items-center gap-3 border-b border-zinc-200 bg-[#fafafa]/90 px-6 py-3 backdrop-blur lg:-mx-10 lg:px-10 dark:border-zinc-800 dark:bg-zinc-950/90">
          <SystemToggle includeAll value={selected} onChange={(id) => navigate({ kind: 'showcase', system: id === 'all' ? undefined : id }, true)} />
          <div className="flex flex-wrap gap-1" role="group" aria-label="Block type">
            {groups.map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={group === g}
                onClick={() => setGroup(g)}
                className={cx(
                  'rounded-full px-3 py-1 text-xs font-medium',
                  group === g ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'bg-zinc-200/70 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300',
                )}
              >
                {g}
              </button>
            ))}
          </div>
          <span className="ml-auto text-sm text-zinc-500">{rows.length} blocks</span>
        </div>
      </header>

      {templates.length > 0 && group === 'All' && (
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-zinc-500">Full-page templates</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map(({ s, t }) => (
              <a key={t.id} {...link({ kind: 'template', id: t.id })} className="group rounded-xl border border-zinc-200 bg-white p-4 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600">
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span className="inline-flex items-center gap-1.5"><Swatch colors={s.swatch} size={5} />{s.name}</span>
                  <ExternalLink size={14} className="opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <p className="mt-2 font-semibold">{t.title}</p>
                <p className="mt-1 text-sm text-zinc-500">{t.blurb}</p>
                <div className="mt-2 flex flex-wrap gap-1">{t.tags.map((x) => <span key={x} className="rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">{x}</span>)}</div>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-6">
        {rows.map(({ s, b }, i) => (
          <BlockCard key={`${s.id}-${b.id}`} system={s} block={b} dark={dark} index={i} />
        ))}
      </section>
    </div>
  );
}
