import { useState } from 'react';
import { Leaf, Settings, Sprout, Database } from 'lucide-react';
import {
  Accordion, Alert, AnalogueClock, Avatar, Badge, Barcode, Breadcrumb, BrutalCard, Button, Calendar, Chart,
  Checkbox, Combobox, CommandPalette, ContextMenu, Decorations, Drawer, Heading, ImageFrame, Input, Kbd, Modal,
  Progress, RadioGroup, SectionHeader, Select, Separator, Sidebar, SidebarContent, SidebarFooter, SidebarHeader,
  SidebarItem, Skeleton, Slider, Switch, Table, Tabs, Terminal, Text, Textarea, ThemeImageExtractor, Ticker,
  TimeInput, useTheme,
} from '@fargone/uis/botanical';
import type { DocEntry } from '../types';

const IMP = (names: string) => `import { ${names} } from '@fargone/uis/botanical';\n\n`;
const OPTS = [
  { value: 'rosa', label: 'Rosa damascena' },
  { value: 'digitalis', label: 'Digitalis purpurea' },
  { value: 'atropa', label: 'Atropa belladonna' },
];

function e(
  name: string,
  category: string,
  description: string,
  usage: string,
  props: DocEntry['props'],
  Demo: DocEntry['Demo'],
): DocEntry {
  return { name, category, description, usage, props, Demo };
}

function ControlsDemo() {
  const [c, setC] = useState(true);
  const [s, setS] = useState(false);
  const [v, setV] = useState(40);
  return (
    <div className="space-y-5">
      <Checkbox label="Confirm protocol" checked={c} onChange={setC} />
      <Switch label="System power" checked={s} onChange={setS} />
      <div>
        <Slider value={v} onChange={setV} />
        <p className="mt-1 font-mono text-[10px] uppercase opacity-60">Moisture {v}%</p>
      </div>
    </div>
  );
}

function SelectDemo() {
  const [v, setV] = useState('rosa');
  return <Select options={OPTS} value={v} onChange={setV} />;
}

function RadioDemo() {
  const [v, setV] = useState('rosa');
  return <RadioGroup name="specimen" options={OPTS} value={v} onChange={setV} />;
}

function ComboDemo() {
  const [v, setV] = useState('');
  return <Combobox options={OPTS} value={v} onChange={setV} placeholder="Search specimens…" />;
}

function CalendarDemo() {
  const [d, setD] = useState<Date>(new Date());
  return (
    <div className="space-y-3">
      <Calendar selected={d} onSelect={setD} />
      <p className="font-mono text-[10px] uppercase opacity-60">Selected: {d.toDateString()}</p>
    </div>
  );
}

function TimeDemo() {
  const [t, setT] = useState('06:30');
  return <TimeInput value={t} onChange={setT} />;
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Specimen // 042">
        <Text>Quarantine this sample? It will be sealed in the cold archive for 30 days.</Text>
        <div className="mt-4 flex gap-2">
          <Button variant="destructive" onClick={() => setOpen(false)}>Quarantine</Button>
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
        </div>
      </Modal>
    </>
  );
}

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Open drawer</Button>
      <Drawer isOpen={open} onClose={() => setOpen(false)} side="right">
        <Heading level={3}>Field notes</Heading>
        <Text className="mt-3">Drawers slide in from either side for menus, filters or quick actions.</Text>
      </Drawer>
    </>
  );
}

function PaletteDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center gap-3">
      <Button onClick={() => setOpen(true)}>Open palette</Button>
      <span className="font-mono text-xs opacity-60">
        or press <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>
      </span>
      <CommandPalette isOpen={open} onOpenChange={setOpen} />
    </div>
  );
}

