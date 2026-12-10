import { useState } from 'react';
import { ArrowRight, Database, Leaf, Lock, Settings, Sprout } from 'lucide-react';
import {
  Alert, Badge, Barcode, Breadcrumb, BrutalCard, Button, Chart, Checkbox, Heading, ImageFrame, Input, Progress,
  Select, Separator, Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarItem, Slider, Switch, Table, Tabs,
  Terminal, Text, Ticker,
} from '@fargone/uis/botanical';
import type { Block } from '../types';

const IMP = (names: string) => `import { ${names} } from '@fargone/uis/botanical';\n\n`;

function Hero() {
  return (
    <div className="relative overflow-hidden">
      <Ticker text="Specimen intake open · greenhouse 4 nominal" />
      <div className="grid gap-8 p-8 md:grid-cols-[1.4fr_1fr] md:p-12">
        <div className="flex flex-col justify-center">
          <Badge variant="outline" className="w-fit">Herbarium OS · v4</Badge>
          <Heading level={1} className="mt-4 text-5xl leading-[0.95] md:text-7xl">Living<br />Archive</Heading>
          <Text className="mt-4 max-w-md opacity-80">Catalogue, analyse and press every specimen. A brutalist field station for botanists who still write in ink.</Text>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button icon={<ArrowRight size={16} />}>Enter the archive</Button>
            <Button variant="outline">Read the field guide</Button>
          </div>
        </div>
        <div className="hidden md:block">
          <ImageFrame src="https://picsum.photos/seed/fern/600/700" caption="Fig. 01 · Polypodium" />
        </div>
      </div>
    </div>
  );
}

function SpecimenCard() {
  return (
    <div className="p-6 md:p-8">
      <BrutalCard title="Specimen RD-0042" decorations={['tr']} decorationSeed={4}>
        <div className="grid gap-6 pt-3 md:grid-cols-[200px_1fr]">
          <ImageFrame src="https://picsum.photos/seed/rosa/400/500" caption="Rosa damascena" />
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Heading level={3}>Damask rose</Heading>
              <Badge variant="success">Catalogued</Badge>
              <Badge variant="outline">Rosaceae</Badge>
            </div>
            <Text>Hybrid of Rosa gallica and Rosa moschata. Prized for oil since the 14th century.</Text>
            <Table headers={['Field', 'Value']} data={[['Collected', '12 May, 06:10'], ['Habitat', 'Walled garden'], ['Toxicity', 'None known']]} />
            <Barcode />
          </div>
        </div>
      </BrutalCard>
    </div>
  );
}

function AnalyzerConsole() {
  const [q, setQ] = useState('');
  const [lines, setLines] = useState(['Botanical neural network online.', 'Awaiting specimen name…']);
  const [busy, setBusy] = useState(false);
  const run = () => {
    if (!q.trim()) return;
    setBusy(true);
    setLines((l) => [...l, `Analysing <b>${q.replace(/[<>&]/g, '')}</b>…`]);
    window.setTimeout(() => {
      setLines((l) => [...l, 'Family match: Solanaceae [97%]', 'Toxicity flag raised. Handle with gloves.']);
      setBusy(false);
      setQ('');
    }, 900);
  };
  return (
    <div className="grid gap-6 p-6 md:grid-cols-[1fr_1.3fr] md:p-8">
      <div className="space-y-4">
        <Heading level={3}>Analyse a specimen</Heading>
        <Text variant="mono" className="text-xs opacity-70">Type a common or Latin name.</Text>
        <Input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && run()} placeholder="e.g. belladonna" />
        <Button onClick={run} disabled={busy} icon={<Sprout size={16} />}>{busy ? 'Analysing…' : 'Run analysis'}</Button>
      </div>
      <Terminal lines={lines} isLoading={busy} />
    </div>
  );
}

function StatsStrip() {
  const stats = [
    ['1,284', 'Specimens', 72],
    ['36', 'Families', 45],
    ['8', 'Toxic flags', 12],
    ['99.2%', 'Uptime', 99],
  ] as const;
  return (
    <div className="grid gap-5 p-6 sm:grid-cols-2 lg:grid-cols-4 md:p-8">
      {stats.map(([n, label, p]) => (
        <BrutalCard key={label} title={label}>
          <p className="pt-3 font-serif text-4xl">{n}</p>
          <Progress value={p} className="mt-3" />
        </BrutalCard>
      ))}
    </div>
  );
}

