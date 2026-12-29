export type SeoRoute = '/' | '/destaques';

export interface RouteSeoMeta {
  title: string;
  description: string;
  ogDescription: string;
  canonical: string;
}

export const SITE_URL = 'https://nuvet.com.br';
export const SOCIAL_IMAGE_URL = `${SITE_URL}/assets/nuvet-social.png`;

export const ROUTE_SEO: Record<SeoRoute, RouteSeoMeta> = {
  '/': {
    title: 'Sistema de gestão veterinária com IA | NUVET',
    description:
      'Sistema de gestão veterinária com agenda, prontuário por voz com IA, avisos automáticos no WhatsApp, estoque e financeiro para volantes, clínicas e hospitais.',
    ogDescription:
      'Agenda, prontuário por voz com IA, avisos automáticos no WhatsApp oficial, estoque e financeiro para veterinários volantes, clínicas e hospitais. Teste 14 dias grátis.',
    canonical: `${SITE_URL}/`,
  },
  '/destaques': {
    title: 'Recursos do sistema veterinário | Destaques NUVET',
    description:
      'Conheça os recursos da NUVET: agenda, avisos automáticos no WhatsApp oficial, internação, atendimento volante, prontuário SOAP com IA, estoque, financeiro e portal do tutor.',
    ogDescription:
      'Explore na prática agenda, avisos automáticos no WhatsApp oficial, internação, atendimento volante, áudio e SOAP com IA e portal do tutor na NUVET.',
    canonical: `${SITE_URL}/destaques`,
  },
};

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute('content', content);
}

export function applyRouteSeo(route: SeoRoute) {
  const meta = ROUTE_SEO[route];
  document.title = meta.title;

  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[property="og:url"]', meta.canonical);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.ogDescription);
  setMetaContent('meta[name="twitter:title"]', meta.title);
  setMetaContent('meta[name="twitter:description"]', meta.ogDescription);

  const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) canonicalLink.setAttribute('href', meta.canonical);
}
