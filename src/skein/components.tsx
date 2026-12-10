import { useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from 'react';
import { Globe, ImageIcon, MessageCircle, Repeat2, Star, type LucideIcon } from 'lucide-react';
import { useSkein } from './SkeinProvider';

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ');

/* ------------------------------------------------------------------ Icon */

export type SkeinIconSize = 16 | 20 | 24;
export type SkeinTone = 'inherit' | 'pri' | 'sea' | 'rose' | 'gold';

export interface IconProps {
  /** A Lucide icon component, e.g. Repeat2. Lucide is the only icon set in Skein. */
  icon: LucideIcon;
  size?: SkeinIconSize;
  /** Sets role="img" with this name. Omit for decorative icons (aria-hidden). */
  label?: string;
  tone?: SkeinTone;
  className?: string;
}

export function Icon({ icon: Glyph, size = 20, label, tone = 'inherit', className }: IconProps) {
  return (
    <Glyph
      size={size}
      strokeWidth={2}
      absoluteStrokeWidth={false}
      className={cx('sk-icon', tone !== 'inherit' && `sk-tone-${tone}`, className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}

/* ---------------------------------------------------------------- Button */

export type SkeinButtonVariant = 'primary' | 'soft' | 'ghost' | 'danger';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: SkeinButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  /** Leading Lucide icon. */
  icon?: LucideIcon;
  block?: boolean;
}

export function Button({ variant = 'primary', size = 'md', icon, block, className, children, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cx('sk-btn', variant !== 'primary' && variant, size !== 'md' && size, block && 'block', className)}
      {...rest}
    >
      {icon && <Icon icon={icon} size={size === 'sm' ? 16 : 20} />}
      {children}
    </button>
  );
}

/* ------------------------------------------------------------ IconButton */

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Accessible name (required: there is no visible text). */
  label: string;
  icon: LucideIcon;
  /** Applies the tone colour, e.g. after boosting. */
  active?: boolean;
  tone?: 'sea' | 'gold' | 'rose';
  /** Optional count rendered next to the glyph. */
  count?: number;
}

export function IconButton({ label, icon, active = false, tone = 'sea', count, className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      aria-pressed={rest.onClick ? active : undefined}
      className={cx('sk-ib', active && `on-${tone}`, count !== undefined && 'has-count', className)}
      {...rest}
    >
      <Icon icon={icon} />
      {count !== undefined && <span>{count}</span>}
    </button>
  );
}

/* ---------------------------------------------------------------- Avatar */

export interface AvatarProps {
  /** Initial fallback and alt text. */
  name: string;
  src?: string;
  size?: 's' | 'md' | 'l';
  /** Seafoam dot: verified on their server. */
  verified?: boolean;
  /** Fill colour for the initial fallback. */
  color?: string;
  className?: string;
}

export function Avatar({ name, src, size = 'md', verified = false, color, className }: AvatarProps) {
  return (
    <span className={cx('sk-av', size !== 'md' && size, className)} style={color ? { background: color } : undefined}>
      {src ? <img src={src} alt={name} /> : <span aria-label={name} role="img">{name.trim().charAt(0).toUpperCase()}</span>}
      {verified && <i className="sk-dot" aria-label="Verified" role="img" />}
    </span>
  );
}

/* ----------------------------------------------------------- Badge/Count */

export interface BadgeProps {
  tone?: 'neutral' | 'pri' | 'sea' | 'gold' | 'rose';
  icon?: LucideIcon;
  children: ReactNode;
  className?: string;
}

export function Badge({ tone = 'neutral', icon, children, className }: BadgeProps) {
  return (
    <span className={cx('sk-badge', tone !== 'neutral' && tone, className)}>
      {icon && <Icon icon={icon} size={16} />}
      {children}
    </span>
  );
}

export function Count({ value, max = 99, className }: { value: number; max?: number; className?: string }) {
  return <span className={cx('sk-count', className)}>{value > max ? `${max}+` : value}</span>;
}

/* ---------------------------------------------------------- InstanceChip */

/** Deterministic dot colour for a hostname. */
export function domainColor(domain: string): string {
  let h = 0;
  for (const ch of domain) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return `hsl(${h % 360} 70% 45%)`;
}

export interface InstanceChipProps {
  domain: string;
  /** Dot colour; hashed from the domain if omitted. */
  color?: string;
  size?: 'sm' | 'md';
  onClick?: () => void;
  className?: string;
}

export function InstanceChip({ domain, color, size = 'md', onClick, className }: InstanceChipProps) {
  const dot = <i style={{ background: color ?? domainColor(domain) }} aria-hidden />;
  const cls = cx('sk-chip', size === 'sm' && 'sm', className);
  return onClick ? (
    <button type="button" className={cls} onClick={onClick}>
      {dot}
      {domain}
    </button>
  ) : (
    <span className={cls}>
      {dot}
      {domain}
    </span>
  );
}

/* ----------------------------------------------------------------- Field */

export interface FieldProps {
  label: string;
  hint?: string;
  /** Replaces the hint and turns the border rose. */
  error?: string;
  multiline?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
  style?: CSSProperties;
}

export function Field({ label, hint, error, multiline, onChange, className, style, ...input }: FieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const msg = error ?? hint;
  const common = {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': msg ? hintId : undefined,
    onChange: (e: { target: { value: string } }) => onChange?.(e.target.value),
    ...input,
  };
  return (
    <div className={cx('sk-field', error && 'err', className)} style={style}>
      <label htmlFor={id}>{label}</label>
      {multiline ? <textarea {...common} /> : <input {...common} />}
      {msg && <div className="sk-hint" id={hintId}>{msg}</div>}
    </div>
  );
}

/* ---------------------------------------------------------------- Switch */

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (value: boolean) => void;
  /** Visible text beside the switch. */
  label: string;
  className?: string;
}

