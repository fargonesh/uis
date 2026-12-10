import { useState } from 'react';
import { Bell, Globe, House, Heart, MessageCircle, Repeat2, Search, Send, Server, ShieldCheck, Star, Dices } from 'lucide-react';
import {
  Avatar, Badge, Button, Compose, ContentWarning, Count, Field, Icon, IconButton, InstanceChip, Post, RerollMark,
  SkeinMark, Stat, Surface, Switch, Tabs, Toast, auditPalette, useSkein, useToast, TOKEN_ROLES, type SkeinTokenName,
} from '@fargone/uis/skein';
import type { DocEntry } from '../types';

const IMP = (names: string) => `import { ${names} } from '@fargone/uis/skein';\n\n`;
const stage = 'flex flex-wrap items-center gap-3.5';

function e(name: string, category: string, description: string, usage: string, props: DocEntry['props'], Demo: DocEntry['Demo']): DocEntry {
  return { name, category, description, usage, props, Demo };
}

const MARA = { name: 'Mara Okafor', handle: 'mara', color: 'var(--sea)', verified: true };

function ToastDemo() {
  const toast = useToast();
  return (
    <div className={stage}>
      <Toast message="Posted to 3 servers." action="Undo" />
      <Button variant="soft" icon={Bell} onClick={() => toast({ message: 'Posted to 3 servers.', action: 'Undo' })}>
        Fire a toast
      </Button>
    </div>
  );
}

function SwitchDemo() {
  const [a, setA] = useState(true);
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Switch label="Hide boosts from other servers" checked={a} onChange={setA} />
      <Switch label="Approve followers" />
    </div>
  );
}

function PaletteDemo() {
  const { palette, reroll, theme } = useSkein();
  const audit = auditPalette(palette);
  const t = theme === 'dark' ? palette.dark : palette.light;
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <RerollMark size={96} />
        <div>
          <div style={{ font: '800 22px var(--disp)' }}>{palette.name}</div>
          <div className="sk-mute" style={{ fontSize: 14 }}>
            {audit.pass}/{audit.total} contrast checks pass · lowest {audit.lowest.toFixed(1)}:1
          </div>
          <Button size="sm" variant="soft" icon={Dices} onClick={reroll} className="mt-2">Reroll colours</Button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {(Object.keys(TOKEN_ROLES) as SkeinTokenName[]).map((k) => (
          <div key={k} className="flex items-center gap-2" style={{ fontSize: 13 }}>
            <i style={{ width: 18, height: 18, borderRadius: 99, background: t[k], border: '1px solid var(--line)', display: 'inline-block' }} />
            <code>--{k}</code>
          </div>
        ))}
      </div>
    </div>
  );
}

