import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BedDouble, Calendar, MapPin, Mic } from 'lucide-react';
import { RELATED_HIGHLIGHTS, WORKSPACE_FEATURES } from '../../data/nuvetContent';

const PILLARS = [
  'Atender',
  'Organizar',
  'Acompanhar',
  'Cuidar',
  'Agenda e Escala',
  'Avisos via WhatsApp',
  'Internação',
  'Áudio + SOAP IA',
  'Portal do Tutor',
];

const FEATURE_ICONS = {
  agenda: Calendar,
  internacao: BedDouble,
  volantes: MapPin,
  'audio-ia': Mic,
} as const;

export default function WorkspaceSpotlight() {
  const [selectedId, setSelectedId] = useState<(typeof WORKSPACE_FEATURES)[number]['id']>('agenda');
  const activeFeature =
    WORKSPACE_FEATURES.find((item) => item.id === selectedId) ?? WORKSPACE_FEATURES[0];

  return (
    <section
      id="diferenciais"
      aria-labelledby="differentials-title"
      className="pt-8 pb-20 sm:pt-10 sm:pb-28"
    >
      {/* Smooth Brand Marquee */}
      <div className="border-b border-[#0f172a]/8 pb-7">
        <div className="wrap flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="shrink-0 text-[12.5px] font-semibold tracking-wide text-[#007f73] uppercase">
            Gestão veterinária conectada ao cuidado
          </p>
          <div className="nuvet-marquee-mask w-full overflow-hidden md:max-w-[68%]">
            <div className="nuvet-marquee-track items-center gap-6 text-[13.5px] font-semibold text-[#334155]">
              {[...PILLARS, ...PILLARS].map((item, idx) => (
                <span key={`${item}-${idx}`} className="inline-flex items-center gap-6 whitespace-nowrap">
                  <span>{item}</span>
                  <span className="text-[#00bfa5]" aria-hidden="true">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Spotlight (inspired by reference "One workspace") */}
      <div className="wrap pt-16 sm:pt-20">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#007f73] uppercase glass-chip">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00bfa5]" />
              DIFERENCIAIS NUVET
            </p>
            <h2
              id="differentials-title"
              className="text-[clamp(2rem,3.6vw,3.35rem)] font-bold leading-[1.08] text-[#0f172a]"
            >
              Menos tarefas soltas.
              <br />
              <em className="not-italic brand-text-gradient">Mais cuidado conectado.</em>
            </h2>
          </div>
          <p className="max-w-md text-[15.5px] leading-relaxed text-[#334155]">
            Uma plataforma que conecta o atendimento, a gestão de dados veterinários e a relação
            com o tutor.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Interactive Selector List */}
          <div className="space-y-3 lg:col-span-5" role="tablist" aria-label="Recursos em destaque">
            {WORKSPACE_FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.id];
              const isSelected = feature.id === selectedId;
              return (
                <div
                  key={feature.id}
                  className={`rounded-3xl p-5 transition-all duration-200 ${
                    isSelected
                      ? 'glass-panel-elevated border-[#00bfa5]/45 shadow-[0_22px_48px_-18px_rgba(0,127,115,0.22)]'
                      : 'glass-panel glass-panel-interactive opacity-85 hover:opacity-100'
                  }`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(feature.id)}
                    className="flex w-full cursor-pointer items-start gap-4 text-left"
                  >
                    <span
                      className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#007f73] to-[#087fc2] text-white shadow-sm'
                          : 'bg-[#e2f5f2] text-[#007f73]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#007f73]">
                          {feature.number}
                        </span>
                        <h3 className="text-[18px] font-bold leading-snug text-[#0f172a]">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[#334155]">
                        {feature.description}
                      </p>
                    </div>
                  </button>

                  {isSelected && (
                    <div className="mt-3.5 pl-14">
                      <Link
                        to={feature.destaquesHash}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#007f73] transition hover:text-[#087fc2]"
                      >
                        {feature.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Frosted Glass Live Application Window */}
          <div className="lg:col-span-7">
            <div className="glass-panel-elevated frame-zoom overflow-hidden rounded-[28px] p-2.5 sm:p-3.5">
              <div className="mb-2.5 flex items-center justify-between px-2.5 pt-1">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                </div>
                <span className="rounded-full bg-[#e4f5f3] px-3 py-0.5 text-[11.5px] font-semibold text-[#00695c]">
                  {activeFeature.chromeLabel}
                </span>
                <span className="text-[11px] font-medium text-[#55687a]">Demonstração</span>
              </div>

              <div className="overflow-hidden rounded-[20px] border border-slate-200/80 bg-white">
                <picture>
                  <source media="(max-width: 600px)" srcSet={activeFeature.mobileSrc} />
                  <img
                    key={activeFeature.id}
                    src={activeFeature.desktopSrc}
                    alt={activeFeature.alt}
                    width={1440}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full object-cover"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Related Highlight Glass Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {RELATED_HIGHLIGHTS.map((card) => (
            <article
              key={card.tag}
              className="glass-panel glass-panel-interactive flex flex-col justify-between rounded-[24px] p-6"
            >
              <div>
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#007f73]">
                  {card.tag}
                </span>
                <h3 className="mt-2.5 text-[20px] font-bold leading-snug text-[#0f172a]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#334155]">
                  {card.description}
                </p>
              </div>
              <div className="mt-5">
                <Link
                  to={card.to}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#007f73] transition hover:text-[#087fc2]"
                >
                  {card.linkText}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/destaques"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#007f73] to-[#087fc2] px-7 text-[14px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(0,127,115,0.45)] transition hover:brightness-105 active:scale-[0.98]"
          >
            Ver todos os destaques
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