function GrowthDashboard() {
  return (
    <div className="p-6 md:p-8">
      <Tabs
        tabs={[
          { label: 'Growth', content: <Chart type="line" label="Height (cm)" data={[4, 6, 9, 11, 15, 18, 24]} labels={['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7']} height={220} /> },
          { label: 'Yield', content: <Chart type="bar" label="Seeds" data={[120, 180, 90, 210]} labels={['Bay 1', 'Bay 2', 'Bay 3', 'Bay 4']} color="#ff3300" height={220} /> },
          { label: 'Log', content: <Table headers={['Time', 'Event']} data={[['06:00', 'Misting cycle'], ['09:30', 'Light +10%'], ['14:00', 'Soil sample']]} /> },
        ]}
      />
    </div>
  );
}

function SettingsPanel() {
  const [power, setPower] = useState(true);
  const [alerts, setAlerts] = useState(false);
  const [mist, setMist] = useState(40);
  const [zone, setZone] = useState('temperate');
  return (
    <div className="p-6 md:p-8">
      <BrutalCard title="Greenhouse controls" className="max-w-lg">
        <div className="space-y-5 pt-3">
          <Switch label="Grow lights" checked={power} onChange={setPower} />
          <Checkbox label="Email me on toxic flags" checked={alerts} onChange={setAlerts} />
          <div>
            <Text variant="mono" className="mb-2 text-xs uppercase">Misting · {mist}%</Text>
            <Slider value={mist} onChange={setMist} />
          </div>
          <Select value={zone} onChange={setZone} options={[{ value: 'temperate', label: 'Temperate' }, { value: 'tropical', label: 'Tropical' }, { value: 'arid', label: 'Arid' }]} />
          <Separator />
          <div className="flex gap-2"><Button size="sm">Save</Button><Button size="sm" variant="ghost">Reset</Button></div>
        </div>
      </BrutalCard>
    </div>
  );
}

function Membership() {
  const tiers = [
    ['Seedling', '£0', ['50 specimens', 'Public archive', 'Community notes']],
    ['Perennial', '£12', ['Unlimited specimens', 'Image theming', 'Analyser console']],
    ['Arboretum', '£48', ['Teams of 20', 'Private herbaria', 'Priority support']],
  ] as const;
  return (
    <div className="grid gap-6 p-6 md:grid-cols-3 md:p-8">
      {tiers.map(([name, price, feats], i) => (
        <BrutalCard key={name} title={name} decorations={i === 1 ? ['tr', 'bl'] : []} decorationSeed={i + 3} className={i === 1 ? 'border-2' : ''}>
          <p className="pt-4 font-serif text-4xl">{price}<span className="font-mono text-xs opacity-60"> / month</span></p>
          <ul className="my-4 space-y-1 font-mono text-xs uppercase">
            {feats.map((f) => <li key={f}>+ {f}</li>)}
          </ul>
          <Button variant={i === 1 ? 'primary' : 'outline'} className="w-full">Choose {name}</Button>
        </BrutalCard>
      ))}
    </div>
  );
}

function AccessForm() {
  const [err, setErr] = useState(false);
  return (
    <div className="grid place-items-center p-6 md:p-10">
      <BrutalCard title="Restricted access" className="w-full max-w-sm">
        <form className="space-y-4 pt-3" onSubmit={(e) => { e.preventDefault(); setErr(true); }}>
          <Heading level={3} className="flex items-center gap-2"><Lock size={18} /> Sign in</Heading>
          {err && <Alert variant="error" title="Denied">Keeper ID not recognised.</Alert>}
          <Input placeholder="Keeper ID" aria-label="Keeper ID" />
          <Input type="password" placeholder="Passphrase" aria-label="Passphrase" />
          <Checkbox label="Remember this station" />
          <Button type="submit" className="w-full">Unlock</Button>
        </form>
      </BrutalCard>
    </div>
  );
}

