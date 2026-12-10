import { useState, type CSSProperties } from 'react';
import { Bell, Heart, MessageCircle, Repeat2, Search, Server, UserPlus, Users } from 'lucide-react';
import {
  Avatar, Badge, Button, Compose, Count, Field, Icon, IconButton, InstanceChip, Post, SkeinMark, Stat, Surface,
  Switch, Tabs, useToast,
} from '@fargone/uis/skein';
import type { Block } from '../types';

const IMP = (names: string) => `import { ${names} } from '@fargone/uis/skein';\n\n`;
const pad: CSSProperties = { padding: 24 };

function Hero() {
  return (
    <div style={{ ...pad, display: 'grid', gap: 24, alignItems: 'center' }} className="md:grid-cols-[1.2fr_1fr]">
      <div>
        <Badge tone="sea">Open network · 2,400 servers</Badge>
        <h1 className="sk-h1" style={{ fontSize: 'clamp(40px,7vw,68px)', marginTop: 12 }}>Your people, on any server.</h1>
        <p className="sk-lead" style={{ marginTop: 12, fontSize: 18 }}>Skein is a social app for a network nobody owns. Pick a home, follow anyone, move whenever you like.</p>
        <div style={{ display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap' }}>
          <Button size="lg">Join a server</Button>
          <Button size="lg" variant="ghost">How it works</Button>
        </div>
      </div>
      <div style={{ background: 'var(--pri)', borderRadius: 36, aspectRatio: '1', display: 'grid', placeItems: 'center', maxWidth: 260, width: '100%', justifySelf: 'center' }}>
        <SkeinMark size={160} color="#fff" />
      </div>
    </div>
  );
}

const POSTS = [
  { author: { name: 'Mara Okafor', handle: 'mara', color: 'var(--sea)', verified: true }, instance: 'treehouse.town', time: '2h', content: 'Moved my account to a smaller server today. All 400 followers came along without me doing a thing.', stats: { replies: 3, boosts: 12, favs: 48 } },
  { author: { name: 'Kai Brandt', handle: 'kai', color: 'var(--rose)' }, instance: 'quiet.garden', time: '5h', content: 'Election night thoughts', contentWarning: 'Politics', stats: { replies: 9, boosts: 2, favs: 15 } },
  { author: { name: 'Jun Park', handle: 'jun', color: 'var(--ink)' }, instance: 'skein.social', time: '1d', content: 'The cat has opinions about the new server. Mostly positive. Some biting.', stats: { replies: 1, boosts: 30, favs: 210 }, favourited: true },
];

function Timeline() {
  const toast = useToast();
  return (
    <div style={{ ...pad, display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 640, margin: '0 auto' }}>
      <Tabs items={['Home', 'Local', 'Federated']} />
      <Compose onSubmit={() => toast({ message: 'Posted to 3 servers.', action: 'Undo' })} />
      {POSTS.map((p) => <Post key={p.author.handle} {...p} />)}
    </div>
  );
}

function Profile() {
  const [following, setFollowing] = useState(false);
  return (
    <div style={pad}>
      <Surface style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ height: 110, background: 'linear-gradient(120deg, var(--pri), var(--sea))' }} />
        <div style={{ padding: '0 20px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: -32, gap: 12, flexWrap: 'wrap' }}>
            <span style={{ border: '4px solid var(--surface)', borderRadius: '34%', display: 'inline-flex' }}>
              <Avatar name="Mara Okafor" size="l" color="var(--sea)" verified />
            </span>
            <Button variant={following ? 'ghost' : 'primary'} icon={UserPlus} onClick={() => setFollowing(!following)}>
              {following ? 'Following' : 'Follow'}
            </Button>
          </div>
          <h2 className="sk-h2" style={{ fontSize: 26, marginTop: 12 }}>Mara Okafor</h2>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginTop: 4 }}>
            <span className="sk-mute">@mara</span>
            <InstanceChip domain="treehouse.town" color="var(--gold)" size="sm" />
            <Badge tone="pri">Admin</Badge>
          </div>
          <p style={{ margin: '12px 0 0' }}>Gardener, server admin, occasional cat photographer. Moved here from a big server in 2024.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginTop: 16 }}>
            <Stat value="1,204" label="followers" />
            <Stat value="318" label="following" />
            <Stat value="38" label="servers" />
          </div>
        </div>
      </Surface>
    </div>
  );
}

function JoinServer() {
  const [handle, setHandle] = useState('');
  const bad = handle.includes('..');
  return (
    <div style={{ ...pad, display: 'grid', placeItems: 'center' }}>
      <Surface style={{ width: '100%', maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 16, padding: 24 }}>
        <div style={{ color: 'var(--pri)' }}><SkeinMark size={40} /></div>
        <h2 className="sk-h2" style={{ fontSize: 28 }}>Join skein.social</h2>
        <Field label="Handle" placeholder="you" hint="You can move servers later." value={handle} onChange={setHandle} error={bad ? 'That handle has a stray dot.' : undefined} />
        <Field label="Email" type="email" placeholder="you@example.com" />
        <Switch label="Approve followers" />
        <Button block size="lg">Create account</Button>
        <p className="sk-mute" style={{ fontSize: 13, margin: 0 }}>By joining you agree to the server rules.</p>
      </Surface>
    </div>
  );
}