function ThemeDemo() {
  const { theme, toggleTheme, setCustomColor, colors } = useTheme();
  const swatches = ['#ff3300', '#2b7a3d', '#5b3cc4', '#d4a017'];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {swatches.map((c) => (
          <button
            key={c}
            aria-label={`Use ${c} as primary`}
            onClick={() => setCustomColor('primary', c)}
            className="h-8 w-8 border border-bio-black"
            style={{ background: c, outline: colors.primary === c ? '2px solid var(--bio-ink)' : undefined, outlineOffset: 2 }}
          />
        ))}
        <Button size="sm" variant="outline" onClick={toggleTheme}>Theme: {theme}</Button>
      </div>
      <BrutalCard title="Live palette">
        <div className="flex gap-2 pt-2">
          <Badge>Primary</Badge>
          <Button size="sm">Action</Button>
        </div>
      </BrutalCard>
    </div>
  );
}

export const BOTANICAL_ENTRIES: DocEntry[] = [
  // ---- Foundation ----
  e('ThemeProvider', 'Foundation', 'Scopes the Botanical palette to a subtree and exposes it through useTheme. Swap colours at runtime or derive them from an image.',
    IMP('ThemeProvider, useTheme') + `<ThemeProvider colours={{ primary: '#2b7a3d' }} gradient>\n  <App />\n</ThemeProvider>\n\nconst { theme, toggleTheme, setCustomColor } = useTheme();`,
    [
      { name: 'colours', type: 'Partial<ThemeColors>', notes: 'ink, paper, primary, secondary, accent, gray.' },
      { name: 'image', type: 'string', notes: 'Extracts primary, secondary and accent from this image on mount.' },
      { name: 'theme', type: "'light' | 'dark'", notes: 'Controlled theme. Omit to let the provider manage it.' },
      { name: 'defaultTheme', type: "'light' | 'dark'", default: "'light'" },
      { name: 'gradient', type: 'boolean', default: 'false', notes: 'Paints the botanical gradient paper behind the subtree.' },
    ], ThemeDemo),
  e('ThemeImageExtractor', 'Foundation', 'Upload an image and re-theme the whole subtree from its dominant colour.',
    IMP('ThemeImageExtractor') + '<ThemeImageExtractor />', [], () => <ThemeImageExtractor />),
  e('Heading', 'Typography', 'Serif display typography for high-impact titles.',
    IMP('Heading') + `<Heading level={1}>Herbarium</Heading>\n<Heading level={2}>Specimens</Heading>\n<Heading level={3} serif={false}>Index</Heading>`,
    [
      { name: 'level', type: '1 | 2 | 3 | 4', default: '1' },
      { name: 'serif', type: 'boolean', default: 'true', notes: 'Cinzel when true, Space Grotesk otherwise.' },
      { name: 'className', type: 'string' },
    ],
    () => (
      <div className="space-y-3">
        <Heading level={1}>Herbarium</Heading>
        <Heading level={2}>Specimens</Heading>
        <Heading level={3} serif={false}>Index</Heading>
      </div>
    )),
  e('Text', 'Typography', 'Body, mono and caption text styles.',
    IMP('Text') + `<Text variant="body">Body text</Text>\n<Text variant="mono">Mono text</Text>\n<Text variant="caption">Caption text</Text>`,
    [{ name: 'variant', type: "'body' | 'mono' | 'caption'", default: "'body'" }, { name: 'className', type: 'string' }],
    () => (
      <div className="space-y-2">
        <Text variant="body">Leaves alternate, ovate, with serrated margins.</Text>
        <Text variant="mono">SPECIMEN_ID: RD-0042</Text>
        <Text variant="caption">Collected at dawn, 12 May</Text>
      </div>
    )),
  e('SectionHeader', 'Typography', 'Section title with subtitle and a reference index.',
    IMP('SectionHeader') + `<SectionHeader title="Archive" subtitle="Pressed and catalogued" index="01" />`,
    [{ name: 'title', type: 'string' }, { name: 'subtitle', type: 'string' }, { name: 'index', type: 'string', notes: 'Rendered as [ REF-index ].' }],
    () => <SectionHeader title="Archive" subtitle="Pressed and catalogued" index="01" />),
  e('Separator', 'Layout', 'Hairline rule, horizontal or vertical.',
    IMP('Separator') + `<Separator />\n<Separator orientation="vertical" />`,
    [{ name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'" }, { name: 'className', type: 'string' }],
    () => (
      <div className="space-y-4">
        <Text>Above</Text>
        <Separator />
        <div className="flex h-8 items-center gap-4"><Text>Left</Text><Separator orientation="vertical" /><Text>Right</Text></div>
      </div>
    )),
  e('BrutalCard', 'Layout', 'The fundamental container. Hard edges, an optional tab title and seeded floral corner decorations.',
    IMP('BrutalCard') + `<BrutalCard title="Basic card">Content goes here…</BrutalCard>\n\n<BrutalCard title="Decorated" decorations={['tl', 'br']} decorationSeed={42}>\n  With floral decoration\n</BrutalCard>`,
    [
      { name: 'title', type: 'string', notes: 'Tab label on the top edge.' },
      { name: 'decorations', type: "Array<'tl' | 'tr' | 'bl' | 'br'>", default: '[]' },
      { name: 'decorationSeed', type: 'number | string', notes: 'Deterministically picks a decoration variant.' },
      { name: 'className', type: 'string' },
    ],
    () => (
      <div className="grid gap-6 sm:grid-cols-2">
        <BrutalCard title="Basic card" className="min-h-[140px]"><Text className="pt-2">Content goes here…</Text></BrutalCard>
        <BrutalCard title="Decorated" decorations={['tl', 'br']} decorationSeed={42} className="min-h-[140px]"><Text className="pt-2">With floral decoration</Text></BrutalCard>
      </div>
    )),
  e('Decorations', 'Layout', 'Corner accents (pressed flowers and thorns) placed absolutely over a container.',
    IMP('Decorations') + `<div className="relative">\n  <Decorations positions={['tl', 'br']} sizeScale={1.2} seed="session-1" className="absolute inset-0 pointer-events-none" />\n</div>`,
    [
      { name: 'positions', type: "Array<'tl' | 'tr' | 'bl' | 'br'>", notes: 'Defaults to all four corners.' },
      { name: 'sizeScale', type: 'number', default: '1' },
      { name: 'seed', type: 'number | string', notes: 'Selects a deterministic variant per corner.' },
      { name: 'show', type: 'boolean', default: 'true' },
    ],
    () => (
      <div className="relative h-48 border border-bio-black bg-bio-white">
        <Decorations positions={['tr', 'bl']} seed={7} className="absolute inset-0 pointer-events-none" />
      </div>
    )),
  e('ImageFrame', 'Data Display', 'Framed, dithered image with a caption strip.',
    IMP('ImageFrame') + `<ImageFrame src="/rosa.jpg" caption="Rosa damascena" />`,
    [{ name: 'src', type: 'string' }, { name: 'caption', type: 'string' }],
    () => <div className="max-w-xs"><ImageFrame src="https://picsum.photos/seed/flower1/600/800" caption="Rosa damascena" /></div>),
  // ---- Inputs ----
  e('Button', 'Inputs', 'High-contrast interaction points with hard shadows.',
    IMP('Button') + `<Button variant="primary">Primary</Button>\n<Button variant="outline">Outline</Button>\n<Button variant="destructive">Destructive</Button>\n<Button variant="ghost">Ghost</Button>`,
    [
      { name: 'variant', type: "'primary' | 'outline' | 'ghost' | 'destructive'", default: "'primary'" },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'" },
      { name: 'icon', type: 'ReactNode', notes: 'Trailing icon.' },
      { name: '...rest', type: 'ButtonHTMLAttributes' },
    ],
    () => (
      <div className="flex flex-wrap gap-3">
        <Button>Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="ghost">Ghost</Button>
        <Button size="sm" icon={<Sprout size={14} />}>Small</Button>
      </div>
    )),
  e('Input', 'Inputs', 'Text input with a focus underline.',
    IMP('Input') + `<Input placeholder="Enter data…" />\n<Input disabled placeholder="Disabled" />`,
    [{ name: '...rest', type: 'InputHTMLAttributes', notes: 'Forwards ref to the <input>.' }],
    () => <div className="space-y-3"><Input placeholder="Enter data…" /><Input disabled placeholder="Disabled" /></div>),
  e('Textarea', 'Inputs', 'Multi-line text input.',
    IMP('Textarea') + `<Textarea placeholder="Field notes…" rows={4} />`,
    [{ name: '...rest', type: 'TextareaHTMLAttributes', notes: 'Forwards ref to the <textarea>.' }],
    () => <Textarea placeholder="Field notes…" rows={4} />),
  e('Checkbox', 'Inputs', 'Square checkbox with a label.',
    IMP('Checkbox') + `<Checkbox label="Confirm protocol" checked={on} onChange={setOn} />`,
    [{ name: 'checked', type: 'boolean' }, { name: 'onChange', type: '(checked: boolean) => void' }, { name: 'label', type: 'string' }],
    ControlsDemo),
  e('Switch', 'Inputs', 'Boolean toggle with a label.',
    IMP('Switch') + `<Switch label="System power" checked={on} onChange={setOn} />`,
    [{ name: 'checked', type: 'boolean' }, { name: 'onChange', type: '(checked: boolean) => void' }, { name: 'label', type: 'string' }],
    ControlsDemo),
  e('Slider', 'Inputs', 'Range input with a brutalist thumb.',
    IMP('Slider') + `<Slider value={value} min={0} max={100} onChange={setValue} />`,
    [{ name: 'value', type: 'number' }, { name: 'min', type: 'number', default: '0' }, { name: 'max', type: 'number', default: '100' }, { name: 'onChange', type: '(value: number) => void' }],
    ControlsDemo),
  e('Select', 'Inputs', 'Native dropdown select.',
    IMP('Select') + `<Select options={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} value={v} onChange={setV} />`,
    [{ name: 'options', type: '{ value: string; label: string }[]' }, { name: 'value', type: 'string' }, { name: 'onChange', type: '(value: string) => void' }, { name: 'className', type: 'string' }],
    SelectDemo),
  e('RadioGroup', 'Inputs', 'Radio buttons for one exclusive choice.',
    IMP('RadioGroup') + `<RadioGroup name="specimen" options={options} value={v} onChange={setV} />`,
    [{ name: 'options', type: '{ value: string; label: string }[]' }, { name: 'value', type: 'string' }, { name: 'onChange', type: '(value: string) => void' }, { name: 'name', type: 'string' }],
    RadioDemo),
  e('Combobox', 'Inputs', 'Searchable select.',
    IMP('Combobox') + `<Combobox options={options} value={v} onChange={setV} placeholder="Search…" />`,
    [{ name: 'options', type: '{ value: string; label: string }[]' }, { name: 'value', type: 'string' }, { name: 'onChange', type: '(value: string) => void' }, { name: 'placeholder', type: 'string', default: "'Select...'" }],
    ComboDemo),
  e('Calendar', 'Inputs', 'Month grid date picker.',
    IMP('Calendar') + `<Calendar selected={date} onSelect={setDate} />`,
    [{ name: 'selected', type: 'Date' }, { name: 'onSelect', type: '(date: Date) => void' }],
    CalendarDemo),
  e('TimeInput', 'Inputs', 'Time of day input.',
    IMP('TimeInput') + `<TimeInput value="06:30" onChange={setTime} />`,
    [{ name: 'value', type: 'string', notes: 'HH:MM' }, { name: 'onChange', type: '(value: string) => void' }],
    TimeDemo),
  // ---- Feedback ----
  e('Alert', 'Feedback', 'System status messages.',
    IMP('Alert') + `<Alert variant="warning" title="Warning">System unstable.</Alert>`,
    [{ name: 'title', type: 'string' }, { name: 'variant', type: "'info' | 'error' | 'warning'", default: "'info'" }, { name: 'children', type: 'ReactNode' }],
    () => (
      <div className="space-y-3">
        <Alert title="Note">System operating normally.</Alert>
        <Alert variant="warning" title="Warning">Humidity rising in bay 3.</Alert>
        <Alert variant="error" title="Critical">Breach detected.</Alert>
      </div>
    )),
  e('Badge', 'Feedback', 'Small status label.',
    IMP('Badge') + `<Badge variant="success">Active</Badge>`,
    [{ name: 'variant', type: "'default' | 'outline' | 'destructive' | 'success'", default: "'default'" }, { name: 'className', type: 'string' }],
    () => <div className="flex flex-wrap gap-2"><Badge>Default</Badge><Badge variant="outline">Outline</Badge><Badge variant="success">Active</Badge><Badge variant="destructive">Toxic</Badge></div>),
  e('Progress', 'Feedback', 'Determinate progress bar.',
    IMP('Progress') + `<Progress value={60} />`,
    [{ name: 'value', type: 'number' }, { name: 'max', type: 'number', default: '100' }, { name: 'className', type: 'string' }],
    () => <div className="space-y-3"><Progress value={25} /><Progress value={60} /><Progress value={90} /></div>),
  e('Skeleton', 'Feedback', 'Pulsing placeholder while content loads.',
    IMP('Skeleton') + `<Skeleton className="h-6 w-48" />`,
    [{ name: 'className', type: 'string', notes: 'Size it with utility classes.' }],
    () => <div className="space-y-2"><Skeleton className="h-6 w-48" /><Skeleton className="h-4 w-64" /><Skeleton className="h-4 w-56" /></div>),
  e('Avatar', 'Feedback', 'Square identity tile with fallback initials.',
    IMP('Avatar') + `<Avatar src="/me.jpg" fallback="JD" size="md" />`,
    [{ name: 'src', type: 'string' }, { name: 'fallback', type: 'string' }, { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'" }],
    () => <div className="flex items-end gap-3"><Avatar fallback="JD" size="sm" /><Avatar fallback="MK" /><Avatar src="https://picsum.photos/seed/user1/100/100" fallback="AR" size="lg" /></div>),
  e('Kbd', 'Feedback', 'Keyboard key.',
    IMP('Kbd') + `<Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>`, [{ name: 'children', type: 'ReactNode' }],
    () => <span className="font-mono text-sm"><Kbd>Ctrl</Kbd> + <Kbd>K</Kbd></span>),
  // ---- Data display ----
  e('Accordion', 'Data Display', 'Expandable sections.',
    IMP('Accordion') + `<Accordion items={[{ title: 'Section 1', content: 'Content 1' }, { title: 'Section 2', content: 'Content 2' }]} />`,
    [{ name: 'items', type: '{ title: string; content: ReactNode }[]' }, { name: 'className', type: 'string' }],
    () => <Accordion items={[{ title: 'Habitat', content: 'Temperate woodland edges.' }, { title: 'Toxicity', content: 'All parts are poisonous.' }, { title: 'Uses', content: 'Historically used in cosmetics.' }]} />),
  e('Tabs', 'Data Display', 'Switch between panels.',
    IMP('Tabs') + `<Tabs tabs={[{ label: 'Tab 1', content: 'Content 1' }, { label: 'Tab 2', content: 'Content 2' }]} />`,
    [{ name: 'tabs', type: '{ label: string; content: ReactNode }[]' }, { name: 'defaultTab', type: 'number', default: '0' }],
    () => <Tabs tabs={[{ label: 'Overview', content: <Text>Perennial, 60–120cm.</Text> }, { label: 'Care', content: <Text>Partial shade, moist soil.</Text> }, { label: 'Log', content: <Text variant="mono">No entries.</Text> }]} />),
  e('Table', 'Data Display', 'Bordered data table.',
    IMP('Table') + `<Table headers={['ID', 'Name', 'Status']} data={[['01', 'Rosa', 'Active']]} />`,
    [{ name: 'headers', type: 'string[]' }, { name: 'data', type: 'string[][]' }, { name: 'className', type: 'string' }],
    () => <Table headers={['ID', 'Specimen', 'Status']} data={[['RD-01', 'Rosa damascena', 'Active'], ['DP-07', 'Digitalis purpurea', 'Dormant'], ['AB-13', 'Atropa belladonna', 'Sealed']]} />),
  e('Chart', 'Data Display', 'Line or bar chart (Chart.js).',
    IMP('Chart') + `<Chart type="line" label="Growth" data={[3, 5, 4, 8]} labels={['W1', 'W2', 'W3', 'W4']} />`,
    [
      { name: 'type', type: "'line' | 'bar'" },
      { name: 'data', type: 'number[]' },
      { name: 'labels', type: 'string[]' },
      { name: 'label', type: 'string' },
      { name: 'color', type: 'string', default: "'#0a0a0a'" },
      { name: 'height', type: 'number', default: '200' },
    ],
    () => (
      <div className="grid gap-4 sm:grid-cols-2">
        <Chart type="line" label="Growth (cm)" data={[3, 5, 4, 8, 11, 10, 14]} labels={['M', 'T', 'W', 'T', 'F', 'S', 'S']} />
        <Chart type="bar" label="Yield" data={[12, 19, 7, 15]} labels={['Q1', 'Q2', 'Q3', 'Q4']} color="#ff3300" />
      </div>
    )),
  e('Terminal', 'Data Display', 'Live or simulated console read-out. Lines are rendered as HTML: never pass untrusted input.',
    IMP('Terminal') + `<Terminal lines={['Initializing…', 'Ready']} isLoading />`,
    [{ name: 'lines', type: 'string[]', notes: 'Trusted HTML strings.' }, { name: 'isLoading', type: 'boolean', notes: 'Shows a blinking cursor line.' }],
    () => <Terminal lines={['Initializing botanical neural network…', 'Loading taxonomy database… [OK]', 'System ready for input.']} isLoading />),
  e('Ticker', 'Data Display', 'Scrolling marquee for status lines.',
    IMP('Ticker') + `<Ticker text="System online" />`, [{ name: 'text', type: 'string' }],
    () => <Ticker text="Greenhouse 4 humidity nominal" />),
  e('Barcode', 'Data Display', 'Decorative barcode for the machine-label vibe.',
    IMP('Barcode') + '<Barcode />', [], () => <div className="max-w-xs"><Barcode /></div>),
  e('AnalogueClock', 'Data Display', 'Live analogue clock.',
    IMP('AnalogueClock') + '<AnalogueClock />', [], () => <AnalogueClock />),
  // ---- Navigation ----
  e('Breadcrumb', 'Navigation', 'Navigation hierarchy trail.',
    IMP('Breadcrumb') + `<Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Archive', href: '/archive' }, { label: 'RD-0042' }]} />`,
    [{ name: 'items', type: '{ label: string; href?: string }[]', notes: 'The last item without href is the current page.' }, { name: 'className', type: 'string' }],
    () => <Breadcrumb items={[{ label: 'Home', href: '#' }, { label: 'Archive', href: '#' }, { label: 'RD-0042' }]} />),
  e('Sidebar', 'Navigation', 'App sidebar with header, scrolling content, items and a footer.',
    IMP('Sidebar, SidebarHeader, SidebarContent, SidebarItem, SidebarFooter') +
      `<Sidebar>\n  <SidebarHeader>Herbarium</SidebarHeader>\n  <SidebarContent>\n    <SidebarItem label="Specimens" icon={<Leaf size={14} />} active />\n    <SidebarItem label="Database" icon={<Database size={14} />} badge="3" />\n  </SidebarContent>\n  <SidebarFooter>\n    <SidebarItem label="Settings" icon={<Settings size={14} />} />\n  </SidebarFooter>\n</Sidebar>`,
    [
      { name: 'Sidebar.className', type: 'string' },
      { name: 'SidebarItem.label', type: 'string' },
      { name: 'SidebarItem.icon', type: 'ReactNode' },
      { name: 'SidebarItem.active', type: 'boolean' },
      { name: 'SidebarItem.badge', type: 'string' },
      { name: 'SidebarItem.onClick', type: '() => void' },
    ],
    () => {
      const [active, setActive] = useState('Specimens');
      return (
        <div className="h-72 border border-bio-black">
          <Sidebar className="h-full w-60">
            <SidebarHeader><span className="font-serif font-bold">Herbarium</span></SidebarHeader>
            <SidebarContent>
              {[['Specimens', <Leaf key="l" size={14} />], ['Database', <Database key="d" size={14} />]].map(([label, icon]) => (
                <SidebarItem key={label as string} label={label as string} icon={icon} active={active === label} onClick={() => setActive(label as string)} badge={label === 'Database' ? '3' : undefined} />
              ))}
            </SidebarContent>
            <SidebarFooter><SidebarItem label="Settings" icon={<Settings size={14} />} /></SidebarFooter>
          </Sidebar>
        </div>
      );
    }),
  // ---- Overlays ----
  e('Modal', 'Overlays', 'Modal dialog for focus or confirmation.',
    IMP('Modal') + `<Modal isOpen={open} onClose={() => setOpen(false)} title="Specimen">\n  Content\n</Modal>`,
    [{ name: 'isOpen', type: 'boolean' }, { name: 'onClose', type: '() => void' }, { name: 'title', type: 'string' }, { name: 'children', type: 'ReactNode' }],
    ModalDemo),
  e('Drawer', 'Overlays', 'Side panel for menus or quick actions.',
    IMP('Drawer') + `<Drawer isOpen={open} onClose={() => setOpen(false)} side="right">\n  Content\n</Drawer>`,
    [{ name: 'isOpen', type: 'boolean' }, { name: 'onClose', type: '() => void' }, { name: 'side', type: "'left' | 'right'", default: "'right'" }],
    DrawerDemo),
  e('CommandPalette', 'Overlays', 'Global command launcher on Ctrl/Cmd+K.',
    IMP('CommandPalette') + `<CommandPalette onNavigate={(view) => go(view)} />\n// or controlled:\n<CommandPalette isOpen={open} onOpenChange={setOpen} />`,
    [
      { name: 'onNavigate', type: '(view: ViewState) => void' },
      { name: 'isOpen', type: 'boolean', notes: 'Controlled open state. Ctrl/Cmd+K still toggles.' },
      { name: 'onOpenChange', type: '(open: boolean) => void' },
    ],
    PaletteDemo),
  e('ContextMenu', 'Overlays', 'Right-click menu around any content.',
    IMP('ContextMenu') + `<ContextMenu items={[{ label: 'Copy', action: copy, shortcut: '⌘C' }, { label: 'Delete', action: del, destructive: true }]}>\n  Right-click here\n</ContextMenu>`,
    [{ name: 'items', type: '{ label: string; action: () => void; shortcut?: string; destructive?: boolean }[]' }, { name: 'children', type: 'ReactNode' }, { name: 'className', type: 'string' }],
    () => (
      <ContextMenu items={[{ label: 'Copy ID', action: () => {}, shortcut: '⌘C' }, { label: 'Duplicate', action: () => {} }, { label: 'Destroy sample', action: () => {}, destructive: true }]}>
        <div className="grid h-32 place-items-center border border-dashed border-bio-black font-mono text-xs uppercase">Right-click here</div>
      </ContextMenu>
    )),
];