function AppShell() {
  const [active, setActive] = useState('Specimens');
  return (
    <div className="flex h-96">
      <Sidebar className="w-56 shrink-0">
        <SidebarHeader><span className="font-serif font-bold">Herbarium</span></SidebarHeader>
        <SidebarContent>
          {([['Specimens', Leaf], ['Database', Database], ['Greenhouse', Sprout]] as const).map(([l, I]) => (
            <SidebarItem key={l} label={l} icon={<I size={14} />} active={active === l} onClick={() => setActive(l)} />
          ))}
        </SidebarContent>
        <SidebarFooter><SidebarItem label="Settings" icon={<Settings size={14} />} /></SidebarFooter>
      </Sidebar>
      <div className="min-w-0 flex-1 space-y-4 overflow-auto p-6">
        <Breadcrumb items={[{ label: 'Home', href: '#' }, { label: active }]} />
        <Heading level={2}>{active}</Heading>
        <Table headers={['ID', 'Name', 'Status']} data={[['RD-01', 'Rosa damascena', 'Active'], ['DP-07', 'Digitalis purpurea', 'Dormant']]} />
      </div>
    </div>
  );
}

export const BOTANICAL_BLOCKS: Block[] = [
  {
    id: 'bio-hero', group: 'Marketing', title: 'Hero: living archive', blurb: 'Ticker, serif display headline, dual CTA and a framed specimen.',
    components: ['Ticker', 'Badge', 'Heading', 'Text', 'Button', 'ImageFrame'], render: () => <Hero />,
    code: IMP('Ticker, Badge, Heading, Text, Button, ImageFrame') + `<Ticker text="Specimen intake open" />\n<div className="grid gap-8 p-12 md:grid-cols-[1.4fr_1fr]">\n  <div>\n    <Badge variant="outline">Herbarium OS · v4</Badge>\n    <Heading level={1}>Living<br />Archive</Heading>\n    <Text>Catalogue, analyse and press every specimen.</Text>\n    <Button>Enter the archive</Button>\n    <Button variant="outline">Read the field guide</Button>\n  </div>\n  <ImageFrame src="/fern.jpg" caption="Fig. 01 · Polypodium" />\n</div>`,
  },
  {
    id: 'bio-membership', group: 'Marketing', title: 'Membership tiers', blurb: 'Three-tier pricing in brutal cards; the featured tier gets floral corners.',
    components: ['BrutalCard', 'Button'], render: () => <Membership />,
    code: IMP('BrutalCard, Button') + `{tiers.map((t, i) => (\n  <BrutalCard key={t.name} title={t.name} decorations={i === 1 ? ['tr', 'bl'] : []}>\n    <p className="font-serif text-4xl">{t.price}</p>\n    <ul>{t.features.map((f) => <li key={f}>+ {f}</li>)}</ul>\n    <Button variant={i === 1 ? 'primary' : 'outline'}>Choose {t.name}</Button>\n  </BrutalCard>\n))}`,
  },
  {
    id: 'bio-specimen', group: 'Data', title: 'Specimen record', blurb: 'Detail card with image, badges, a metadata table and a barcode.',
    components: ['BrutalCard', 'ImageFrame', 'Heading', 'Badge', 'Table', 'Barcode'], render: () => <SpecimenCard />,
    code: IMP('BrutalCard, ImageFrame, Heading, Badge, Text, Table, Barcode') + `<BrutalCard title="Specimen RD-0042" decorations={['tr']}>\n  <ImageFrame src="/rosa.jpg" caption="Rosa damascena" />\n  <Heading level={3}>Damask rose</Heading>\n  <Badge variant="success">Catalogued</Badge>\n  <Table headers={['Field', 'Value']} data={[['Collected', '12 May'], ['Habitat', 'Walled garden']]} />\n  <Barcode />\n</BrutalCard>`,
  },
  {
    id: 'bio-stats', group: 'Data', title: 'Stat strip', blurb: 'Four KPI cards with serif numerals and progress bars.',
    components: ['BrutalCard', 'Progress'], render: () => <StatsStrip />,
    code: IMP('BrutalCard, Progress') + `<div className="grid gap-5 lg:grid-cols-4">\n  <BrutalCard title="Specimens">\n    <p className="font-serif text-4xl">1,284</p>\n    <Progress value={72} />\n  </BrutalCard>\n  {/* … */}\n</div>`,
  },
  {
    id: 'bio-growth', group: 'Data', title: 'Growth dashboard', blurb: 'Tabbed line chart, bar chart and event log.',
    components: ['Tabs', 'Chart', 'Table'], render: () => <GrowthDashboard />,
    code: IMP('Tabs, Chart, Table') + `<Tabs tabs={[\n  { label: 'Growth', content: <Chart type="line" label="Height (cm)" data={heights} labels={weeks} /> },\n  { label: 'Yield', content: <Chart type="bar" label="Seeds" data={seeds} labels={bays} color="#ff3300" /> },\n  { label: 'Log', content: <Table headers={['Time', 'Event']} data={log} /> },\n]} />`,
  },
  {
    id: 'bio-analyzer', group: 'App', title: 'Analyser console', blurb: 'Input drives a live terminal read-out. Press Enter to run.',
    components: ['Heading', 'Input', 'Button', 'Terminal'], render: () => <AnalyzerConsole />,
    code: IMP('Heading, Input, Button, Terminal') + `const [lines, setLines] = useState(['Awaiting specimen name…']);\n\n<Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. belladonna" />\n<Button onClick={run}>Run analysis</Button>\n<Terminal lines={lines} isLoading={busy} />`,
  },
  {
    id: 'bio-shell', group: 'App', title: 'App shell', blurb: 'Sidebar navigation, breadcrumb and a content table.',
    components: ['Sidebar', 'SidebarItem', 'Breadcrumb', 'Heading', 'Table'], render: () => <AppShell />,
    code: IMP('Sidebar, SidebarHeader, SidebarContent, SidebarItem, SidebarFooter, Breadcrumb, Heading, Table') + `<div className="flex h-screen">\n  <Sidebar>\n    <SidebarHeader>Herbarium</SidebarHeader>\n    <SidebarContent>\n      <SidebarItem label="Specimens" icon={<Leaf size={14} />} active />\n    </SidebarContent>\n  </Sidebar>\n  <main>\n    <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Specimens' }]} />\n    <Heading level={2}>Specimens</Heading>\n    <Table headers={headers} data={rows} />\n  </main>\n</div>`,
  },
  {
    id: 'bio-settings', group: 'Forms', title: 'Greenhouse controls', blurb: 'Switch, checkbox, slider and select in one settings card.',
    components: ['BrutalCard', 'Switch', 'Checkbox', 'Slider', 'Select', 'Button'], render: () => <SettingsPanel />,
    code: IMP('BrutalCard, Switch, Checkbox, Slider, Select, Separator, Button') + `<BrutalCard title="Greenhouse controls">\n  <Switch label="Grow lights" checked={power} onChange={setPower} />\n  <Checkbox label="Email me on toxic flags" checked={alerts} onChange={setAlerts} />\n  <Slider value={mist} onChange={setMist} />\n  <Select value={zone} onChange={setZone} options={zones} />\n  <Separator />\n  <Button size="sm">Save</Button>\n</BrutalCard>`,
  },
  {
    id: 'bio-access', group: 'Forms', title: 'Restricted access', blurb: 'Sign-in card with an error alert on submit.',
    components: ['BrutalCard', 'Heading', 'Alert', 'Input', 'Checkbox', 'Button'], render: () => <AccessForm />,
    code: IMP('BrutalCard, Heading, Alert, Input, Checkbox, Button') + `<BrutalCard title="Restricted access">\n  <form onSubmit={signIn}>\n    <Heading level={3}>Sign in</Heading>\n    {error && <Alert variant="error" title="Denied">Keeper ID not recognised.</Alert>}\n    <Input placeholder="Keeper ID" />\n    <Input type="password" placeholder="Passphrase" />\n    <Checkbox label="Remember this station" />\n    <Button type="submit">Unlock</Button>\n  </form>\n</BrutalCard>`,
  },
];