const NOTES = [
  { who: 'Kai', color: 'var(--rose)', icon: Heart, tone: 'rose' as const, text: 'favourited your post', when: '4m' },
  { who: 'Jun', color: 'var(--ink)', icon: Repeat2, tone: 'sea' as const, text: 'boosted your post', when: '20m' },
  { who: 'Ade', color: 'var(--pri)', icon: UserPlus, tone: 'pri' as const, text: 'followed you from fediverse.cafe', when: '1h' },
  { who: 'Mara', color: 'var(--sea)', icon: MessageCircle, tone: 'pri' as const, text: 'replied: “Same here!”', when: '3h' },
];

function Notifications() {
  return (
    <div style={{ ...pad, maxWidth: 560, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <Icon icon={Bell} size={24} />
        <h2 className="sk-h2" style={{ fontSize: 24 }}>Notifications</h2>
        <Count value={4} />
      </div>
      <Surface style={{ padding: 0 }}>
        {NOTES.map((n, i) => (
          <div key={n.who} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '12px 16px', borderTop: i ? '1px solid var(--line)' : 0 }}>
            <Icon icon={n.icon} tone={n.tone} />
            <Avatar name={n.who} size="s" color={n.color} />
            <span style={{ flex: 1 }}><b>{n.who}</b> {n.text}</span>
            <span className="sk-mute" style={{ fontSize: 13 }}>{n.when}</span>
          </div>
        ))}
      </Surface>
    </div>
  );
}

const SERVERS = [
  { domain: 'skein.social', color: 'var(--sea)', people: '48k', blurb: 'The flagship. General chat, fast moderation.', tag: 'Popular' },
  { domain: 'treehouse.town', color: 'var(--gold)', people: '3.1k', blurb: 'Gardeners, foragers and people who like moss.', tag: 'Cosy' },
  { domain: 'quiet.garden', color: 'var(--rose)', people: '900', blurb: 'Slow posting. No trending, no counts.', tag: 'Calm' },
];

function ServerPicker() {
  const [pick, setPick] = useState('skein.social');
  return (
    <div style={pad}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 14, flexWrap: 'wrap' }}>
        <h2 className="sk-h2" style={{ fontSize: 24, marginRight: 'auto' }}>Pick a home server</h2>
        <IconButton label="Search servers" icon={Search} />
      </div>
      <div style={{ display: 'grid', gap: 12 }} className="md:grid-cols-3">
        {SERVERS.map((s) => (
          <button
            key={s.domain}
            type="button"
            onClick={() => setPick(s.domain)}
            aria-pressed={pick === s.domain}
            className="sk-surface"
            style={{ textAlign: 'left', cursor: 'pointer', font: 'inherit', color: 'inherit', outline: pick === s.domain ? '3px solid var(--pri)' : undefined, display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <InstanceChip domain={s.domain} color={s.color} />
              <Badge tone={pick === s.domain ? 'pri' : 'neutral'}>{s.tag}</Badge>
            </span>
            <span className="sk-mute" style={{ fontSize: 14 }}>{s.blurb}</span>
            <span style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 14 }}><Icon icon={Users} size={16} />{s.people} people</span>
          </button>
        ))}
      </div>
      <div style={{ marginTop: 16 }}><Button icon={Server}>Join {pick}</Button></div>
    </div>
  );
}

function Privacy() {
  return (
    <div style={{ ...pad, maxWidth: 560, margin: '0 auto' }}>
      <h2 className="sk-h2" style={{ fontSize: 24, marginBottom: 12 }}>Privacy</h2>
      <Surface style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Switch label="Approve followers" defaultChecked />
        <Switch label="Hide boosts from other servers" />
        <Switch label="Show my server on my profile" defaultChecked />
        <Switch label="Expand all content warnings" />
      </Surface>
      <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
        <Button variant="danger" size="sm">Block a server</Button>
        <Button variant="ghost" size="sm">Export data</Button>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{ ...pad, display: 'grid', placeItems: 'center', textAlign: 'center', minHeight: 280 }}>
      <div style={{ maxWidth: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--pri-soft)', color: 'var(--pri)', display: 'grid', placeItems: 'center' }}>
          <Icon icon={Users} size={24} />
        </div>
        <h2 className="sk-h2" style={{ fontSize: 24 }}>Your timeline is quiet</h2>
        <p className="sk-lead">Follow a few people and their posts land here.</p>
        <Button variant="soft" icon={Search}>Find people</Button>
      </div>
    </div>
  );
}

