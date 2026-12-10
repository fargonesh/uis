import { useEffect, useState } from 'react';
import { ArrowRight, Send, Star } from 'lucide-react';
import { Badge as RBadge, Button as RButton, Progress as RProgress } from '@fargone/uis/rite';
import { Badge as BBadge, Button as BButton, Heading as BHeading, Progress as BProgress } from '@fargone/uis/botanical';
import { Avatar as SAvatar, Badge as SBadge, Button as SButton, IconButton as SIconButton, InstanceChip } from '@fargone/uis/skein';
import { SYSTEMS } from '../systems';
import type { SystemId } from '../types';
import { CodeBlock, Swatch, SystemToggle } from '../chrome';
import { link } from '../router';
import { Preview } from './Docs';

/** A tiny, identical "card" composed in each system so the difference is visible. */
const SAMPLES: Record<SystemId, () => React.ReactNode> = {
  rite: () => (
    <div className="space-y-3 p-6">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] tracking-[0.22em] uppercase opacity-60">↱ dossier 042</p>
        <RBadge color="red">Sealed</RBadge>
      </div>
      <p className="text-2xl font-medium tracking-tight">
        Vigil <span className="font-omen italic">holds.</span>
      </p>
      <RProgress value={64} />
      <div className="flex gap-2">
        <RButton size="sm">Open</RButton>
        <RButton size="sm" variant="secondary">Archive</RButton>
      </div>
    </div>
  ),
  botanical: () => (
    <div className="space-y-3 p-6">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase opacity-60">[ REF-042 ]</p>
        <BBadge variant="success">Catalogued</BBadge>
      </div>
      <BHeading level={3}>Rosa damascena</BHeading>
      <BProgress value={64} />
      <div className="flex gap-2">
        <BButton size="sm">Open</BButton>
        <BButton size="sm" variant="outline">Archive</BButton>
      </div>
    </div>
  ),
  skein: () => (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <SAvatar name="Mara" color="var(--sea)" verified size="s" />
        <b style={{ fontWeight: 600 }}>Mara</b>
        <InstanceChip domain="treehouse.town" size="sm" color="var(--gold)" />
        <SBadge tone="sea">Verified</SBadge>
      </div>
      <p style={{ font: '800 24px var(--disp)', margin: 0, letterSpacing: '-.02em' }}>Moved servers today.</p>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <SButton size="sm" icon={Send}>Post</SButton>
        <SButton size="sm" variant="soft">Follow</SButton>
        <SIconButton label="Favourite" icon={Star} tone="gold" active />
      </div>
    </div>
  ),
};

export default function Home({ dark }: { dark: boolean }) {
  const [pick, setPick] = useState<SystemId>('rite');
  const sys = SYSTEMS.find((s) => s.id === pick)!;
  const totalComponents = SYSTEMS.reduce((n, s) => n + s.entries.length, 0);
  const totalBlocks = SYSTEMS.reduce((n, s) => n + s.blocks.length, 0);

  useEffect(() => {
    document.title = 'uis: Rite, Botanical & Skein in one React library';
  }, []);

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-6 py-12 lg:px-10 lg:py-16">
      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-5">
          <p className="text-sm font-medium text-zinc-500">@fargone/uis</p>
          <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight sm:text-6xl">
            One library.
            <br />
            Three design systems.
          </h1>
          <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
            Rite, Botanical UI and Skein UI ship from a single React package. Same install, one stylesheet, scoped themes
            that can live side by side on one page.
          </p>
          <div className="flex flex-wrap gap-3">
            <a {...link({ kind: 'docs', system: pick })} className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200">
              Read the docs <ArrowRight size={16} />
            </a>
            <a {...link({ kind: 'showcase' })} className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800">
              Browse {totalBlocks} blocks
            </a>
          </div>
          <div className="flex gap-6 pt-2 text-sm text-zinc-500">
            <span><b className="text-zinc-900 dark:text-white">{totalComponents}</b> components</span>
            <span><b className="text-zinc-900 dark:text-white">{totalBlocks}</b> blocks</span>
            <span><b className="text-zinc-900 dark:text-white">3</b> systems</span>
          </div>
        </div>
        <div className="space-y-3">
          <SystemToggle value={pick} onChange={(v) => v !== 'all' && setPick(v)} />
          <Preview system={sys} dark={dark}>{SAMPLES[pick]()}</Preview>
          <p className="text-sm text-zinc-500">The same card, built three ways. Flip the toggle.</p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {SYSTEMS.map((s) => (
          <div key={s.id} className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-2">
              <Swatch colors={s.swatch} size={8} />
              <h2 className="text-lg font-semibold">{s.name}</h2>
            </div>
            <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">{s.tagline}</p>
            <p className="mt-2 flex-1 text-sm text-zinc-500">{s.description}</p>
            <code className="site-code mt-3 block rounded-md bg-zinc-100 px-2 py-1 text-xs dark:bg-zinc-800">{s.importPath}</code>
            <div className="mt-4 flex gap-2 text-sm">
              <a {...link({ kind: 'docs', system: s.id })} className="rounded-md bg-zinc-900 px-3 py-1.5 font-medium text-white dark:bg-white dark:text-zinc-900">
                {s.entries.length} components
              </a>
              <a {...link({ kind: 'showcase', system: s.id })} className="rounded-md border border-zinc-300 px-3 py-1.5 font-medium dark:border-zinc-700">
                {s.blocks.length} blocks
              </a>
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold">Install once</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Each system has its own entry point, so names never collide and you only bundle what you import. Load the one
            stylesheet, then wrap a subtree in its system's root to bring in its fonts and palette.
          </p>
        </div>
        <CodeBlock
          code={`npm install @fargone/uis

import '@fargone/uis/style.css';
import { RiteRoot, Button } from '@fargone/uis/rite';
import { ThemeProvider, BrutalCard } from '@fargone/uis/botanical';
import { SkeinProvider, Post } from '@fargone/uis/skein';

// or whole systems as namespaces
import { Rite, Botanical, Skein } from '@fargone/uis';`}
        />
      </section>
    </div>
  );
}