export const SKEIN_ENTRIES: DocEntry[] = [
  e('SkeinProvider', 'Foundation', 'Root for Skein. Applies a generated, contrast-checked palette as CSS variables, resolves light/dark, and hosts the toast stack. Every palette it generates is nudged until all 13 text pairs pass WCAG AA.',
    IMP('SkeinProvider, useSkein, generatePalette') + `<SkeinProvider theme="system" palette={generatePalette(242)}>\n  <App />\n</SkeinProvider>\n\nconst { palette, reroll, toast } = useSkein();`,
    [
      { name: 'theme', type: "'light' | 'dark' | 'system'", default: "'system'" },
      { name: 'palette', type: 'SkeinPalette', notes: 'Controlled palette. Omit to start from Ultramarine.' },
      { name: 'onPaletteChange', type: '(p: SkeinPalette) => void' },
      { name: 'page', type: 'boolean', default: 'false', notes: 'Paint --bg on the wrapper.' },
    ],
    PaletteDemo),
  e('SkeinMark', 'Foundation', 'The logo mark: one thread looping through itself, a gold node at each end. The only non-Lucide SVG allowed.',
    IMP('SkeinMark, RerollMark') + `<SkeinMark size={30} />\n<RerollMark size={240} /> // tap to reroll the palette`,
    [{ name: 'size', type: 'number', default: '30' }, { name: 'color', type: 'string', default: 'currentColor' }, { name: 'title', type: 'string', notes: 'Accessible name; decorative when omitted.' }],
    () => (
      <div className={stage} style={{ gap: 22 }}>
        <div style={{ background: 'var(--pri)', color: '#fff', borderRadius: 28, padding: 18 }}><SkeinMark size={64} /></div>
        <div style={{ background: '#171a2e', color: '#fff', borderRadius: 28, padding: 18 }}><SkeinMark size={64} /></div>
        <div style={{ color: 'var(--pri)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <SkeinMark size={44} />
          <span style={{ font: '800 36px var(--disp)', color: 'var(--ink)' }}>skein</span>
        </div>
      </div>
    )),
  e('Icon', 'Foundation', 'Lucide is the only icon set in Skein. 2px stroke, currentColor, sized 16 / 20 / 24.',
    IMP('Icon') + `import { Repeat2 } from 'lucide-react';\n\n<Icon icon={Repeat2} size={20} label="Boost" />`,
    [
      { name: 'icon', type: 'LucideIcon', notes: 'Required. A lucide-react component.' },
      { name: 'size', type: '16 | 20 | 24', default: '20' },
      { name: 'label', type: 'string', notes: 'Sets role=img. Omit for decorative icons (aria-hidden).' },
      { name: 'tone', type: "'inherit' | 'pri' | 'sea' | 'rose' | 'gold'", default: "'inherit'" },
    ],
    () => (
      <div className={stage}>
        {[House, Bell, Search, Send, Server, ShieldCheck, Heart].map((g, i) => <Icon key={i} icon={g} size={24} />)}
        <Icon icon={ShieldCheck} tone="sea" size={24} label="Verified" />
        <Icon icon={Heart} tone="rose" size={24} label="Liked" />
      </div>
    )),
  e('Button', 'Actions', 'Triggers an action. One primary per screen.',
    IMP('Button') + `<Button variant="primary" size="md">Post</Button>`,
    [
      { name: 'variant', type: "'primary' | 'soft' | 'ghost' | 'danger'", default: "'primary'" },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'" },
      { name: 'icon', type: 'LucideIcon', notes: 'Leading icon, 8px gap.' },
      { name: 'block', type: 'boolean', default: 'false', notes: 'Full width.' },
      { name: 'disabled', type: 'boolean', default: 'false', notes: 'Dims to 45%.' },
    ],
    () => (
      <div className={stage}>
        <Button>Post</Button>
        <Button variant="soft">Follow</Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="danger">Block server</Button>
        <Button size="sm">Small</Button>
        <Button size="lg" icon={Send}>Large</Button>
        <Button disabled>Disabled</Button>
      </div>
    )),
  e('IconButton', 'Actions', 'Round, label-less action. Always needs a label.',
    IMP('IconButton') + `import { Repeat2 } from 'lucide-react';\n\n<IconButton label="Boost" icon={Repeat2} active tone="sea" />`,
    [
      { name: 'label', type: 'string', notes: 'Required accessible name.' },
      { name: 'icon', type: 'LucideIcon', notes: 'Required.' },
      { name: 'active', type: 'boolean', default: 'false', notes: 'Applies the tone colour.' },
      { name: 'tone', type: "'sea' | 'gold' | 'rose'", default: "'sea'" },
      { name: 'count', type: 'number', notes: 'Shown next to the glyph.' },
    ],
    () => {
      const [b, setB] = useState(true);
      const [f, setF] = useState(true);
      return (
        <div className={stage}>
          <IconButton label="Reply" icon={MessageCircle} />
          <IconButton label="Boost" icon={Repeat2} active={b} onClick={() => setB(!b)} />
          <IconButton label="Favourite" icon={Star} tone="gold" active={f} onClick={() => setF(!f)} />
          <IconButton label="Server info" icon={Globe} />
        </div>
      );
    }),
  e('Avatar', 'Identity', 'Squircle for people (servers get circles). Optional dot: verified on their server.',
    IMP('Avatar') + `<Avatar name="Kai" src={url} size="md" verified />`,
    [
      { name: 'name', type: 'string', notes: 'Required. Initial fallback and alt text.' },
      { name: 'src', type: 'string' },
      { name: 'size', type: "'s' | 'md' | 'l'", default: "'md'", notes: '30 / 44 / 64px' },
      { name: 'verified', type: 'boolean', default: 'false' },
      { name: 'color', type: 'string', notes: 'Fallback fill.' },
    ],
    () => (
      <div className={stage}>
        <Avatar name="Fen" size="s" />
        <Avatar name="Mara" color="var(--sea)" />
        <Avatar name="Kai" color="var(--rose)" verified />
        <Avatar name="Jun" color="var(--ink)" size="l" />
      </div>
    )),
  e('Badge', 'Identity', 'Short status labels. Count shows notification totals.',
    IMP('Badge, Count') + `<Badge tone="sea">Verified</Badge>\n<Count value={12} />`,
    [
      { name: 'tone', type: "'neutral' | 'pri' | 'sea' | 'gold' | 'rose'", default: "'neutral'" },
      { name: 'icon', type: 'LucideIcon' },
      { name: 'children', type: 'ReactNode', notes: 'One or two words.' },
      { name: 'Count.value', type: 'number', notes: 'Shows 99+ above max.' },
      { name: 'Count.max', type: 'number', default: '99' },
    ],
    () => (
      <div className={stage}>
        <Badge>Bot</Badge>
        <Badge tone="pri">Admin</Badge>
        <Badge tone="sea">Verified</Badge>
        <Badge tone="gold">Boosted</Badge>
        <Count value={12} />
        <Count value={240} />
      </div>
    )),
  e('InstanceChip', 'Identity', 'Shows which server a person or post lives on. Always visible, never hidden in menus.',
    IMP('InstanceChip') + `<InstanceChip domain="skein.social" color="#12a07c" />`,
    [
      { name: 'domain', type: 'string', notes: 'Required. Server hostname.' },
      { name: 'color', type: 'string', notes: 'Dot colour; hashed from the domain if omitted.' },
      { name: 'size', type: "'sm' | 'md'", default: "'md'" },
      { name: 'onClick', type: '() => void', notes: 'Renders a button that opens the server profile.' },
    ],
    () => (
      <div className={stage}>
        <InstanceChip domain="skein.social" color="var(--sea)" />
        <InstanceChip domain="treehouse.town" color="var(--gold)" />
        <InstanceChip domain="quiet.garden" onClick={() => {}} />
      </div>
    )),
  e('Field', 'Forms', 'Labelled text input or textarea with hint and error states.',
    IMP('Field') + `<Field label="Handle" hint="Includes your server." error={err} />`,
    [
      { name: 'label', type: 'string', notes: 'Required. Always visible, never placeholder-only.' },
      { name: 'hint', type: 'string' },
      { name: 'error', type: 'string', notes: 'Replaces the hint, rose border.' },
      { name: 'multiline', type: 'boolean', default: 'false' },
      { name: 'value / defaultValue', type: 'string' },
      { name: 'onChange', type: '(value: string) => void' },
    ],
    () => (
      <div className="grid w-full gap-4 sm:grid-cols-2">
        <Field label="Handle" placeholder="you@skein.social" hint="Includes your server." />
        <Field label="Server" defaultValue="skein..social" error="That address isn’t valid. Check for a stray dot." />
      </div>
    )),
  e('Switch', 'Forms', 'Instant on/off setting. Use a checkbox when a Save step is needed.',
    IMP('Switch') + `<Switch checked={on} onChange={setOn} label="Approve followers" />`,
    [
      { name: 'checked', type: 'boolean' },
      { name: 'defaultChecked', type: 'boolean', default: 'false' },
      { name: 'onChange', type: '(value: boolean) => void', notes: 'Fires immediately.' },
      { name: 'label', type: 'string', notes: 'Required. Visible text beside the switch.' },
    ],
    SwitchDemo),
  e('Tabs', 'Navigation', 'Switch between timelines. Equal width; the selected tab gets a 3px primary underline.',
    IMP('Tabs') + `<Tabs items={['Home', 'Local', 'Federated']} value={tab} onChange={setTab} />`,
    [{ name: 'items', type: 'string[]', notes: '2–4 recommended.' }, { name: 'value', type: 'string' }, { name: 'defaultValue', type: 'string', default: 'items[0]' }, { name: 'onChange', type: '(value: string) => void' }],
    () => <Tabs items={['Home', 'Local', 'Federated']} />),
  e('Post', 'Social', 'The core unit: author, server, content and actions. Reactions toggle in place.',
    IMP('Post') + `<Post\n  author={{ name: 'Mara Okafor', handle: 'mara', verified: true }}\n  instance="treehouse.town"\n  time="2h"\n  content="Moved my account to a smaller server today."\n  stats={{ replies: 3, boosts: 12, favs: 48 }}\n/>`,
    [
      { name: 'author', type: 'SkeinUser', notes: 'name, handle, avatar?, color?, verified?' },
      { name: 'instance', type: 'string', notes: 'Rendered as an InstanceChip.' },
      { name: 'content', type: 'ReactNode' },
      { name: 'contentWarning', type: 'string', notes: 'Collapses the body behind a ContentWarning.' },
      { name: 'time', type: 'string' },
      { name: 'stats', type: '{ replies, boosts, favs }' },
      { name: 'boosted / favourited', type: 'boolean', default: 'false', notes: 'Initial toggle state.' },
      { name: 'onReply / onBoost / onFavourite', type: 'callbacks' },
    ],
    () => (
      <Post
        author={MARA}
        instance="treehouse.town"
        time="2h"
        content="Moved my account to a smaller server today. All 400 followers came along without me doing a thing."
        stats={{ replies: 3, boosts: 12, favs: 48 }}
      />
    )),
  e('ContentWarning', 'Social', 'Hides sensitive content until opened. The author’s warning is the label, shown verbatim.',
    IMP('ContentWarning') + `<ContentWarning label="Politics" summary="1 paragraph">…</ContentWarning>`,
    [{ name: 'label', type: 'string', notes: 'Required. Author-written warning.' }, { name: 'summary', type: 'string' }, { name: 'defaultOpen', type: 'boolean', default: 'false' }, { name: 'children', type: 'ReactNode' }],
    () => (
      <Surface className="w-full">
        <ContentWarning label="Politics" summary="1 paragraph">Mara says the new server is faster, and the cat approves.</ContentWarning>
      </Surface>
    )),
  e('Compose', 'Social', 'Post editor with attachments, cycling visibility and a live character count.',
    IMP('Compose') + `<Compose limit={500} visibility="public" onSubmit={send} />`,
    [
      { name: 'limit', type: 'number', default: '500', notes: 'Counter turns rose under 20.' },
      { name: 'visibility', type: "'public' | 'unlisted' | 'followers' | 'direct'", default: "'public'" },
      { name: 'replyTo', type: 'string', notes: 'Prefills a mention.' },
      { name: 'onSubmit', type: '(draft) => void | Promise<void>', notes: 'Post button disabled while pending.' },
    ],
    () => {
      const toast = useToast();
      return <Compose onSubmit={() => toast('Posted to 3 servers.')} />;
    }),
  e('Toast', 'Feedback', 'Brief confirmation with one optional action. Past tense, one sentence.',
    IMP('useToast, Toast') + `const toast = useToast();\ntoast({ message: 'Posted to 3 servers.', action: 'Undo' });`,
    [
      { name: 'message', type: 'string', notes: 'Required.' },
      { name: 'action', type: 'string', notes: 'One verb, gold text.' },
      { name: 'onAction', type: '() => void' },
      { name: 'duration', type: 'number', default: '5000' },
    ],
    ToastDemo),
  e('Stat', 'Feedback', 'Big number with a caption, for dashboards and audits.',
    IMP('Stat') + `<Stat value="26/26" label="contrast checks pass" />`,
    [{ name: 'value', type: 'ReactNode' }, { name: 'label', type: 'ReactNode' }],
    () => (
      <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
        <Stat value="1,204" label="followers" />
        <Stat value="38" label="servers reached" />
        <Stat value="4.9:1" label="lowest contrast" />
      </div>
    )),
];