export function Switch({ checked, defaultChecked = false, onChange, label, className }: SwitchProps) {
  const [own, setOwn] = useState(defaultChecked);
  const on = checked ?? own;
  const id = useId();
  return (
    <div className={cx('sk-switch-row', className)}>
      <span id={id}>{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-labelledby={id}
        className="sk-switch"
        onClick={() => {
          setOwn(!on);
          onChange?.(!on);
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ Tabs */

export interface TabsProps {
  items: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function Tabs({ items, value, defaultValue, onChange, className }: TabsProps) {
  const [own, setOwn] = useState(defaultValue ?? items[0]);
  const current = value ?? own;
  return (
    <div className={cx('sk-tabs', className)} role="tablist">
      {items.map((it) => (
        <button
          key={it}
          type="button"
          role="tab"
          aria-selected={it === current}
          onClick={() => {
            setOwn(it);
            onChange?.(it);
          }}
        >
          {it}
        </button>
      ))}
    </div>
  );
}

/* -------------------------------------------------------- ContentWarning */

export interface ContentWarningProps {
  /** Author-written warning, shown verbatim. */
  label: string;
  /** Short description of what is hidden, e.g. "1 paragraph". */
  summary?: string;
  defaultOpen?: boolean;
  children: ReactNode;
  className?: string;
}

export function ContentWarning({ label, summary, defaultOpen = false, children, className }: ContentWarningProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={cx('sk-cw', className)}>
      <div className="sk-cw-hd">
        <span>
          <b>{label}</b>
          {summary && `, ${summary}`}
        </span>
        <Button variant="soft" size="sm" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? 'Hide' : 'Show'}
        </Button>
      </div>
      {open && <div>{children}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ Post */

export interface SkeinUser {
  name: string;
  handle: string;
  avatar?: string;
  color?: string;
  verified?: boolean;
}

export interface PostProps {
  author: SkeinUser;
  /** Rendered as an InstanceChip. */
  instance: string;
  time?: string;
  content: ReactNode;
  /** Collapses the body behind a ContentWarning. */
  contentWarning?: string;
  stats?: { replies?: number; boosts?: number; favs?: number };
  boosted?: boolean;
  favourited?: boolean;
  onReply?: () => void;
  onBoost?: (boosted: boolean) => void;
  onFavourite?: (favourited: boolean) => void;
  className?: string;
}

export function Post({ author, instance, time, content, contentWarning, stats = {}, boosted = false, favourited = false, onReply, onBoost, onFavourite, className }: PostProps) {
  const [boost, setBoost] = useState(boosted);
  const [fav, setFav] = useState(favourited);
  return (
    <article className={cx('sk-post', className)}>
      <Avatar name={author.name} src={author.avatar} color={author.color} verified={author.verified} />
      <div className="sk-hd">
        <b>{author.name}</b>
        <span className="meta">@{author.handle}</span>
        <InstanceChip domain={instance} size="sm" />
        {time && <span className="meta">· {time}</span>}
      </div>
      <div className="sk-body">
        {contentWarning ? (
          <ContentWarning label={contentWarning}>{content}</ContentWarning>
        ) : typeof content === 'string' ? (
          <p>{content}</p>
        ) : (
          content
        )}
      </div>
      <div className="sk-acts">
        <IconButton label="Reply" icon={MessageCircle} count={stats.replies ?? 0} onClick={onReply} />
        <IconButton
          label="Boost"
          icon={Repeat2}
          tone="sea"
          active={boost}
          count={(stats.boosts ?? 0) + (boost !== boosted ? (boost ? 1 : -1) : 0)}
          onClick={() => {
            setBoost(!boost);
            onBoost?.(!boost);
          }}
        />
        <IconButton
          label="Favourite"
          icon={Star}
          tone="gold"
          active={fav}
          count={(stats.favs ?? 0) + (fav !== favourited ? (fav ? 1 : -1) : 0)}
          onClick={() => {
            setFav(!fav);
            onFavourite?.(!fav);
          }}
        />
        <IconButton label="Server info" icon={Globe} />
      </div>
    </article>
  );
}

/* --------------------------------------------------------------- Compose */

export type Visibility = 'public' | 'unlisted' | 'followers' | 'direct';

export interface ComposeDraft {
  text: string;
  visibility: Visibility;
}

export interface ComposeProps {
  /** The server's character limit; the counter turns rose under 20. */
  limit?: number;
  visibility?: Visibility;
  placeholder?: string;
  /** Prefills a mention. */
  replyTo?: string;
  onSubmit?: (draft: ComposeDraft) => void | Promise<void>;
  className?: string;
}

const VIS_LABEL: Record<Visibility, string> = { public: 'Public', unlisted: 'Unlisted', followers: 'Followers', direct: 'Direct' };
const VIS_ORDER: Visibility[] = ['public', 'unlisted', 'followers', 'direct'];

export function Compose({ limit = 500, visibility = 'public', placeholder = 'What’s happening?', replyTo, onSubmit, className }: ComposeProps) {
  const [text, setText] = useState(replyTo ? `@${replyTo} ` : '');
  const [vis, setVis] = useState<Visibility>(visibility);
  const [pending, setPending] = useState(false);
  const left = limit - text.length;
  const submit = async () => {
    if (!text.trim() || left < 0) return;
    setPending(true);
    try {
      await onSubmit?.({ text, visibility: vis });
      setText('');
    } finally {
      setPending(false);
    }
  };
  return (
    <div className={cx('sk-compose', className)}>
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} aria-label="Post text" />
      <div className="sk-ft">
        <IconButton label="Add image" icon={ImageIcon} />
        <IconButton
          label={`Visibility: ${VIS_LABEL[vis].toLowerCase()}`}
          icon={Globe}
          onClick={() => setVis(VIS_ORDER[(VIS_ORDER.indexOf(vis) + 1) % VIS_ORDER.length])}
        />
        <Badge className="sk-vis">{VIS_LABEL[vis]}</Badge>
        <span className={cx('sk-limit', left < 20 && 'low')}>{left}</span>
        <Button size="sm" onClick={submit} disabled={pending || !text.trim() || left < 0}>
          Post
        </Button>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- Toast */

/** Static toast surface. To fire one, use useToast() inside <SkeinProvider>. */
export function Toast({ message, action, onAction }: { message: string; action?: string; onAction?: () => void }) {
  return (
    <div className="sk-toast">
      {message}
      {action && (
        <button type="button" onClick={onAction}>
          {action}
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------ Surfaces */

export function Surface({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={cx('sk-surface', className)} style={style}>
      {children}
    </div>
  );
}

export function Stat({ value, label }: { value: ReactNode; label: ReactNode }) {
  return (
    <div className="sk-stat">
      <b>{value}</b>
      {label}
    </div>
  );
}

/* -------------------------------------------------------------- Mark */

/**
 * The Skein logo mark: one thread looping through itself, a gold node at each
 * end. The one non-Lucide SVG allowed in Skein.
 */
export function SkeinMark({ size = 30, color = 'currentColor', title }: { size?: number; color?: string; title?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} style={{ color }}>
      <path d="M13 14c0-6 22-6 22 4s-22 8-22 18c0 8 22 7 22 0" fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="13" cy="14" r="4.2" style={{ fill: 'var(--gold, #ffb534)' }} />
      <circle cx="35" cy="36" r="4.2" style={{ fill: 'var(--gold, #ffb534)' }} />
    </svg>
  );
}

/** Large tappable app-icon mark that rerolls the palette with a wobble. */
export function RerollMark({ size = 240 }: { size?: number }) {
  const { reroll } = useSkein();
  const ref = useRef<HTMLButtonElement>(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    if (!go) return;
    const t = window.setTimeout(() => setGo(false), 650);
    return () => window.clearTimeout(t);
  }, [go]);
  return (
    <button
      ref={ref}
      type="button"
      aria-label="Reroll colours"
      className={cx('sk-mark', go && 'go')}
      onClick={() => {
        setGo(true);
        reroll();
      }}
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.12 + 8,
        background: 'var(--pri)',
        border: 0,
        display: 'grid',
        placeItems: 'center',
        cursor: 'pointer',
        transition: 'background .3s',
      }}
    >
      <SkeinMark size={size * 0.62} color="#fff" />
    </button>
  );
}
