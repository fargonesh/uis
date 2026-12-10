import { useEffect } from 'react';
import { Header, useDarkMode } from './chrome';
import { navigate, useRoute } from './router';
import { SYSTEMS } from './systems';
import Home from './pages/Home';
import Docs from './pages/Docs';
import Showcase from './pages/Showcase';

function TemplatePage({ id }: { id: string }) {
  const found = SYSTEMS.flatMap((s) => s.templates.map((t) => ({ s, t }))).find((x) => x.t.id === id);
  useEffect(() => {
    if (!found) navigate({ kind: 'showcase' }, true);
    else document.title = `${found.t.title} · uis`;
  }, [found]);
  if (!found) return null;
  // Rendered flat so the window is the scroller (rite templates rely on it for scroll reveals).
  return <>{found.t.render(() => navigate({ kind: 'showcase', system: found.s.id }))}</>;
}

export default function App() {
  const route = useRoute();
  const [dark, toggleDark] = useDarkMode();

  if (route.kind === 'template') return <TemplatePage id={route.id} />;

  return (
    <div className="site min-h-screen" style={{ ['--ui-font-sans' as string]: '"Inter", ui-sans-serif, system-ui, sans-serif', ['--ui-font-mono' as string]: '"IBM Plex Mono", ui-monospace, monospace' }}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-zinc-900">
        Skip to content
      </a>
      <Header route={route} dark={dark} onToggleDark={toggleDark} />
      <div id="main">
        {route.kind === 'docs' ? (
          <Docs systemId={route.system} component={route.component} dark={dark} />
        ) : route.kind === 'showcase' ? (
          <Showcase systemId={route.system} dark={dark} />
        ) : (
          <Home dark={dark} />
        )}
      </div>
    </div>
  );
}
