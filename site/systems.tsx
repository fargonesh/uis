import { lazy, Suspense } from 'react';
import { RiteRoot } from '@fargone/uis/rite';
import { ThemeProvider } from '@fargone/uis/botanical';
import { SkeinProvider } from '@fargone/uis/skein';
import { RITE_ENTRIES } from './registry/rite';
import { BOTANICAL_ENTRIES } from './registry/botanical';
import { SKEIN_ENTRIES } from './registry/skein';
import { SECTIONS as RITE_SECTIONS } from './rite/examples/sections';
import { BOTANICAL_BLOCKS } from './blocks/botanical';
import { SKEIN_BLOCKS } from './blocks/skein';
import bioGradient from '@fargone/uis/botanical/gradient.webp';
import type { Block, SystemDef, SystemId } from './types';

const VesperSite = lazy(() => import('./rite/examples/sites/VesperSite'));
const MeridianSite = lazy(() => import('./rite/examples/sites/MeridianSite'));
const LedgerSite = lazy(() => import('./rite/examples/sites/LedgerSite'));
const BioLanding = lazy(() => import('./botanical/Landing'));
const BioDashboard = lazy(() => import('./botanical/Dashboard'));

const wait = (node: React.ReactNode) => <Suspense fallback={<div className="p-10 font-mono text-xs opacity-60">Loading…</div>}>{node}</Suspense>;

function riteGroup(id: string): string {
  if (id.startsWith('input')) return 'Forms';
  if (id.startsWith('nav')) return 'Navigation';
  if (id.startsWith('proof')) return 'Feedback';
  if (id.startsWith('more')) return 'Media & data';
  return 'Marketing';
}

const RITE_BLOCKS: Block[] = RITE_SECTIONS.map((s) => ({ ...s, group: riteGroup(s.id) }));

export const SYSTEMS: SystemDef[] = [
  {
    id: 'rite',
    name: 'Rite',
    tagline: 'Dense, occult, terminal-precise.',
    description:
      'A flat set of 179 components: layout, inputs, overlays, date pickers, charts, scheduling and editors. Bone paper, void black, arterial red as the only signal.',
    importPath: '@fargone/uis/rite',
    swatch: ['#e9e7e2', '#0a0a0b', '#d42b1e'],
    entries: RITE_ENTRIES,
    blocks: RITE_BLOCKS,
    templates: [
      { id: 'vesper', title: 'Vesper: Vigil Holds', blurb: 'Containment-OS landing: split hero, index rows, relics, console form, boot-log footer.', tags: ['Landing', 'Form'], render: (b) => wait(<RiteRoot><VesperSite onBack={b} /></RiteRoot>) },
      { id: 'meridian', title: 'Meridian: SaaS starter', blurb: 'Decrypt hero, live console, metrics, features, testimonies, pricing and FAQ.', tags: ['Landing', 'Pricing', 'FAQ'], render: (b) => wait(<RiteRoot><MeridianSite onBack={b} /></RiteRoot>) },
      { id: 'ledger', title: 'Ledger: ops dashboard', blurb: 'Night clock, KPI sparklines, filtered exhibits, signals chart, roster and boot log.', tags: ['Dashboard', 'Charts'], render: (b) => wait(<RiteRoot><LedgerSite onBack={b} /></RiteRoot>) },
    ],
    Root: ({ dark, children, className }) => (
      <RiteRoot dark={dark} className={['bg-[#e9e7e2] text-[#0a0a0b] dark:bg-[#08090b] dark:text-[#e9e7e2]', className].filter(Boolean).join(' ')}>
        {children}
      </RiteRoot>
    ),
  },
  {
    id: 'botanical',
    name: 'Botanical',
    tagline: 'Brutalist botanical, themed from images.',
    description:
      'Hard edges, serif display and pressed-flower decorations. The whole palette can be re-derived from any image at runtime.',
    importPath: '@fargone/uis/botanical',
    swatch: ['#f4f1ea', '#ff3300', '#ccff00'],
    entries: BOTANICAL_ENTRIES,
    blocks: BOTANICAL_BLOCKS,
    templates: [
      { id: 'bio-landing', title: 'Herbarium landing', blurb: 'Editorial landing with framed specimens, grid lines and a barcode footer.', tags: ['Landing'], render: (b) => wait(<ThemeProvider gradient={bioGradient} className="min-h-screen"><BioLanding onEnter={b} onDocs={b} /></ThemeProvider>) },
      { id: 'bio-dashboard', title: 'Analyser dashboard', blurb: 'Sidebar app with a specimen analyser, terminal, charts, settings modal and command palette.', tags: ['Dashboard', 'App'], render: (b) => wait(<ThemeProvider gradient={bioGradient} className="min-h-screen"><BioDashboard onBack={b} onNavigate={b} /></ThemeProvider>) },
    ],
    Root: ({ dark, children, className }) => (
      <ThemeProvider theme={dark ? 'dark' : 'light'} className={['bg-bio-white text-bio-black', className].filter(Boolean).join(' ')}>
        {children}
      </ThemeProvider>
    ),
  },
  {
    id: 'skein',
    name: 'Skein',
    tagline: 'Warm, federated, AA by default.',
    description:
      'A friendly social-app system for a network nobody owns. Lucide-only icons, squircle people, and generated palettes that are nudged until every pairing passes WCAG AA.',
    importPath: '@fargone/uis/skein',
    swatch: ['#eef0f6', '#3d3df5', '#ffb534'],
    entries: SKEIN_ENTRIES,
    blocks: SKEIN_BLOCKS,
    templates: [],
    Root: ({ dark, children, className }) => (
      <SkeinProvider theme={dark ? 'dark' : 'light'} page className={className}>
        {children}
      </SkeinProvider>
    ),
  },
];

export function getSystem(id: string | undefined): SystemDef | undefined {
  return SYSTEMS.find((s) => s.id === id);
}

export const isSystemId = (id: string | undefined): id is SystemId => !!getSystem(id);
