import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Info,
  MessageCircle,
  Mic,
  Smartphone,
} from 'lucide-react';
import {
  AGENDA_VIEWS,
  LINKS,
  PET_AGENTS,
  PLATFORM_TABS,
  WHATSAPP_JOURNEY_STEPS,
  type WhatsAppPersonaId,
} from '../data/nuvetContent';
import WhatsAppPhoneSimulator from '../components/sections/WhatsAppPhoneSimulator';
import ClosingAndFooter from '../components/sections/ClosingAndFooter';

interface DestaquesPageProps {
  onNavigateTarget: (route: '/' | '/destaques', hash?: string) => void;
  onScrollToId: (id: string) => void;
}

const SHORTCUTS = [
  { id: 'agenda', label: 'Agenda' },
  { id: 'whatsapp', label: 'Avisos WhatsApp' },
  { id: 'internacao', label: 'Internação' },
  { id: 'volantes', label: 'Veterinários volantes' },
  { id: 'audio-ia', label: 'Áudio e SOAP' },
  { id: 'plataforma', label: 'Plataforma' },
  { id: 'agentes', label: 'Agentes pet' },
  { id: 'portal', label: 'Portal do tutor' },
] as const;

export default function DestaquesPage({
  onNavigateTarget,
  onScrollToId,
}: DestaquesPageProps) {
  const [agendaView, setAgendaView] = useState<(typeof AGENDA_VIEWS)[number]['id']>('day');
  const [whatsappPersona, setWhatsappPersona] = useState<WhatsAppPersonaId>('tutor');
  const [platformTab, setPlatformTab] = useState<(typeof PLATFORM_TABS)[number]['id']>('agenda');
  const [selectedPet, setSelectedPet] = useState<(typeof PET_AGENTS)[number]['id']>('cachorro');
  const [activeShortcut, setActiveShortcut] = useState<string>('agenda');

  useEffect(() => {
    document.title = 'Recursos do sistema veterinário | Destaques NUVET';
    return () => {
      document.title = 'Software de gestão veterinária com IA | NUVET';
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const threshold = 160;
      for (const s of SHORTCUTS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold && rect.bottom > threshold) {
          setActiveShortcut(s.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentAgenda = AGENDA_VIEWS.find((v) => v.id === agendaView) ?? AGENDA_VIEWS[0];
  const currentPlatform = PLATFORM_TABS.find((t) => t.id === platformTab) ?? PLATFORM_TABS[0];
  const currentPet = PET_AGENTS.find((p) => p.id === selectedPet) ?? PET_AGENTS[0];

  return (
    <main id="conteudo">
      {/* Dark Editorial Intro Banner */}
      <section
        id="destaques-intro"
        aria-labelledby="highlights-title"
        className="relative isolate overflow-hidden bg-[#030a0d] pt-36 pb-24 text-white sm:pt-40 sm:pb-28"
      >
        <picture aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
          <source
            media="(max-width: 760px)"
            srcSet="/assets/editorial/destaques-conceito-760.webp"
          />
          <img
            src="/assets/editorial/destaques-conceito-1600.webp"
            alt=""
            width={1600}
            height={800}
            className="h-full w-full object-cover object-[78%_42%] opacity-65"
          />
        </picture>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(circle at 22% 20%, rgba(0,191,165,0.22), transparent 52%), radial-gradient(circle at 80% 15%, rgba(8,127,194,0.28), transparent 55%), linear-gradient(90deg, #030a10 0%, rgba(4,18,30,0.94) 38%, rgba(4,20,34,0.78) 64%, rgba(3,10,16,0.48) 100%)',
          }}
        />

        <div className="wrap relative z-10">
          <div className="flex flex-wrap items-center gap-5 text-[13.5px] font-medium text-[#b9e8df]">
            <Link
              to="/"
              onClick={() => onNavigateTarget('/', 'inicio')}
              className="inline-flex items-center gap-1.5 py-1 transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar à página inicial
            </Link>
            <button
              type="button"
              onClick={() => onNavigateTarget('/', 'planos')}
              className="inline-flex cursor-pointer items-center gap-1 py-1 transition hover:text-white"
            >
              Ver planos
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <h1
            id="highlights-title"
            className="mt-6 text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.06] text-white"
          >
            Destaques <em className="not-italic brand-text-gradient-light">NUVET</em>
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#cbd5e1]">
            Uma plataforma que conecta o atendimento, a gestão de dados veterinários e a relação
            com o tutor.
          </p>

          <nav
            aria-label="Explorar destaques"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {SHORTCUTS.map((item) => {
              const active = activeShortcut === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveShortcut(item.id);
                    onScrollToId(item.id);
                  }}
                  aria-current={active ? 'location' : undefined}
                  className={`inline-flex h-10 cursor-pointer items-center rounded-full border px-4 text-[13px] font-semibold backdrop-blur-md transition ${
                    active
                      ? 'border-[#00bfa5] bg-[#00bfa5] text-[#031514]'
                      : 'border-white/20 bg-[#041417]/70 text-[#d5f5ee] hover:border-[#00bfa5]/60 hover:bg-[#082c30]/85'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Light Glassmorphism Detail Sheet */}
      <div className="light-glass-canvas relative z-10 -mt-10 rounded-t-[36px] border-t border-white/90 shadow-[0_-28px_60px_rgba(3,10,13,0.4)] sm:rounded-t-[44px]">
        {/* 1. Agenda */}
        <section id="agenda" aria-labelledby="agenda-title" className="pt-16 pb-16 sm:pt-20 sm:pb-24">
          <div className="wrap">
            <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#007f73] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00bfa5]" />
                  AGENDA NUVET
                </p>
                <h2
                  id="agenda-title"
                  className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.1] text-[#0f172a]"
                >
                  Do horário marcado ao{' '}
                  <em className="not-italic brand-text-gradient">atendimento.</em>
                </h2>
              </div>
              <p className="max-w-md text-[15.5px] leading-relaxed text-[#334155]">
                Organize os compromissos da unidade com o paciente, o profissional e o motivo ou
                serviço no mesmo agendamento. A Agenda também oferece visualização em lista.
              </p>
            </header>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                {
                  n: '01',
                  t: 'Vincule o paciente',
                  d: 'Ao agendar, busque o paciente cadastrado para associar o compromisso à sua ficha.',
                },
                {
                  n: '02',
                  t: 'Confira a escala',
                  d: 'Escolha o profissional e consulte a disponibilidade quando a escala da unidade estiver cadastrada. O sistema sinaliza conflitos e pede confirmação explícita para prosseguir.',
                },
                {
                  n: '03',
                  t: 'Organize por tipo',
                  d: 'Cadastre motivos e serviços. Um motivo pode sugerir a duração. Filtre por profissional, status, serviço ou cor.',
                },
              ].map((step) => (
                <article key={step.n} className="glass-panel rounded-[24px] p-6">
                  <span className="font-mono text-xs font-bold text-[#007f73]">{step.n}</span>
                  <h3 className="mt-2 text-[18px] font-bold text-[#0f172a]">{step.t}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#334155]">{step.d}</p>
                </article>
              ))}
            </div>

            <div className="glass-panel-elevated mt-8 rounded-[28px] p-4 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex rounded-full border border-slate-200/80 bg-white/80 p-1">
                  {AGENDA_VIEWS.map((view) => {
                    const active = view.id === agendaView;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onClick={() => setAgendaView(view.id)}
                        className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-bold transition ${
                          active
                            ? 'bg-gradient-to-r from-[#007f73] to-[#087fc2] text-white shadow-sm'
                            : 'text-[#334155] hover:text-[#0f172a]'
                        }`}
                      >
                        {view.label}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[13px] font-medium text-[#55687a]">{currentAgenda.summary}</p>
              </div>

              <div className="frame-zoom overflow-hidden rounded-[20px] border border-slate-200/80 bg-white">
                <picture>
                  <source media="(max-width: 600px)" srcSet={currentAgenda.mobileSrc} />
                  <img
                    key={currentAgenda.id}
                    src={currentAgenda.desktopSrc}
                    alt={currentAgenda.alt}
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
        </section>

        {/* 2. Avisos automáticos no WhatsApp */}
        <section
          id="whatsapp"
          aria-labelledby="whatsapp-destaques-title"
          className="py-16 sm:py-24"
        >
          <div className="wrap">
            <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#007f73] uppercase">
                  <MessageCircle className="h-3.5 w-3.5 text-[#007f73]" />
                  AVISOS AUTOMÁTICOS · WHATSAPP OFICIAL DA META
                </p>
                <h2
                  id="whatsapp-destaques-title"
                  className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.1] text-[#0f172a]"
                >
                  A clínica avisa na hora certa.{' '}
                  <em className="not-italic brand-text-gradient">Sem perder o celular.</em>
                </h2>
              </div>
              <p className="max-w-md text-[15.5px] leading-relaxed text-[#334155]">
                No modo coexistência oficial da Meta, o mesmo número continua ativo no WhatsApp
                Business da unidade enquanto a NUVET envia confirmações, remarcações, cancelamentos
                e lembretes de consulta e vacina.
              </p>
            </header>

            <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <WhatsAppPhoneSimulator
                  activePersonaId={whatsappPersona}
                  onPersonaChange={setWhatsappPersona}
                  showPersonaTabs
                />
              </div>

              <div className="space-y-4 lg:col-span-5">
                <div className="space-y-3">
                  {WHATSAPP_JOURNEY_STEPS.map((step) => (
                    <article key={step.number} className="glass-panel rounded-2xl p-5">
                      <span className="font-mono text-xs font-bold text-[#007f73]">
                        {step.number}
                      </span>
                      <h3 className="mt-1 text-[17px] font-bold text-[#0f172a]">{step.title}</h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#334155]">
                        {step.description}
                      </p>
                    </article>
                  ))}
                </div>

                <div className="glass-panel rounded-2xl border-[#00bfa5]/30 p-5">
                  <p className="text-[13.5px] leading-relaxed text-[#334155]">
                    <strong>Incluído nos quatro planos</strong> (Volante Single, Volante Team,
                    Clínicas e hospitais Premium e Black), sem cobrança extra da NUVET por mensagem.
                  </p>
                  <p className="mt-2.5 flex items-start gap-2 text-[12.5px] leading-relaxed text-[#55687a]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#007f73]" />
                    <span>
                      Exige CNPJ ativo (MEI serve), portfólio empresarial próprio verificado na Meta
                      e cartão cadastrado para a cobrança direta das conversas pela Meta. Prazos de
                      verificação e aprovação dependem da Meta. Não inclui disparos promocionais em
                      massa nem caixa de chat dentro da NUVET.
                    </span>
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigateTarget('/', 'planos')}
                      className="glass-chip inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-[12.5px] font-bold text-[#007f73] transition hover:bg-white"
                    >
                      Comparar planos ↗
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateTarget('/', 'whatsapp')}
                      className="glass-chip inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-[12.5px] font-bold text-[#0f172a] transition hover:bg-white"
                    >
                      Ver resumo na página inicial ↗
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Internação */}
        <section id="internacao" aria-labelledby="internacao-title" className="py-16 sm:py-24">
          <div className="wrap">
            <header className="max-w-2xl">
              <p className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#007f73] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00bfa5]" />
                INTERNAÇÃO
              </p>
              <h2
                id="internacao-title"
                className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.1] text-[#0f172a]"
              >
                Do registro de admissão à{' '}
                <em className="not-italic brand-text-gradient">alta.</em>
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#334155]">
                Acompanhe os pacientes internados e mantenha prescrições, administrações e registros
                na ficha de cada internação.
              </p>
            </header>

            <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="glass-panel-elevated frame-zoom overflow-hidden rounded-[28px] p-3 lg:col-span-7">
                <div className="overflow-hidden rounded-[20px] border border-slate-200/80 bg-white">
                  <picture>
                    <source
                      media="(max-width: 600px)"
                      srcSet="/assets/screenshots/2026-11-14/internacao-mobile-585.webp"
                    />
                    <img
                      src="/assets/screenshots/2026-11-14/internacao-desktop-1440.webp"
                      alt="Painel de Internação com pacientes demonstrativos, risco, boxes e abas do módulo"
                      width={1440}
                      height={1000}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full object-cover"
                    />
                  </picture>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-5">
                {[
                  {
                    t: 'Registre a internação',
                    d: 'Selecione o paciente e registre os dados de admissão. A ficha mostra box, risco e informações de acompanhamento.',
                  },
                  {
                    t: 'Acompanhe o cuidado',
                    d: 'Consulte prescrições, o mapa individual e os parâmetros clínicos. Registre administrações e acompanhe o histórico na linha do tempo.',
                  },
                  {
                    t: 'Encerre o episódio',
                    d: 'Registre a alta ou outro desfecho pelo fluxo da internação. Os registros ficam no histórico.',
                  },
                ].map((item, idx) => (
                  <article key={item.t} className="glass-panel rounded-2xl p-5">
                    <span className="font-mono text-xs font-bold text-[#007f73]">0{idx + 1}</span>
                    <h3 className="mt-1 text-[17.5px] font-bold text-[#0f172a]">{item.t}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#334155]">{item.d}</p>
                  </article>
                ))}

                <div className="glass-panel rounded-2xl border-[#00bfa5]/30 p-5">
                  <p className="text-[13.5px] leading-relaxed text-[#334155]">
                    Incluído nos planos <strong>Clínicas e hospitais Premium</strong> e{' '}
                    <strong>Clínicas e hospitais Black</strong>, sem cobrança separada pelo módulo.
                    Os planos Volante não incluem Internação.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigateTarget('/', 'plano-clinica')}
                      className="glass-chip inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-[12.5px] font-bold text-[#007f73] transition hover:bg-white"
                    >
                      Ver Premium ↗
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateTarget('/', 'plano-hospital')}
                      className="glass-chip inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-[12.5px] font-bold text-[#0f172a] transition hover:bg-white"
                    >
                      Ver Black ↗
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Veterinários Volantes */}
        <section id="volantes" aria-labelledby="volantes-title" className="py-16 sm:py-24">
          <div className="wrap">
            <header className="max-w-2xl">
              <p className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#007f73] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00bfa5]" />
                VETERINÁRIOS VOLANTES
              </p>
              <h2
                id="volantes-title"
                className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.1] text-[#0f172a]"
              >
                O prontuário acompanha{' '}
                <em className="not-italic brand-text-gradient">a visita.</em>
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#334155]">
                Em casa ou em um espaço parceiro, abra a ficha do paciente, escolha o local onde vai
                atender e registre a consulta no mesmo prontuário.
              </p>
            </header>

            <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:order-1 lg:col-span-5">
                {[
                  {
                    t: 'Visita domiciliar',
                    d: 'Se houver um local ativo cadastrado para o animal, ele pode ser sugerido. Na ausência dele, o sistema pode sugerir o padrão do tutor.',
                  },
                  {
                    t: 'Atendimento em espaço parceiro',
                    d: 'Troque o local antes de iniciar o atendimento. Se já houver um atendimento em andamento, abra o registro existente para continuar.',
                  },
                  {
                    t: 'Registro durante a consulta',
                    d: 'Consulte a ficha pelo navegador no celular ou computador. Use o gravador com autorização do tutor e revise o SOAP antes de aplicar ao prontuário.',
                  },
                ].map((item, idx) => (
                  <article key={item.t} className="glass-panel rounded-2xl p-5">
                    <span className="font-mono text-xs font-bold text-[#007f73]">0{idx + 1}</span>
                    <h3 className="mt-1 text-[17.5px] font-bold text-[#0f172a]">{item.t}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#334155]">{item.d}</p>
                  </article>
                ))}

                <div className="glass-panel rounded-2xl p-5">
                  <p className="text-[13.5px] leading-relaxed text-[#334155]">
                    Volante Single e Volante Team atendem rotinas fora da clínica, diferindo nos
                    limites de usuários e armazenamento (sem módulo de Internação).
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigateTarget('/', 'plano-volante-single')}
                      className="glass-chip inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-[12.5px] font-bold text-[#007f73] transition hover:bg-white"
                    >
                      Ver Volante Single ↗
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateTarget('/', 'plano-volante-team')}
                      className="glass-chip inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-[12.5px] font-bold text-[#087fc2] transition hover:bg-white"
                    >
                      Ver Volante Team ↗
                    </button>
                  </div>
                </div>
              </div>

              <div className="glass-panel-elevated frame-zoom overflow-hidden rounded-[28px] p-3 lg:order-2 lg:col-span-7">
                <div className="overflow-hidden rounded-[20px] border border-slate-200/80 bg-white">
                  <picture>
                    <source
                      media="(max-width: 600px)"
                      srcSet="/assets/screenshots/2026-11-14/volantes-mobile-585.webp"
                    />
                    <img
                      src="/assets/screenshots/2026-11-14/volantes-desktop-1440.webp"
                      alt="Tela Novo atendimento com a escolha do local da consulta de um paciente fictício"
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
        </section>

        {/* 4. Áudio e SOAP */}
        <section id="audio-ia" aria-labelledby="audio-title" className="py-16 sm:py-24">
          <div className="wrap">
            <header className="max-w-3xl">
              <p className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#007f73] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00bfa5]" />
                SUA VOZ · SEU RACIOCÍNIO · APOIO DA IA
              </p>
              <h2
                id="audio-title"
                className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.1] text-[#0f172a]"
              >
                A conversa acontece.
                <br />
                <em className="not-italic brand-text-gradient">O prontuário ganha forma.</em>
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#334155]">
                Registre o áudio do atendimento e conte com a IA para transcrever e organizar uma
                sugestão de prontuário. Você confere a transcrição, revisa Subjetivo, Objetivo,
                Avaliação e Plano e decide o que incorporar ao prontuário.
              </p>
            </header>

            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              <div className="glass-panel-elevated relative overflow-hidden rounded-[28px] p-3 lg:col-span-5">
                <div className="relative overflow-hidden rounded-[20px]">
                  <img
                    src="/assets/editorial/veterinaria-audio.webp"
                    alt="Ilustração de veterinária registrando áudio durante consulta com um cão e sua tutora"
                    width={1536}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/25 bg-[#041417]/80 px-4 py-3 text-white backdrop-blur-md">
                    <div className="flex items-center gap-2 text-[12px] text-[#7cead9]">
                      <Mic className="h-3.5 w-3.5" />
                      Mais atenção à conversa.
                    </div>
                    <p className="mt-0.5 text-[14px] font-bold">
                      Mais contexto para o registro.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                <div className="glass-panel-elevated frame-zoom overflow-hidden rounded-[24px] p-3">
                  <div className="mb-2 px-1.5 text-[12px] font-bold text-[#007f73]">
                    01 · Gravador Clínico IA no atendimento
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
                    <img
                      src="/assets/screenshots/2026-11-14/soap-desktop-1440.webp"
                      alt="Atendimento demonstrativo com Gravador Clínico IA, autorização para gravação e formulário SOAP"
                      width={1440}
                      height={1000}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>

                <div className="glass-panel-elevated frame-zoom overflow-hidden rounded-[24px] p-3">
                  <div className="mb-2 px-1.5 text-[12px] font-bold text-[#087fc2]">
                    02 · Revisão da transcrição e sugestão SOAP
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
                    <img
                      src="/assets/screenshots/2026-10-08/atendimento-transcricao-1792.webp"
                      alt="Revisão da transcrição e da sugestão SOAP em um atendimento demonstrativo da NUVET"
                      width={896}
                      height={810}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  n: '01',
                  t: 'Autorize e grave',
                  d: 'Registre o consentimento do tutor. Grave pelo microfone do celular ou computador, ou envie um arquivo de áudio do atendimento.',
                },
                {
                  n: '02',
                  t: 'Transcreva com IA',
                  d: 'Na gravação, escolha “Concluir e Gerar SOAP”. No envio de arquivo, o processamento começa após a seleção.',
                },
                {
                  n: '03',
                  t: 'Revise com cuidado',
                  d: 'Confira a transcrição, ajuste os campos sugeridos e decida o que será aplicado ao atendimento.',
                },
                {
                  n: '04',
                  t: 'Aplique e salve',
                  d: 'Aplique a sugestão. Depois, salve o rascunho ou finalize o prontuário com a sua validação.',
                },
              ].map((step) => (
                <li key={step.n} className="glass-panel rounded-[22px] p-5">
                  <span className="font-mono text-xs font-bold text-[#007f73]">{step.n}</span>
                  <h3 className="mt-1.5 text-[17px] font-bold text-[#0f172a]">{step.t}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#334155]">{step.d}</p>
                </li>
              ))}
            </ol>

            <p className="glass-chip mt-6 inline-flex items-center gap-2.5 rounded-2xl px-4 py-3 text-[13.5px] font-semibold text-[#00695c]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#007f73]" />
              A IA prepara uma sugestão estruturada. O médico-veterinário revisa, edita e valida o
              registro.
            </p>
          </div>
        </section>

        {/* 5. Plataforma */}
        <section id="plataforma" aria-labelledby="plataforma-title" className="py-16 sm:py-24">
          <div className="wrap">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#007f73] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00bfa5]" />
                  GESTÃO VETERINÁRIA DE PONTA A PONTA
                </p>
                <h2
                  id="plataforma-title"
                  className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.1] text-[#0f172a]"
                >
                  Sua rotina inteira.
                  <br />
                  <em className="not-italic brand-text-gradient">No mesmo contexto.</em>
                </h2>
              </div>
              <p className="max-w-md text-[15.5px] leading-relaxed text-[#334155]">
                Explore telas reais e veja como as informações acompanham o trabalho da equipe.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Recursos da plataforma"
              className="mt-8 flex flex-wrap gap-2.5"
            >
              {PLATFORM_TABS.map((tab) => {
                const selected = tab.id === platformTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setPlatformTab(tab.id)}
                    className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-5 text-[13.5px] font-bold transition ${
                      selected
                        ? 'border-transparent bg-gradient-to-r from-[#007f73] to-[#087fc2] text-white shadow-md'
                        : 'glass-panel text-[#334155] hover:text-[#0f172a]'
                    }`}
                  >
                    <span className="font-mono text-xs opacity-75">{tab.number}</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="glass-panel-elevated mt-6 grid items-center gap-8 rounded-[30px] p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold tracking-[0.16em] text-[#007f73] uppercase">
                  {currentPlatform.eyebrow}
                </p>
                <h3 className="mt-2 text-[24px] font-bold leading-snug text-[#0f172a]">
                  {currentPlatform.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#334155]">
                  {currentPlatform.description}
                </p>
                <ul className="mt-5 space-y-2.5 text-[14px] font-medium text-[#0f172a]">
                  {currentPlatform.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#007f73]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7">
                <div className="frame-zoom overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/90 px-4 py-2 text-[11.5px] font-semibold text-[#55687a]">
                    <div className="flex gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-slate-300" />
                      <span className="h-2 w-2 rounded-full bg-slate-300" />
                      <span className="h-2 w-2 rounded-full bg-slate-300" />
                    </div>
                    <span>{currentPlatform.chrome}</span>
                    <span>NUVET</span>
                  </div>
                  <picture>
                    <source media="(max-width: 600px)" srcSet={currentPlatform.mobileSrc} />
                    <img
                      key={currentPlatform.id}
                      src={currentPlatform.desktopSrc}
                      alt={currentPlatform.alt}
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

            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-[13px] font-semibold text-[#334155]">
              <span>Também na sua rotina:</span>
              {['Vacinação', 'Internação', 'Laboratório', 'Comunicação', 'Indicadores'].map((tag) => (
                <span key={tag} className="glass-chip rounded-full px-3.5 py-1 text-[#0f172a]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Agentes Pet */}
        <section id="agentes" aria-labelledby="agentes-title" className="py-16 sm:py-24">
          <div className="wrap grid items-center gap-10 lg:grid-cols-12">
            <div className="glass-panel-elevated rounded-[30px] p-7 text-center lg:col-span-6">
              <span className="glass-chip inline-flex rounded-full px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-[#007f73] uppercase">
                CONHEÇA SEU AGENTE PET
              </span>
              <div className="mt-6 flex justify-center">
                <img
                  src={currentPet.src}
                  alt={`Agente pet ${currentPet.label}`}
                  width={300}
                  height={300}
                  loading="lazy"
                  className="h-52 w-52 object-contain drop-shadow-[0_18px_28px_rgba(7,21,39,0.12)]"
                />
              </div>
              <div className="mx-auto mt-4 max-w-sm rounded-2xl border border-[#00bfa5]/25 bg-[#e8f8f5]/85 p-4 text-left">
                <span className="text-[10.5px] font-bold tracking-wider text-[#007f73] uppercase">
                  SEUS PRIMEIROS PASSOS
                </span>
                <p className="mt-1 text-[13.5px] font-medium text-[#0f172a]">
                  Vamos começar? Escolha seu agente pet e complete as informações da clínica.
                </p>
              </div>
              <div
                role="group"
                aria-label="Prévia dos agentes pet"
                className="mt-5 flex justify-center gap-3"
              >
                {PET_AGENTS.map((pet) => {
                  const active = pet.id === selectedPet;
                  return (
                    <button
                      key={pet.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedPet(pet.id)}
                      className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border px-4 py-2.5 text-[12.5px] font-bold transition ${
                        active
                          ? 'border-[#007f73] bg-white text-[#007f73] shadow-md'
                          : 'border-white/80 bg-white/60 text-[#334155] hover:bg-white'
                      }`}
                    >
                      <img
                        src={pet.src}
                        alt=""
                        width={44}
                        height={44}
                        loading="lazy"
                        className="h-10 w-10 object-contain"
                      />
                      <span>{pet.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#007f73] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00bfa5]" />
                TECNOLOGIA COM UM JEITO MAIS PRÓXIMO
              </p>
              <h2
                id="agentes-title"
                className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.1] text-[#0f172a]"
              >
                Um companheiro para cada{' '}
                <em className="not-italic brand-text-gradient">novo começo.</em>
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#334155]">
                Conhecer um sistema novo pode ser mais simples. Seu agente pet acompanha os
                primeiros passos e ajuda você a encontrar o caminho.
              </p>

              <div className="mt-6 space-y-3.5">
                {[
                  {
                    n: '01',
                    t: 'Escolha quem acompanha a clínica',
                    d: 'O administrador seleciona o avatar nas configurações ou no primeiro acesso.',
                  },
                  {
                    n: '02',
                    t: 'Configure com orientação',
                    d: 'Complete o cadastro da clínica e as configurações básicas em etapas guiadas.',
                  },
                  {
                    n: '03',
                    t: 'Tire dúvidas de uso',
                    d: 'Abra a ajuda para receber orientações sobre telas e funcionalidades.',
                  },
                ].map((item) => (
                  <div key={item.n} className="glass-panel flex gap-4 rounded-2xl p-4">
                    <span className="font-mono text-sm font-extrabold text-[#007f73]">
                      {item.n}
                    </span>
                    <div>
                      <h3 className="text-[16px] font-bold text-[#0f172a]">{item.t}</h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#334155]">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Portal do Tutor */}
        <section id="portal" aria-labelledby="portal-title" className="pt-16 pb-24 sm:pt-20 sm:pb-32">
          <div className="wrap grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#007f73] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00bfa5]" />
                O CUIDADO VAI ALÉM DA CONSULTA
              </p>
              <h2
                id="portal-title"
                className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.1] text-[#0f172a]"
              >
                Mais perto do tutor.
                <br />
                <em className="not-italic brand-text-gradient">Mesmo à distância.</em>
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#334155]">
                Um espaço para a família acompanhar o que a clínica disponibilizou, direto pelo
                navegador.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  {
                    n: '01',
                    t: 'Solicitações de horário',
                    d: 'O tutor informa sua preferência e acompanha a resposta da equipe.',
                  },
                  {
                    n: '02',
                    t: 'Histórico e documentos',
                    d: 'Acesso aos animais vinculados e às informações liberadas pela clínica.',
                  },
                  {
                    n: '03',
                    t: 'Dados atualizados',
                    d: 'Solicitações de atualização cadastral e preferências de comunicação.',
                  },
                ].map((item) => (
                  <li key={item.n} className="glass-panel flex gap-4 rounded-2xl p-4">
                    <span className="font-mono text-sm font-extrabold text-[#007f73]">
                      {item.n}
                    </span>
                    <div>
                      <h3 className="text-[16px] font-bold text-[#0f172a]">{item.t}</h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#334155]">{item.d}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <a
                href={LINKS.portal}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#007f73] to-[#087fc2] px-6 text-[13.5px] font-semibold text-white shadow-md transition hover:brightness-105"
              >
                Acessar o Portal do tutor
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="relative lg:col-span-7">
              <div className="glass-panel-elevated frame-zoom overflow-hidden rounded-[28px] p-3">
                <div className="overflow-hidden rounded-[20px] border border-slate-200/80 bg-white">
                  <img
                    src="/assets/screenshots/2026-10-08/portal-desktop-1600.webp"
                    alt="Portal do tutor atual NUVET com animais, documentos e horários da demonstração"
                    width={1600}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>

              <div className="glass-panel-elevated mt-4 inline-flex items-center gap-3 rounded-2xl px-4 py-2.5 text-[13px] font-semibold text-[#0f172a] sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0">
                <Smartphone className="h-4 w-4 text-[#007f73]" />
                <span>No computador. No celular. Com você.</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <ClosingAndFooter onNavigateTarget={onNavigateTarget} />
    </main>
  );
}
