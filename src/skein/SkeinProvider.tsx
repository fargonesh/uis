import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { DEFAULT_PALETTE, randomPalette, tokensToStyle, type SkeinPalette } from './palette';

export type SkeinTheme = 'light' | 'dark' | 'system';

export interface ToastOptions {
  message: string;
  /** One verb, rendered in gold. */
  action?: string;
  onAction?: () => void;
  /** Milliseconds before dismissal. */
  duration?: number;
}

interface ToastItem extends Required<Pick<ToastOptions, 'message' | 'duration'>> {
  id: number;
  action?: string;
  onAction?: () => void;
}

interface SkeinContextValue {
  palette: SkeinPalette;
  setPalette: (p: SkeinPalette) => void;
  /** Swap in a random contrast-safe palette and announce it with a toast. */
  reroll: () => SkeinPalette;
  /** Resolved theme ('system' is resolved against prefers-color-scheme). */
  theme: 'light' | 'dark';
  toast: (opts: ToastOptions | string) => void;
}

const SkeinContext = createContext<SkeinContextValue | null>(null);

function usePrefersDark(): boolean {
  const [dark, setDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return;
    const on = (e: MediaQueryListEvent) => setDark(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return dark;
}

export interface SkeinProviderProps {
  children?: ReactNode;
  /** Light, dark, or follow the OS. */
  theme?: SkeinTheme;
  /** Controlled palette. Omit to start from the Ultramarine default. */
  palette?: SkeinPalette;
  onPaletteChange?: (p: SkeinPalette) => void;
  /** Paint the page background (--bg) on the wrapper. */
  page?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Root for Skein UI. Renders data-ui="skein", applies the palette as CSS
 * variables, and hosts the toast stack.
 */
export function SkeinProvider({ children, theme = 'system', palette: controlled, onPaletteChange, page = false, className, style }: SkeinProviderProps) {
  const [own, setOwn] = useState<SkeinPalette>(controlled ?? DEFAULT_PALETTE);
  const palette = controlled ?? own;
  const prefersDark = usePrefersDark();
  const resolved: 'light' | 'dark' = theme === 'system' ? (prefersDark ? 'dark' : 'light') : theme;
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);

  const setPalette = useCallback(
    (p: SkeinPalette) => {
      setOwn(p);
      onPaletteChange?.(p);
    },
    [onPaletteChange],
  );

  const toast = useCallback((opts: ToastOptions | string) => {
    const o = typeof opts === 'string' ? { message: opts } : opts;
    const id = nextId.current++;
    const item: ToastItem = { id, message: o.message, action: o.action, onAction: o.onAction, duration: o.duration ?? 5000 };
    setToasts((t) => [...t, item]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), item.duration);
  }, []);

  const reroll = useCallback(() => {
    const p = randomPalette();
    setPalette(p);
    toast({ message: `New palette: ${p.name}`, duration: 3200 });
    return p;
  }, [setPalette, toast]);

  const value = useMemo<SkeinContextValue>(
    () => ({ palette, setPalette, reroll, theme: resolved, toast }),
    [palette, setPalette, reroll, resolved, toast],
  );

  const vars = tokensToStyle(resolved === 'dark' ? palette.dark : palette.light) as CSSProperties;

  return (
    <SkeinContext.Provider value={value}>
      <div
        data-ui="skein"
        data-theme={resolved}
        className={[page ? 'sk-page' : '', className ?? ''].filter(Boolean).join(' ') || undefined}
        style={{ ...vars, ...style }}
      >
        {children}
        <div className="sk-tstack" role="status" aria-live="polite">
          {toasts.map((t) => (
            <div key={t.id} className="sk-toast">
              {t.message}
              {t.action && (
                <button
                  type="button"
                  onClick={() => {
                    t.onAction?.();
                    setToasts((all) => all.filter((x) => x.id !== t.id));
                  }}
                >
                  {t.action}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </SkeinContext.Provider>
  );
}

/** Access palette, theme, reroll and toast. Must be inside <SkeinProvider>. */
export function useSkein(): SkeinContextValue {
  const ctx = useContext(SkeinContext);
  if (!ctx) throw new Error('useSkein must be used within a SkeinProvider');
  return ctx;
}

/** Fire a toast: toast({ message: 'Posted to 3 servers.', action: 'Undo' }). */
export function useToast() {
  return useSkein().toast;
}
