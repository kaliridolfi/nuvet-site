import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  BatteryFull,
  Building2,
  CheckCheck,
  Mic,
  Send,
  ShieldCheck,
  Signal,
  Smartphone,
  Smile,
  Stethoscope,
  UserCheck,
  Wifi,
} from 'lucide-react';
import { WHATSAPP_PERSONAS, type WhatsAppPersonaId } from '../../data/nuvetContent';

interface WhatsAppPhoneSimulatorProps {
  activePersonaId: WhatsAppPersonaId;
  onPersonaChange: (id: WhatsAppPersonaId) => void;
  showPersonaTabs?: boolean;
}

const PERSONA_ICONS = {
  tutor: UserCheck,
  veterinario: Stethoscope,
  recepcao: Building2,
} as const;

export default function WhatsAppPhoneSimulator({
  activePersonaId,
  onPersonaChange,
  showPersonaTabs = false,
}: WhatsAppPhoneSimulatorProps) {
  const [scenarioIndexByPersona, setScenarioIndexByPersona] = useState<
    Record<WhatsAppPersonaId, number>
  >({
    tutor: 0,
    veterinario: 0,
    recepcao: 0,
  });

  const persona =
    WHATSAPP_PERSONAS.find((item) => item.id === activePersonaId) ?? WHATSAPP_PERSONAS[0];
  const scenarioIndex = Math.min(
    scenarioIndexByPersona[persona.id] ?? 0,
    persona.scenarios.length - 1
  );
  const scenario = persona.scenarios[scenarioIndex] ?? persona.scenarios[0];

  useEffect(() => {
    if (scenarioIndex >= persona.scenarios.length) {
      setScenarioIndexByPersona((prev) => ({ ...prev, [persona.id]: 0 }));
    }
  }, [persona.id, persona.scenarios.length, scenarioIndex]);

  const handleSelectScenario = (idx: number) => {
    setScenarioIndexByPersona((prev) => ({ ...prev, [persona.id]: idx }));
  };

  const handleNextScenario = () => {
    const nextIdx = (scenarioIndex + 1) % persona.scenarios.length;
    handleSelectScenario(nextIdx);
  };

  const isRead = scenario.deliveryStatus === 'Lida';

  return (
    <div className="space-y-4">
      {/* Optional segmented persona tabs (used on /destaques#whatsapp) */}
      {showPersonaTabs && (
        <div
          role="tablist"
          aria-label="Escolher destinatário da simulação"
          className="flex flex-wrap justify-center gap-2 lg:justify-start"
        >
          {WHATSAPP_PERSONAS.map((item) => {
            const Icon = PERSONA_ICONS[item.id];
            const active = item.id === persona.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onPersonaChange(item.id)}
                data-track-event="simulador_persona"
                data-track-item={item.id}
                className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4.5 text-[13.5px] font-bold transition ${
                  active
                    ? 'border-transparent bg-gradient-to-r from-[#007f73] to-[#087fc2] text-white shadow-md'
                    : 'glass-panel text-[#334155] hover:text-[#0f172a]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                    active ? 'bg-white/20 text-white' : 'bg-[#e2f5f2] text-[#00695c]'
                  }`}
                >
                  {item.countBadge}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="glass-panel-elevated rounded-[30px] p-4 sm:p-6">
        {/* NUVET Trigger Strip */}
        <div className="rounded-[20px] border border-[#007f73]/16 bg-white/85 p-3.5 shadow-[0_8px_24px_-16px_rgba(7,21,39,0.2)] sm:p-4">
          <div className="flex flex-wrap items-start justify-between gap-2.5">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#007f73] to-[#087fc2] text-[10px] font-extrabold text-white">
                  N
                </span>
                <p className="text-[12.5px] font-extrabold tracking-tight text-[#0f172a]">
                  {scenario.nuvetTriggerTitle}
                </p>
              </div>
              <p className="mt-1.5 text-[13px] leading-snug text-[#334155]">
                {scenario.nuvetTriggerDetail}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#e3f7f3] px-2.5 py-1 text-[10.5px] font-bold text-[#00695c]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              API Oficial Meta · Automático
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0f172a] px-3 py-1 text-[11.5px] font-semibold text-white">
              {scenario.nuvetActionChip}
            </span>
            <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#007f73]">
              Envia direto ao celular
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        {/* Scenario Selector Pills */}
        {persona.scenarios.length > 1 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label={`Tipos de aviso para ${persona.label}`}
              className="flex flex-wrap gap-1.5"
            >
              {persona.scenarios.map((item, idx) => {
                const selected = idx === scenarioIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectScenario(idx)}
                    className={`cursor-pointer rounded-full border px-3 py-1.5 text-[12px] font-semibold transition ${
                      selected
                        ? 'border-[#007f73] bg-[#007f73] text-white shadow-xs'
                        : 'border-slate-200/90 bg-white/80 text-[#334155] hover:border-[#007f73]/40 hover:text-[#0f172a]'
                    }`}
                  >
                    {item.shortLabel}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleNextScenario}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-bold text-[#007f73] transition hover:bg-[#e3f7f3]"
            >
              Próximo aviso
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Smartphone Device Label */}
        <div className="mt-5 mb-2.5 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/90 px-3.5 py-1 text-[11.5px] font-bold text-[#0f172a] shadow-xs">
            <Smartphone className="h-3.5 w-3.5 text-[#007f73]" />
            <span>{persona.deviceLabel}</span>
          </span>
        </div>

        {/* Realistic Smartphone Chassis */}
        <div className="mx-auto w-full max-w-[360px] rounded-[36px] border-[7px] border-[#0f172a] bg-[#0f172a] shadow-[0_28px_64px_-22px_rgba(7,21,39,0.45)]">
          <div className="overflow-hidden rounded-[29px] bg-[#efeae2]">
            {/* Top Phone Status Bar */}
            <div className="relative flex items-center justify-between bg-[#064c44] px-5 pt-2 pb-1 text-[11px] font-semibold text-white/95">
              <span>{scenario.time}</span>
              <span
                aria-hidden="true"
                className="h-3.5 w-16 rounded-full bg-[#0f172a]/90"
              />
              <div className="flex items-center gap-1" aria-hidden="true">
                <Signal className="h-3 w-3" />
                <Wifi className="h-3 w-3" />
                <BatteryFull className="h-3.5 w-3.5" />
              </div>
            </div>

            {/* WhatsApp Business Header */}
            <div className="flex items-center gap-2.5 bg-[#075e54] px-3.5 py-2.5 text-white shadow-xs">
              <div
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00bfa5] to-[#087fc2] text-[12px] font-extrabold text-white ring-2 ring-white/25"
              >
                VV
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  <span className="truncate text-[13.5px] font-bold leading-tight">
                    Clínica Vet Vida
                  </span>
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#5eead4]" />
                </div>
                <p className="truncate text-[10.5px] text-white/80">
                  Conta comercial · Mesmo número do celular
                </p>
              </div>
            </div>

            {/* Authentic WhatsApp Chat Body */}
            <div className="wa-chat-surface min-h-[296px] space-y-3 px-3.5 py-4">
              <div className="flex justify-center">
                <span className="rounded-lg bg-white/85 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#54656f] uppercase shadow-[0_1px_1px_rgba(11,20,26,0.08)]">
                  Hoje
                </span>
              </div>

              {/* Outgoing Opt-In Bubble (ACEITO AVISOS) */}
              <div className="flex flex-col items-end">
                <div className="max-w-[82%] rounded-[12px] rounded-tr-[3px] bg-[#d9fdd3] px-3 py-2 text-[#111b21] shadow-[0_1px_1px_rgba(11,20,26,0.12)]">
                  <p className="text-[12.5px] font-bold tracking-wide text-[#111b21]">
                    ACEITO AVISOS
                  </p>
                  <div className="mt-0.5 flex items-center justify-end gap-1 text-[10px] text-[#54656f]">
                    <span>{scenario.optInTime}</span>
                    <CheckCheck className="h-3.5 w-3.5 text-[#53bdeb]" />
                  </div>
                </div>
                <span className="mt-1 max-w-[88%] text-right text-[10px] font-medium leading-tight text-[#54656f]">
                  {persona.optInCaption}
                </span>
              </div>

              {/* Animated Incoming Official Notification Bubble */}
              <div
                key={`${persona.id}-${scenario.id}`}
                className="wa-msg-enter flex flex-col items-start"
              >
                <div className="max-w-[94%] rounded-[12px] rounded-tl-[3px] bg-white px-3.5 py-2.5 text-[#111b21] shadow-[0_1px_2px_rgba(11,20,26,0.14)]">
                  <span className="mb-1.5 inline-flex items-center rounded-full bg-[#e3f7f3] px-2 py-0.5 text-[10px] font-bold text-[#00695c]">
                    {scenario.badgeLabel}
                  </span>
                  <p className="text-[12.5px] leading-[1.48] text-[#111b21]">
                    {scenario.message}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-3 text-[10px] text-[#667781]">
                    <span className="font-medium text-[#007f73]">NUVET · Modelo aprovado</span>
                    <span className="tabular-nums">{scenario.time}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated WhatsApp Reply Bar */}
            <div className="flex items-center gap-2 bg-[#f0f2f5] px-2.5 py-2">
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11.5px] text-[#667781] shadow-[0_1px_1px_rgba(11,20,26,0.06)]">
                <Smile className="h-4 w-4 shrink-0 text-[#8696a0]" aria-hidden="true" />
                <span className="truncate">{persona.replyPlaceholder}</span>
              </div>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#00a884] text-white"
              >
                {persona.id === 'tutor' ? (
                  <Send className="h-3.5 w-3.5" />
                ) : (
                  <Mic className="h-3.5 w-3.5" />
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Coexistence reply note */}
        <p className="mx-auto mt-3 max-w-[390px] text-center text-[11.5px] leading-snug text-[#55687a]">
          {persona.replyHint}
        </p>

        {/* Delivery Status Bar ("Últimos avisos na NUVET") */}
        <div className="mt-4 rounded-[18px] border border-[#007f73]/14 bg-[#f1faf8] px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold tracking-wider text-[#00695c] uppercase">
              Últimos avisos na NUVET
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11.5px] font-bold text-[#00695c] shadow-xs">
              <CheckCheck
                className={`h-3.5 w-3.5 ${isRead ? 'text-[#087fc2]' : 'text-[#55687a]'}`}
              />
              Status: {scenario.deliveryStatus}
            </span>
          </div>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#334155]">
            {scenario.helperNote}
          </p>
        </div>

        <p className="mt-2.5 text-center text-[11px] font-medium text-[#55687a]">
          Simulação com dados fictícios exibindo os textos reais dos modelos aprovados pela Meta.
        </p>
      </div>
    </div>
  );
}
