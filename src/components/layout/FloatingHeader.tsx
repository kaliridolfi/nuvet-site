import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { LINKS } from '../../data/nuvetContent';
import GooeyNav, { type GooeyNavItem } from '../ui/GooeyNav';

const ANNOUNCEMENT_STORAGE_KEY = 'nuvet_wa_announcement_dismissed';

export interface HeaderNavDestination {
  label: string;
  route: '/' | '/destaques';
  hash?: string;
}

export const HEADER_NAV_DESTINATIONS: HeaderNavDestination[] = [
  { label: 'Início', route: '/', hash: 'inicio' },
  { label: 'Diferenciais', route: '/', hash: 'diferenciais' },
  { label: 'Destaques', route: '/destaques' },
  { label: 'Planos', route: '/', hash: 'planos' },
  { label: 'Dúvidas', route: '/', hash: 'duvidas' },
  { label: 'Atendimento', route: '/', hash: 'atendimento' },
];

interface FloatingHeaderProps {
  activeNavIndex: number;
  isOverDarkStage: boolean;
  isScrolled: boolean;
  onNavigate: (destination: HeaderNavDestination, index: number) => void;
  onOpenWhatsAppFeature: () => void;
}

const GOOEY_ITEMS: GooeyNavItem[] = HEADER_NAV_DESTINATIONS.map((d) => ({
  label: d.label,
}));

