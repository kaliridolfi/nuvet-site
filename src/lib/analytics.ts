// Tagueamento da landing via dataLayer (Google Tag Manager / GA4).
// Container GTM da Nuvet (ID público). VITE_GTM_ID no ambiente (Vercel)
// sobrescreve o padrão, se um dia o container mudar.
type DataLayerEvent = Record<string, unknown> & { event: string };

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

export function pushEvent(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}

function loadGtmContainer() {
  const gtmId = (import.meta.env.VITE_GTM_ID as string | undefined) || 'GTM-567G2QWR';
  if (!gtmId || !/^GTM-[A-Z0-9]+$/i.test(gtmId)) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'gtm.js', 'gtm.start': Date.now() } as DataLayerEvent);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  document.head.appendChild(script);
}

function positionOf(el: Element): string {
  const section = el.closest('section[id], header, footer, [data-track-position]');
  if (!section) return 'pagina';
  return (
    section.getAttribute('data-track-position') ||
    section.id ||
    section.tagName.toLowerCase()
  );
}

function classifyClick(anchor: HTMLAnchorElement) {
  const href = anchor.href;
  const text = (anchor.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80);
  const posicao = positionOf(anchor);
  const plano = anchor.getAttribute('data-track-plan') || undefined;

  if (href.includes('app.nuvet.com.br/criar-conta')) {
    pushEvent('cta_click', { cta_id: 'teste_gratis', cta_texto: text, posicao, destino: href, plano });
    pushEvent('generate_lead', { metodo: 'teste_gratis', posicao, plano });
    if (plano) pushEvent('plan_click', { plano, posicao, destino: href });
    return;
  }
  if (href.includes('wa.me/')) {
    const tipo = href.includes('apresenta') ? 'apresentacao' : href.includes('atendimento') ? 'suporte' : 'direto';
    pushEvent('whatsapp_click', { tipo, cta_texto: text, posicao, destino: 'wa.me' });
    pushEvent('generate_lead', { metodo: `whatsapp_${tipo}`, posicao });
    return;
  }
  if (href.includes('app.nuvet.com.br/portal')) {
    pushEvent('cta_click', { cta_id: 'portal_tutor', cta_texto: text, posicao, destino: href });
    return;
  }
  if (href.includes('app.nuvet.com.br')) {
    pushEvent('login_click', { cta_texto: text, posicao, destino: href });
    return;
  }
  if (anchor.hostname && anchor.hostname !== window.location.hostname) {
    pushEvent('outbound_click', { cta_texto: text, posicao, destino: href });
    return;
  }
  if (href.includes('#planos') || text.toLowerCase().includes('plano')) {
    pushEvent('plan_click', { plano: plano || 'ver_planos', posicao, destino: href });
  }
}

let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  loadGtmContainer();
  pushEvent('page_view_custom', { page_title: document.title });

  document.addEventListener(
    'click',
    (e) => {
      const target = e.target as Element;
      const tracked = target.closest<HTMLElement>('[data-track-event]');
      if (tracked) {
        pushEvent(tracked.dataset.trackEvent!, {
          item: tracked.dataset.trackItem,
          posicao: positionOf(tracked),
        });
      }
      const anchor = target.closest('a');
      if (anchor) classifyClick(anchor as HTMLAnchorElement);
    },
    { capture: true },
  );

  // Scroll depth 25/50/75/90 (uma vez por página)
  const marks = [25, 50, 75, 90];
  const fired = new Set<number>();
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    const pct = Math.round((window.scrollY / max) * 100);
    for (const mark of marks) {
      if (pct >= mark && !fired.has(mark)) {
        fired.add(mark);
        pushEvent('scroll_depth', { percentual: mark });
      }
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Seções vistas
  const seen = new Set<string>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target.id && !seen.has(entry.target.id)) {
          seen.add(entry.target.id);
          pushEvent('section_view', { secao: entry.target.id });
        }
      }
    },
    { threshold: 0.35 },
  );
  const observeSections = () =>
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s));
  observeSections();
  // SPA: novas seções ao trocar de rota
  window.setInterval(observeSections, 3000);
}