export const SKEIN_BLOCKS: Block[] = [
  {
    id: 'sk-hero', group: 'Marketing', title: 'Landing hero', blurb: 'Display headline, federation badge, two CTAs and the app-icon mark.',
    components: ['Badge', 'Button', 'SkeinMark'], render: () => <Hero />,
    code: IMP('Badge, Button, SkeinMark') + `<Badge tone="sea">Open network · 2,400 servers</Badge>\n<h1 className="sk-h1">Your people, on any server.</h1>\n<p className="sk-lead">Skein is a social app for a network nobody owns.</p>\n<Button size="lg">Join a server</Button>\n<Button size="lg" variant="ghost">How it works</Button>\n<SkeinMark size={160} color="#fff" />`,
  },
  {
    id: 'sk-servers', group: 'Marketing', title: 'Server picker', blurb: 'Selectable server cards with instance chips, tags and member counts.',
    components: ['InstanceChip', 'Badge', 'Icon', 'IconButton', 'Button'], render: () => <ServerPicker />,
    code: IMP('InstanceChip, Badge, Icon, Button') + `{servers.map((s) => (\n  <button className="sk-surface" aria-pressed={pick === s.domain} onClick={() => setPick(s.domain)}>\n    <InstanceChip domain={s.domain} />\n    <Badge tone={pick === s.domain ? 'pri' : 'neutral'}>{s.tag}</Badge>\n    <p>{s.blurb}</p>\n  </button>\n))}\n<Button icon={Server}>Join {pick}</Button>`,
  },
  {
    id: 'sk-timeline', group: 'App', title: 'Timeline', blurb: 'Tabs, compose box and posts, including one behind a content warning.',
    components: ['Tabs', 'Compose', 'Post', 'ContentWarning', 'useToast'], render: () => <Timeline />,
    code: IMP('Tabs, Compose, Post, useToast') + `const toast = useToast();\n\n<Tabs items={['Home', 'Local', 'Federated']} />\n<Compose onSubmit={() => toast({ message: 'Posted to 3 servers.', action: 'Undo' })} />\n{posts.map((p) => <Post key={p.id} {...p} />)}`,
  },
  {
    id: 'sk-profile', group: 'App', title: 'Profile header', blurb: 'Banner, avatar, follow toggle, server chip and stats.',
    components: ['Surface', 'Avatar', 'Button', 'InstanceChip', 'Badge', 'Stat'], render: () => <Profile />,
    code: IMP('Surface, Avatar, Button, InstanceChip, Badge, Stat') + `<Surface>\n  <Avatar name="Mara Okafor" size="l" verified />\n  <Button icon={UserPlus} onClick={follow}>Follow</Button>\n  <h2 className="sk-h2">Mara Okafor</h2>\n  <InstanceChip domain="treehouse.town" size="sm" />\n  <Stat value="1,204" label="followers" />\n</Surface>`,
  },
  {
    id: 'sk-notifications', group: 'App', title: 'Notifications', blurb: 'Activity list with tone-coded Lucide icons and a count.',
    components: ['Icon', 'Avatar', 'Count', 'Surface'], render: () => <Notifications />,
    code: IMP('Icon, Avatar, Count, Surface') + `<h2 className="sk-h2">Notifications</h2> <Count value={4} />\n<Surface>\n  {notes.map((n) => (\n    <div key={n.id}>\n      <Icon icon={n.icon} tone={n.tone} />\n      <Avatar name={n.who} size="s" />\n      <b>{n.who}</b> {n.text}\n    </div>\n  ))}\n</Surface>`,
  },
  {
    id: 'sk-empty', group: 'App', title: 'Empty state', blurb: 'Six-word headline, one sentence, one action.',
    components: ['Icon', 'Button'], render: () => <EmptyState />,
    code: IMP('Icon, Button') + `<Icon icon={Users} size={24} />\n<h2 className="sk-h2">Your timeline is quiet</h2>\n<p className="sk-lead">Follow a few people and their posts land here.</p>\n<Button variant="soft" icon={Search}>Find people</Button>`,
  },
  {
    id: 'sk-join', group: 'Forms', title: 'Join a server', blurb: 'Sign-up with live field validation and a privacy switch.',
    components: ['Surface', 'SkeinMark', 'Field', 'Switch', 'Button'], render: () => <JoinServer />,
    code: IMP('Surface, SkeinMark, Field, Switch, Button') + `<Surface>\n  <SkeinMark size={40} />\n  <h2 className="sk-h2">Join skein.social</h2>\n  <Field label="Handle" hint="You can move servers later." value={handle} onChange={setHandle} error={err} />\n  <Field label="Email" type="email" />\n  <Switch label="Approve followers" />\n  <Button block size="lg">Create account</Button>\n</Surface>`,
  },
  {
    id: 'sk-privacy', group: 'Forms', title: 'Privacy settings', blurb: 'Instant-apply switches with destructive and ghost follow-ups.',
    components: ['Surface', 'Switch', 'Button'], render: () => <Privacy />,
    code: IMP('Surface, Switch, Button') + `<Surface>\n  <Switch label="Approve followers" defaultChecked />\n  <Switch label="Hide boosts from other servers" />\n</Surface>\n<Button variant="danger" size="sm">Block a server</Button>`,
  },
];