export default function FloatingHeader({
  activeNavIndex,
  isOverDarkStage,
  isScrolled,
  onNavigate,
  onOpenWhatsAppFeature,
}: FloatingHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [announcementDismissed, setAnnouncementDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem(ANNOUNCEMENT_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  const handleDismissAnnouncement = () => {
    setAnnouncementDismissed(true);
    try {
      window.sessionStorage.setItem(ANNOUNCEMENT_STORAGE_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const showAnnouncement = !announcementDismissed && !isScrolled;

  const pillSurfaceClass = isOverDarkStage
    ? 'border-white/15 bg-[#06181a]/70 text-white shadow-[0_14px_34px_-12px_rgba(0,0,0,0.65)]'
    : 'border-white/85 bg-white/78 text-[#0f172a] shadow-[0_14px_34px_-14px_rgba(7,21,39,0.16)]';

  const gooeyOverrides: CSSProperties = isOverDarkStage
    ? ({
        '--gn-frame': 'rgba(6, 22, 24, 0.72)',
        '--gn-frame-edge': 'rgba(255, 255, 255, 0.14)',
        '--gn-frame-highlight': 'rgba(184, 245, 234, 0.12)',
        '--gn-frame-shadow':
          '0 20px 40px -18px rgba(0, 0, 0, 0.75), 0 4px 14px -6px rgba(0, 0, 0, 0.45)',
        '--gn-ink': '#ffffff',
        '--gn-muted': 'rgba(241, 250, 248, 0.76)',
      } as CSSProperties)
    : ({
        '--gn-frame': 'rgba(255, 255, 255, 0.78)',
        '--gn-frame-edge': 'rgba(15, 23, 42, 0.08)',
        '--gn-frame-highlight': 'rgba(255, 255, 255, 0.96)',
        '--gn-frame-shadow':
          '0 18px 38px -18px rgba(7, 21, 39, 0.2), 0 4px 12px -4px rgba(0, 127, 115, 0.08)',
        '--gn-ink': '#0f172a',
        '--gn-muted': 'rgba(15, 23, 42, 0.68)',
      } as CSSProperties);

  const handleSelect = (index: number) => {
    const dest = HEADER_NAV_DESTINATIONS[index];
    if (!dest) return;
    setMobileOpen(false);
    onNavigate(dest, index);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Collapsible Top Announcement Bar */}
      <div
        className={`grid transition-all duration-300 ease-out ${
          showAnnouncement
            ? 'pointer-events-auto grid-rows-[1fr] opacity-100'
            : 'pointer-events-none grid-rows-[0fr] opacity-0'
        }`}
        aria-hidden={!showAnnouncement}
      >
        <div className="overflow-hidden">
          <div
            role="region"
            aria-label="Novidade: avisos automáticos no WhatsApp"
            className={`transition-colors duration-300 ${
              isOverDarkStage
                ? 'border-b border-[#00bfa5]/22 bg-[#04171d]/84 text-[#e6faf6] backdrop-blur-xl'
                : 'border-b border-[#007f73]/14 bg-white/88 text-[#0f172a] shadow-[0_8px_24px_-14px_rgba(7,21,39,0.14)] backdrop-blur-xl'
            }`}
          >
            <div className="mx-auto flex min-h-[42px] max-w-[1380px] items-center justify-between gap-2 px-3 py-1.5 sm:px-6">
              <div className="flex min-w-0 flex-1 items-center justify-center gap-2 sm:gap-2.5">
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold tracking-[0.08em] uppercase ${
                    isOverDarkStage
                      ? 'bg-[#00bfa5] text-[#031514]'
                      : 'bg-[#007f73] text-white'
                  }`}
                >
                  <MessageCircle className="h-3 w-3" aria-hidden="true" />
                  Novo
                </span>
                <p className="truncate text-[12px] font-medium sm:text-[12.5px]">
                  <span className="hidden sm:inline">
                    Avisos automáticos no WhatsApp oficial da Meta — confirme consultas e vacinas sem
                    trocar o número da clínica.
                  </span>
                  <span className="sm:hidden">Avisos no WhatsApp</span>
                </p>
                <button
                  type="button"
                  tabIndex={showAnnouncement ? 0 : -1}
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenWhatsAppFeature();
                  }}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-bold transition sm:px-3 sm:text-[11.5px] ${
                    isOverDarkStage
                      ? 'border-[#00bfa5]/45 bg-[#00bfa5]/15 text-[#9eece0] hover:bg-[#00bfa5] hover:text-[#031514]'
                      : 'border-[#007f73]/25 bg-[#e6f7f4] text-[#00695c] hover:bg-[#007f73] hover:text-white'
                  }`}
                >
                  <span>Conhecer função</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                tabIndex={showAnnouncement ? 0 : -1}
                onClick={handleDismissAnnouncement}
                aria-label="Fechar aviso de novidade"
                className={`inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full transition ${
                  isOverDarkStage
                    ? 'text-[#b9e8df]/80 hover:bg-white/10 hover:text-white'
                    : 'text-[#55687a] hover:bg-slate-200/70 hover:text-[#0f172a]'
                }`}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Floating Header Row */}
      <div className="px-3 pt-2.5 sm:px-6 sm:pt-3">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-3">
          {/* Left Brand: unboxed & larger at top, rounded glass pill when sticky on scroll */}
          <button
            type="button"
            onClick={() => handleSelect(0)}
            aria-label="NUVET — Gestão veterinária inteligente"
            className={`pointer-events-auto inline-flex cursor-pointer items-center transition-all duration-300 ${
              isScrolled
                ? `h-[46px] rounded-full border px-4 backdrop-blur-xl ${pillSurfaceClass}`
                : 'h-[46px] border border-transparent bg-transparent px-1 shadow-none'
            }`}
          >
            <img
              src="/assets/nuvet-logo-horizontal.png"
              alt="NUVET"
              width={274}
              height={72}
              className={`w-auto transition-all duration-300 ${
                isScrolled ? 'h-[24px]' : 'h-[32px] sm:h-[38px]'
              } ${isOverDarkStage ? 'brightness-0 invert' : ''}`}
            />
          </button>

        {/* Center React Bits GooeyNav (Desktop) */}
        <div className="pointer-events-auto hidden lg:flex">
          <GooeyNav
            items={GOOEY_ITEMS}
            activeIndex={activeNavIndex}
            onChange={(index) => handleSelect(index)}
            theme={isOverDarkStage ? 'dark' : 'light'}
            color={isOverDarkStage ? '#00bfa5' : '#007f73'}
            activeTextColor={isOverDarkStage ? '#031514' : '#ffffff'}
            colors={['#00bfa5', '#087fc2', '#7bdff8']}
            size="sm"
            animationTime={520}
            particleCount={14}
            gooeyness={0.52}
            wobble={0.45}
            style={gooeyOverrides}
          />
        </div>

        {/* Right Actions Pill + Mobile Drawer Trigger */}
        <div className="pointer-events-auto flex items-center gap-2">
          <a
            href={LINKS.platform}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden h-[46px] items-center gap-1 rounded-full border px-4 text-[13px] font-semibold backdrop-blur-xl transition-all duration-300 sm:inline-flex ${pillSurfaceClass}`}
          >
            Entrar
          </a>

          <a
            href={LINKS.createAccount}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[12.5px] font-semibold transition-all duration-300 sm:h-[46px] sm:px-5 sm:text-[13px] ${
              isOverDarkStage
                ? 'bg-white text-[#030a0d] shadow-[0_10px_28px_rgba(0,0,0,0.4)] hover:bg-[#e3fbf6]'
                : 'bg-gradient-to-r from-[#007f73] to-[#087fc2] text-white shadow-[0_12px_28px_-8px_rgba(0,127,115,0.45)] hover:brightness-105'
            }`}
          >
            <span className="sm:hidden">Contratar</span>
            <span className="hidden sm:inline">Contrate a NUVET</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-300 lg:hidden ${pillSurfaceClass}`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navegação mobile"
          className="pointer-events-auto mx-auto mt-2.5 max-w-[1380px] rounded-3xl border border-white/80 bg-white/92 p-4 text-[#0f172a] shadow-[0_24px_60px_rgba(3,10,13,0.28)] backdrop-blur-2xl lg:hidden"
        >
          <ul className="grid gap-1">
            {HEADER_NAV_DESTINATIONS.map((dest, index) => {
              const isCurrent = activeNavIndex === index;
              return (
                <li key={dest.label}>
                  <button
                    type="button"
                    onClick={() => handleSelect(index)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-left text-[15px] font-semibold transition ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#007f73] to-[#087fc2] text-white'
                        : 'text-[#0f172a] hover:bg-[#e6f5f3]'
                    }`}
                  >
                    <span>{dest.label}</span>
                    {isCurrent && (
                      <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-200/80 pt-3">
            <a
              href={LINKS.platform}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[13.5px] font-semibold text-[#0f172a]"
            >
              Acessar plataforma ↗
            </a>
            <a
              href={LINKS.whatsappPresentation}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-[#007f73] text-[13.5px] font-semibold text-white"
            >
              WhatsApp ↗
            </a>
          </div>
        </nav>
      )}
      </div>
    </header>
  );
}
