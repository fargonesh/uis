import { useEffect, useState } from 'react';

export type Route =
  | { kind: 'home' }
  | { kind: 'docs'; system: string; component?: string }
  | { kind: 'showcase'; system?: string }
  | { kind: 'template'; id: string };

export function parse(pathname: string): Route {
  const parts = pathname.replace(/\/+$/, '').split('/').filter(Boolean).map(decodeURIComponent);
  if (parts[0] === 'docs') return { kind: 'docs', system: parts[1] ?? 'rite', component: parts[2] };
  if (parts[0] === 'showcase') return { kind: 'showcase', system: parts[1] };
  if (parts[0] === 'templates' && parts[1]) return { kind: 'template', id: parts[1] };
  return { kind: 'home' };
}

export function href(r: Route): string {
  switch (r.kind) {
    case 'home':
      return '/';
    case 'docs':
      return `/docs/${r.system}${r.component ? `/${encodeURIComponent(r.component)}` : ''}`;
    case 'showcase':
      return `/showcase${r.system ? `/${r.system}` : ''}`;
    case 'template':
      return `/templates/${r.id}`;
  }
}

export function navigate(r: Route | string, replace = false) {
  const to = typeof r === 'string' ? r : href(r);
  if (to === window.location.pathname) return;
  window.history[replace ? 'replaceState' : 'pushState'](null, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
  if (!replace) window.scrollTo({ top: 0 });
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parse(window.location.pathname));
  useEffect(() => {
    const on = () => setRoute(parse(window.location.pathname));
    window.addEventListener('popstate', on);
    return () => window.removeEventListener('popstate', on);
  }, []);
  return route;
}

/** Props for an <a> that routes client-side but still works as a link. */
export function link(r: Route) {
  const to = href(r);
  return {
    href: to,
    onClick: (e: React.MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      navigate(to);
    },
  };
}
