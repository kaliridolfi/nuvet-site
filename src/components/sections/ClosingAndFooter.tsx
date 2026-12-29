import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { LINKS } from '../../data/nuvetContent';

interface ClosingAndFooterProps {
  onNavigateTarget: (route: '/' | '/destaques', hash?: string) => void;
}

export default function ClosingAndFooter({ onNavigateTarget }: ClosingAndFooterProps) {
  const year = new Date().getFullYear();
  const monvBadgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = monvBadgeRef.current;
    if (!container || container.dataset.monvBadgeLoaded === 'true') return;

    container.dataset.monvBadgeLoaded = 'true';
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://api.monv.com.br/api/v1/badge/widget.js';
    script.dataset.badgeToken = '3d4df54237f1f5a49cc1bac7c4594c1eaec5863d7feb55ab';
    script.dataset.variant = 'compact';
    script.dataset.theme = 'dark';
    container.appendChild(script);

    return () => {
      container.replaceChildren();
      delete container.dataset.monvBadgeLoaded;
    };
  }, []);

  return (
    <>
      {/* Dark Editorial Closing CTA */}
      <section className="relative isolate overflow-hidden bg-[#071527] py-24 text-white sm:py-32">
        <picture
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 opacity-45"
        >
          <source
            media="(max-width: 760px)"
            srcSet="/assets/editorial/atendimento-tecnologia-760.webp"
          />
          <img
            src="/assets/editorial/atendimento-tecnologia-1600.webp"
            alt=""
            width={1600}
            height={800}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </picture>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(circle at 85% 15%, rgba(0,191,165,0.22), transparent 52%), linear-gradient(135deg, rgba(4,13,26,0.94) 0%, rgba(7,21,39,0.88) 60%, rgba(4,13,26,0.96) 100%)',
          }}
        />

        <div className="wrap relative z-10 max-w-3xl">
          <p className="text-[11px] font-bold tracking-[0.2em] text-[#7cead9] uppercase">
            A NOVA ERA DA GESTÃO VETERINÁRIA
          </p>
          <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,3.9rem)] font-extrabold leading-[1.1] text-white">
            O próximo capítulo
            <br />
            da sua clínica <em className="not-italic brand-text-gradient-light">é NUVET.</em>
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-[#d5f5ee]">
            Conheça a NUVET na prática com 14 dias gratuitos.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={LINKS.createAccount}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[14px] font-bold text-[#040d1a] shadow-[0_14px_34px_rgba(0,0,0,0.35)] transition hover:bg-[#e3fbf6] active:scale-[0.98]"
            >
              CONTRATE A NUVET
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={LINKS.whatsappPresentation}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-white/8 px-6 text-[14px] font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
            >
              Agendar apresentação
            </a>
          </div>
        </div>
      </section>

      {/* Dark 4-Column Footer */}
      <footer className="border-t border-white/10 bg-[#040d1a] pt-16 pb-8 text-[#a6b3c5]">
        <div className="wrap">
          <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1fr]">
            <div>
              <Link
                to="/"
                onClick={() => onNavigateTarget('/', 'inicio')}
                aria-label="NUVET — Gestão veterinária inteligente"
                className="inline-flex items-center"
              >
                <img
                  src="/assets/nuvet-logo-horizontal.png"
                  alt="NUVET"
                  width={274}
                  height={72}
                  className="h-9 w-auto brightness-0 invert"
                />
              </Link>
              <p className="mt-4 max-w-[290px] text-[14px] leading-relaxed text-[#a6b3c5]">
                A plataforma completa de gestão veterinária conectada ao cuidado.
              </p>

              <div className="mt-5">
                <p className="text-[13px] font-bold text-white">Siga nosso Instagram</p>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Siga nosso Instagram @nuvetgestao (abre em nova aba)"
                  className="mt-2.5 inline-flex items-center gap-2.5 rounded-full pr-3 text-[13.5px] font-semibold text-[#cbd5e1] transition hover:text-[#00e5be]"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#00bfa5] hover:text-[#040d1a]">
                    <Instagram className="h-4 w-4" />
                  </span>
                  <span>@nuvetgestao</span>
                </a>
              </div>
            </div>

            <nav aria-label="Navegação do rodapé">
              <h2 className="mb-4 text-[15px] font-bold tracking-normal text-white">Navegação</h2>
              <ul className="space-y-2.5 text-[13.5px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTarget('/', 'inicio')}
                    className="cursor-pointer transition hover:text-[#00e5be]"
                  >
                    Início
                  </button>
                </li>
                <li>
                  <Link
                    to="/destaques"
                    onClick={() => onNavigateTarget('/destaques')}
                    className="transition hover:text-[#00e5be]"
                  >
                    Destaques &amp; Inovações
                  </Link>
                </li>
                <li>
                  <Link
                    to="/destaques#audio-ia"
                    onClick={() => onNavigateTarget('/destaques', 'audio-ia')}
                    className="transition hover:text-[#00e5be]"
                  >
                    Prontuário veterinário com IA
                  </Link>
                </li>
                <li>
                  <Link
                    to="/destaques#volantes"
                    onClick={() => onNavigateTarget('/destaques', 'volantes')}
                    className="transition hover:text-[#00e5be]"
                  >
                    Sistema para veterinários volantes
                  </Link>
                </li>
                <li>
                  <Link
                    to="/destaques#plataforma"
                    onClick={() => onNavigateTarget('/destaques', 'plataforma')}
                    className="transition hover:text-[#00e5be]"
                  >
                    Plataforma
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTarget('/', 'planos')}
                    className="cursor-pointer transition hover:text-[#00e5be]"
                  >
                    Planos &amp; Preços
                  </button>
                </li>
              </ul>
            </nav>

            <nav aria-label="Recursos da NUVET">
              <h2 className="mb-4 text-[15px] font-bold tracking-normal text-white">Recursos</h2>
              <ul className="space-y-2.5 text-[13.5px]">
                <li>
                  <Link
                    to="/destaques#agenda"
                    onClick={() => onNavigateTarget('/destaques', 'agenda')}
                    className="transition hover:text-[#00e5be]"
                  >
                    Agenda &amp; Prontuário
                  </Link>
                </li>
                <li>
                  <Link
                    to="/destaques#internacao"
                    onClick={() => onNavigateTarget('/destaques', 'internacao')}
                    className="transition hover:text-[#00e5be]"
                  >
                    Módulo de Internação
                  </Link>
                </li>
                <li>
                  <Link
                    to="/destaques#plataforma"
                    onClick={() => onNavigateTarget('/destaques', 'plataforma')}
                    className="transition hover:text-[#00e5be]"
                  >
                    Financeiro &amp; Estoque
                  </Link>
                </li>
                <li>
                  <Link
                    to="/destaques#agentes"
                    onClick={() => onNavigateTarget('/destaques', 'agentes')}
                    className="transition hover:text-[#00e5be]"
                  >
                    Agentes Pet
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTarget('/', 'duvidas')}
                    className="cursor-pointer transition hover:text-[#00e5be]"
                  >
                    Dúvidas Frequentes
                  </button>
                </li>
                <li>
                  <a
                    href={LINKS.portal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[#00e5be]"
                  >
                    Portal do Tutor ↗
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Atendimento da NUVET">
              <h2 className="mb-4 text-[15px] font-bold tracking-normal text-white">Atendimento</h2>
              <ul className="space-y-2.5 text-[13.5px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTarget('/', 'atendimento')}
                    className="cursor-pointer transition hover:text-[#00e5be]"
                  >
                    Atendimento ao cliente
                  </button>
                </li>
                <li>
                  <a
                    href={LINKS.whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[#00e5be]"
                  >
                    WhatsApp: (19) 99957-3353
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.platform}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[#00e5be]"
                  >
                    Acessar plataforma ↗
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.createAccount}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[#00e5be]"
                  >
                    Criar Nova Conta ↗
                  </a>
                </li>
              </ul>
              <div
                ref={monvBadgeRef}
                className="mt-5 flex min-h-[46px] max-w-full items-center"
                aria-label="Selo de monitoramento MONV"
              />
            </nav>
          </div>

          <div className="flex flex-col gap-5 pt-7 text-[12.5px] text-[#8293a8] lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
              <p>© {year} NUVET — Gestão Veterinária Inteligente. Todos os direitos reservados.</p>
              <span aria-hidden="true" className="hidden text-white/25 sm:inline">
                ·
              </span>
              <p>
                Desenvolvido por{' '}
                <a
                  href="https://ridolfiweb.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#cbd5e1] underline decoration-white/25 underline-offset-4 transition hover:text-[#00e5be] hover:decoration-[#00e5be]"
                >
                  RidolfiWEB
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
