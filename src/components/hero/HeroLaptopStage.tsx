import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { LINKS } from '../../data/nuvetContent';
import AuroraCanvas from './AuroraCanvas';
import { LaptopScene3D } from './LaptopScene3D';

interface HeroLaptopStageProps {
  onExplorePlatform: () => void;
  onHeroProgress?: (progress: number) => void;
}

export default function HeroLaptopStage({
  onExplorePlatform,
  onHeroProgress,
}: HeroLaptopStageProps) {
  const stageRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [sceneMode, setSceneMode] = useState<'ready' | 'fallback'>('ready');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const host = canvasHostRef.current;
    if (!stage || !host) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setSceneMode('fallback');
      onHeroProgress?.(1);
      return;
    }

    let scene: LaptopScene3D | null = null;
    try {
      scene = new LaptopScene3D(host);
    } catch {
      setSceneMode('fallback');
      onHeroProgress?.(1);
      return;
    }

    let rafId = 0;

    const syncScroll = () => {
      rafId = 0;
      if (!scene || !stage) return;

      const rect = stage.getBoundingClientRect();
      const travel = Math.max(1, stage.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, Math.min(travel, -rect.top));
      const p = scrolled / travel;

      const metrics = scene.update(p);

      // Copy & scroll hint fade out early while laptop rises and opens
      const copyOpacity = Math.max(0, 1 - p / 0.36);
      const hintOpacity = Math.max(0, 1 - p / 0.09);
      const wordOpacity = Math.max(0, Math.min(1, (p - 0.1) / 0.24));
      const wordSink = 0.42 - Math.min(1, Math.max(0, (p - 0.1) / 0.72)) * 0.24;
      const watchOpacity = Math.max(0, Math.min(1, (p - 0.74) / 0.22));
      const floorFadeOpacity = Math.min(1, Math.max(0, p / 0.32));

      stage.style.setProperty('--p', p.toFixed(4));
      stage.style.setProperty('--open', metrics.open.toFixed(4));
      stage.style.setProperty('--lid-x', `${metrics.lidX.toFixed(1)}px`);
      stage.style.setProperty('--lid-y', `${metrics.lidY.toFixed(1)}px`);
      stage.style.setProperty('--lid-w', `${metrics.lidW.toFixed(1)}px`);
      stage.style.setProperty('--deck-y', `${metrics.deckY.toFixed(1)}px`);
      stage.style.setProperty('--fade-from', `${metrics.fadeFrom.toFixed(1)}px`);
      stage.style.setProperty('--fade-span', `${metrics.fadeSpan.toFixed(1)}px`);
      stage.style.setProperty('--fade', floorFadeOpacity.toFixed(3));
      stage.style.setProperty('--word', wordOpacity.toFixed(3));
      stage.style.setProperty('--word-sink', wordSink.toFixed(3));
      stage.style.setProperty('--copy', copyOpacity.toFixed(3));
      stage.style.setProperty('--hint', hintOpacity.toFixed(3));
      stage.style.setProperty('--watch', watchOpacity.toFixed(3));

      setIsOpen(p >= 0.76);
      onHeroProgress?.(p);
    };

    const scheduleSync = () => {
      if (!rafId) rafId = requestAnimationFrame(syncScroll);
    };

    const onResize = () => {
      if (!scene || !host) return;
      scene.resize(host.clientWidth || window.innerWidth, host.clientHeight || window.innerHeight);
      scheduleSync();
    };

    syncScroll();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', onResize);
      scene?.dispose();
    };
  }, [onHeroProgress]);

  if (sceneMode === 'fallback') {
    return (
      <section
        id="inicio"
        className="relative overflow-hidden bg-[#030a0d] pt-28 pb-24 text-white"
        aria-labelledby="hero-title"
      >
        <AuroraCanvas reducedMotion />
        <div className="hero-film-grain pointer-events-none absolute inset-0 opacity-[0.04]" />
        <div className="wrap relative z-10 flex flex-col items-center text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-white/8 px-4 py-1.5 text-xs font-medium text-[#b8f5ea] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00bfa5]" />
            14 dias gratuitos · Planos a partir de 12× de R$ 47,00
          </div>
          <h1
            id="hero-title"
            className="max-w-[20ch] bg-gradient-to-r from-white via-[#c7f7ef] to-[#6ecbff] bg-clip-text text-[clamp(2.2rem,4.4vw,4.3rem)] font-bold leading-[1.08] tracking-[-0.04em] text-transparent"
          >
            Software de gestão veterinária com prontuário por voz e IA
          </h1>
          <p className="mt-5 max-w-[34rem] text-[15.5px] leading-relaxed text-white/80">
            Conecte agenda, prontuário, internação, estoque e financeiro em uma plataforma feita
            para clínicas, hospitais e veterinários volantes.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={LINKS.createAccount}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[14.5px] font-semibold text-[#030a0d] shadow-lg transition hover:bg-[#e6fbf6]"
            >
              Experimentar 14 dias grátis
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={LINKS.whatsappPresentation}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 text-[14.5px] font-medium text-white backdrop-blur-md transition hover:bg-white/15"
            >
              Agendar apresentação
            </a>
          </div>

          <div className="relative mt-16 w-full max-w-4xl">
            <div
              aria-hidden="true"
              className="pointer-events-none select-none bg-gradient-to-r from-[#00e5be] via-[#0aa6c2] to-[#087fc2] bg-clip-text text-[clamp(4.5rem,14vw,10rem)] font-bold leading-[0.82] tracking-[-0.06em] text-transparent opacity-90"
            >
              nuvet
            </div>
            <div className="relative -mt-8 overflow-hidden rounded-2xl border border-white/15 bg-[#071527] p-2 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
              <img
                src="/assets/screenshots/2026-10-08/dashboard-desktop-1600.webp"
                alt="Painel de controle NUVET com agenda, indicadores e pendências"
                width={1600}
                height={1000}
                className="w-full rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="inicio"
      ref={stageRef}
      data-open={isOpen ? '' : undefined}
      className="group/stage relative h-[220svh] bg-[#030a0d] text-white"
      aria-labelledby="hero-title"
    >
      {/* Sticky 100svh 3D Viewport */}
      <div className="sticky top-0 h-svh min-h-[600px] overflow-hidden">
        {/* Layer 1: Aurora Ambient Canvas */}
        <AuroraCanvas />

        {/* Layer 2: Giant 'nuvet' Wordmark BEFORE 3D canvas for genuine lid occlusion */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-10 select-none whitespace-nowrap bg-gradient-to-r from-[#00e5be] via-[#0bb4d4] to-[#087fc2] bg-clip-text font-[Manrope] font-bold leading-[0.86] tracking-[-0.055em] text-transparent will-change-transform"
          style={{
            fontSize: 'calc(var(--lid-w, 0px) * 0.34)',
            opacity: 'calc(var(--word, 0) * 0.92)',
            transform:
              'translate3d(calc(var(--lid-x, 50vw) - 50%), calc(var(--lid-y, 100vh) - 100% + var(--word-sink, 0.45) * 1em), 0)',
          }}
        >
          nuvet
        </div>

        {/* Layer 3: Subtle Film Grain */}
        <div
          aria-hidden="true"
          className="hero-film-grain pointer-events-none absolute inset-0 z-[15] opacity-[0.045]"
        />

        {/* Layer 4: Three.js 3D Laptop + Painel de Controle + Warp Streaks */}
        <div
          ref={canvasHostRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
        />

        {/* Layer 5: Dynamic Deck-to-Floor Gradient Mask */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30"
          style={{
            top: 'var(--fade-from, 82vh)',
            opacity: 'var(--fade, 0)',
            background:
              'linear-gradient(180deg, rgba(3,10,13,0) 0%, rgba(3,10,13,0.72) 48%, #030a0d 88%)',
          }}
        />

        {/* Layer 6: Revealed CTA Pill over Laptop Keyboard Deck */}
        <div
          className="invisible absolute left-1/2 z-40 -translate-x-1/2 -translate-y-1/2 group-data-open/stage:visible"
          style={{
            top: 'var(--deck-y, 78svh)',
            opacity: 'var(--watch, 0)',
          }}
        >
          <button
            type="button"
            onClick={onExplorePlatform}
            className="inline-flex h-11 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border border-[#38bdf8]/40 bg-[#04141d]/80 px-5 text-[13.5px] font-semibold text-white shadow-[0_0_32px_rgba(8,127,194,0.45)] backdrop-blur-xl transition duration-200 hover:border-[#38bdf8]/70 hover:bg-[#062230]/90 hover:shadow-[0_0_44px_rgba(8,127,194,0.65)] active:scale-[0.98]"
          >
            <Play className="h-3.5 w-3.5 fill-current text-[#38bdf8]" />
            Explorar a plataforma
          </button>
        </div>
      </div>

      {/* Scrollable Initial Hero Copy Overlay (fades out as laptop rises & opens) */}
      <div
        className="relative z-30 -mt-[100svh] flex h-svh min-h-[600px] flex-col items-center justify-center px-4 pt-20 pb-8 text-center will-change-[opacity] sm:px-6 sm:pt-0 sm:pb-20"
        style={{ opacity: 'var(--copy, 1)' }}
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/25 bg-white/8 px-4 py-1.5 text-xs font-medium text-[#cbeeff] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#00e5be] to-[#38bdf8]" />
          14 dias gratuitos · Planos a partir de 12× de R$ 47,00
        </div>

        <h1
          id="hero-title"
          className="max-w-[20ch] bg-gradient-to-r from-white via-[#c7f7ef] to-[#6ecbff] bg-clip-text text-[clamp(2.25rem,4.1vw,4.35rem)] font-bold leading-[1.09] tracking-[-0.04em] text-transparent"
        >
          Software de gestão veterinária com prontuário por voz e IA
        </h1>

        <p className="mt-5 max-w-[33rem] text-[15.5px] leading-relaxed text-white/85">
          Sua gestão mais prática e inteligente com a NUVET. Conecte agenda, prontuário, estoque
          e financeiro para se dedicar ao que importa: cuidar.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={LINKS.createAccount}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[14.5px] font-semibold text-[#030a0d] shadow-[0_12px_32px_rgba(0,0,0,0.3)] transition hover:bg-[#e5fbf6] active:scale-[0.98]"
          >
            Experimentar 14 dias grátis
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={LINKS.whatsappPresentation}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 text-[14.5px] font-medium text-white backdrop-blur-md transition hover:bg-white/15"
          >
            Agendar apresentação
          </a>
        </div>

        <p
          className="pointer-events-none mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-white/75 sm:absolute sm:bottom-[11svh] sm:mt-0"
          style={{ opacity: 'var(--hint, 1)' }}
        >
          Role <ArrowDown className="h-3.5 w-3.5 animate-bounce" /> para abrir
        </p>
      </div>
    </section>
  );
}
